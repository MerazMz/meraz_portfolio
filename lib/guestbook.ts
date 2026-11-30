export type GuestbookEntry = {
  id: string;
  name: string;
  image: string | null;
  message: string;
  createdAt: number;
  updatedAt: number;
  /** The site owner's entry: pinned first, with a verified badge. */
  owner?: boolean;
};

export type GuestbookResponse = {
  entries: GuestbookEntry[];
  count: number;
  configured: boolean;
};

export const MESSAGE_MAX = 280;

/** Shown when the owner hasn't signed yet, so the page never starts empty. */
export const WELCOME_ENTRY: GuestbookEntry = {
  id: "welcome",
  name: "Meraj Haque",
  image: "/photo1.jpeg",
  message: "Welcome! Thanks for stopping by, leave a note and say hi.",
  createdAt: Date.UTC(2026, 0, 1),
  updatedAt: Date.UTC(2026, 0, 1),
  owner: true,
};

export function sortEntries(entries: GuestbookEntry[]): GuestbookEntry[] {
  return [...entries].sort((a, b) => Number(Boolean(b.owner)) - Number(Boolean(a.owner)) || b.createdAt - a.createdAt);
}

export function withWelcome(entries: GuestbookEntry[]): GuestbookEntry[] {
  return entries.some((e) => e.owner) ? entries : [WELCOME_ENTRY, ...entries];
}

export function formatEntryDate(ts: number): string {
  return new Date(ts).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "Asia/Kolkata" }).toUpperCase();
}
