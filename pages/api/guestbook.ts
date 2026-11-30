import type { NextApiRequest, NextApiResponse } from "next";
import { getServerSession } from "next-auth/next";
import { authOptions, OWNER_EMAIL } from "@/lib/auth";
import { MESSAGE_MAX, sortEntries, type GuestbookEntry, type GuestbookResponse } from "@/lib/guestbook";
import { redis } from "@/lib/redis";

const ENTRIES_KEY = "guestbook:entries";
const LIMIT = 120;

function clean(input: unknown): string | null {
  if (typeof input !== "string") return null;
  const text = input
    .replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  if (!text || text.length > MESSAGE_MAX) return null;
  return text;
}

async function list(): Promise<GuestbookResponse> {
  if (!redis) return { entries: [], count: 0, configured: false };
  const all = (await redis.hgetall<Record<string, GuestbookEntry>>(ENTRIES_KEY)) ?? {};
  const entries = sortEntries(Object.values(all));
  return { entries: entries.slice(0, LIMIT), count: entries.length, configured: true };
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    if (req.method === "GET") {
      res.setHeader("Cache-Control", "public, s-maxage=15, stale-while-revalidate=60");
      return res.status(200).json(await list());
    }

    if (req.method !== "POST" && req.method !== "DELETE") {
      res.setHeader("Allow", "GET, POST, DELETE");
      return res.status(405).json({ error: "Method not allowed" });
    }

    const session = await getServerSession(req, res, authOptions);
    const user = session?.user;
    if (!user?.id) return res.status(401).json({ error: "Sign in to leave a signature." });
    if (!redis) return res.status(503).json({ error: "The guestbook isn't connected to storage yet." });

    if (req.method === "DELETE") {
      await redis.hdel(ENTRIES_KEY, user.id);
      return res.status(200).json(await list());
    }

    const message = clean((req.body as { message?: unknown })?.message);
    if (!message) return res.status(400).json({ error: `Write a message between 1 and ${MESSAGE_MAX} characters.` });

    const allowed = await redis.set(`guestbook:rate:${user.id}`, "1", { nx: true, ex: 20 });
    if (!allowed) return res.status(429).json({ error: "Easy there, try again in a few seconds." });

    const existing = await redis.hget<GuestbookEntry>(ENTRIES_KEY, user.id);
    const now = Date.now();
    const entry: GuestbookEntry = {
      id: user.id,
      name: (user.name || "Anonymous").slice(0, 60),
      image: user.image ?? null,
      message,
      createdAt: existing?.createdAt ?? now,
      updatedAt: now,
      owner: (user.email ?? "").toLowerCase() === OWNER_EMAIL,
    };
    await redis.hset(ENTRIES_KEY, { [user.id]: entry });
    return res.status(200).json(await list());
  } catch (err) {
    console.error("Guestbook error:", err);
    return res.status(500).json({ error: "Something went wrong. Please try again." });
  }
}
