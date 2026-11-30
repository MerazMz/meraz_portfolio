import { createHash } from "crypto";
import type { NextApiRequest, NextApiResponse } from "next";

export type MusicTrack = {
  title: string;
  artist: string;
  album: string | null;
  albumArt: string | null;
  played: string | null;
  url: string;
};

export type MusicResponse = { configured: boolean; track: MusicTrack | null };

type Run = { text: string; navigationEndpoint?: Record<string, any> };
type Item = {
  flexColumns: { musicResponsiveListItemFlexColumnRenderer: { text?: { runs?: Run[] } } }[];
  thumbnail?: { musicThumbnailRenderer?: { thumbnail?: { thumbnails?: { url: string; width: number }[] } } };
  playlistItemData?: { videoId?: string };
};

const ORIGIN = "https://music.youtube.com";
const { YTMUSIC_COOKIE, YTMUSIC_AUTH_USER = "0", YTMUSIC_BRAND_ID } = process.env;

function cookieValue(cookie: string, name: string) {
  const match = cookie.replace(/"/g, "").match(new RegExp(`(?:^|;\\s*)${name.replace(/[.$]/g, "\\$&")}=([^;]+)`));
  return match?.[1] ?? null;
}

// Mirrors ytmusicapi's get_authorization(): SAPISIDHASH <ts>_sha1("<ts> <SAPISID> <origin>")
function authorization(cookie: string) {
  const sapisid = cookieValue(cookie, "__Secure-3PAPISID") ?? cookieValue(cookie, "SAPISID");
  if (!sapisid) throw new Error("YTMUSIC_COOKIE is missing __Secure-3PAPISID");
  const ts = Math.floor(Date.now() / 1000).toString();
  return `SAPISIDHASH ${ts}_${createHash("sha1").update(`${ts} ${sapisid} ${ORIGIN}`).digest("hex")}`;
}

function clientVersion() {
  const d = new Date();
  const ymd = `${d.getUTCFullYear()}${String(d.getUTCMonth() + 1).padStart(2, "0")}${String(d.getUTCDate()).padStart(2, "0")}`;
  return `1.${ymd}.01.00`;
}

function pageType(run?: Run): string | undefined {
  return run?.navigationEndpoint?.browseEndpoint?.browseEndpointContextSupportedConfigs?.browseEndpointContextMusicConfig?.pageType;
}

function largeArt(thumbs: { url: string; width: number }[] | undefined) {
  const best = thumbs?.length ? [...thumbs].sort((a, b) => b.width - a.width)[0].url : null;
  if (!best) return null;
  if (best.includes("googleusercontent.com") || best.includes("ggpht.com")) return best.replace(/=w\d+-h\d+/, "=w544-h544");
  return best.replace(/\/(default|mqdefault|sddefault)\.jpg/, "/hqdefault.jpg");
}

// Same column detection as ytmusicapi's parse_playlist_item(): identify columns by their endpoint type.
function parseItem(item: Item, played: string | null): MusicTrack | null {
  let title: string | null = null;
  let videoId = item.playlistItemData?.videoId ?? null;
  let artist: string | null = null;
  let album: string | null = null;
  let fallbackArtist: string | null = null;

  for (const column of item.flexColumns ?? []) {
    const runs = column.musicResponsiveListItemFlexColumnRenderer.text?.runs ?? [];
    const first = runs[0];
    if (!first) continue;
    const text = runs.map((r) => r.text).join("");
    const watch = first.navigationEndpoint?.watchEndpoint;
    const type = pageType(first);

    if (watch) {
      title = first.text;
      videoId ??= watch.videoId;
    } else if (type === "MUSIC_PAGE_TYPE_ARTIST" || type === "MUSIC_PAGE_TYPE_UNKNOWN" || type === "MUSIC_PAGE_TYPE_USER_CHANNEL") {
      artist ??= text;
    } else if (type === "MUSIC_PAGE_TYPE_ALBUM") {
      album = text;
    } else if (!first.navigationEndpoint && title) {
      fallbackArtist ??= text;
    }
  }

  if (!title || !videoId || title === "Song deleted") return null;
  return {
    title,
    artist: artist ?? fallbackArtist ?? "Unknown artist",
    album,
    albumArt: largeArt(item.thumbnail?.musicThumbnailRenderer?.thumbnail?.thumbnails),
    played,
    url: `${ORIGIN}/watch?v=${videoId}`,
  };
}

// Port of ytmusicapi's get_history(), first entry only.
async function lastPlayed(cookie: string): Promise<MusicTrack | null> {
  const res = await fetch(`${ORIGIN}/youtubei/v1/browse?alt=json&prettyPrint=false`, {
    method: "POST",
    headers: {
      accept: "*/*",
      "content-type": "application/json",
      authorization: authorization(cookie),
      cookie,
      origin: ORIGIN,
      "x-origin": ORIGIN,
      "x-goog-authuser": YTMUSIC_AUTH_USER,
      "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:88.0) Gecko/20100101 Firefox/88.0",
    },
    body: JSON.stringify({
      context: {
        client: { clientName: "WEB_REMIX", clientVersion: clientVersion(), hl: "en" },
        user: YTMUSIC_BRAND_ID ? { onBehalfOfUser: YTMUSIC_BRAND_ID } : {},
      },
      browseId: "FEmusic_history",
    }),
  });
  if (!res.ok) throw new Error(`YouTube Music ${res.status}`);

  const data = await res.json();
  const loggedIn = data?.responseContext?.serviceTrackingParams
    ?.flatMap((p: { params?: { key: string; value: string }[] }) => p.params ?? [])
    .find((p: { key: string }) => p.key === "logged_in")?.value;
  if (loggedIn === "0") throw new Error("YouTube Music treated the request as signed out; YTMUSIC_COOKIE is expired or invalid");

  const sections: any[] =
    data?.contents?.singleColumnBrowseResultsRenderer?.tabs?.[0]?.tabRenderer?.content?.sectionListRenderer?.contents ?? [];

  for (const section of sections) {
    const shelf = section.musicShelfRenderer;
    if (!shelf) {
      const notice = section.musicNotifierShelfRenderer?.title?.runs?.[0]?.text;
      if (notice) throw new Error(`YouTube Music: ${notice}`);
      continue;
    }
    const played = shelf.title?.runs?.[0]?.text ?? null;
    for (const entry of shelf.contents ?? []) {
      const track = entry.musicResponsiveListItemRenderer && parseItem(entry.musicResponsiveListItemRenderer, played);
      if (track) return track;
    }
  }
  return null;
}

export default async function handler(_req: NextApiRequest, res: NextApiResponse<MusicResponse>) {
  if (!YTMUSIC_COOKIE) return res.status(200).json({ configured: false, track: null });
  try {
    const track = await lastPlayed(YTMUSIC_COOKIE);
    res.setHeader("Cache-Control", "public, s-maxage=60, stale-while-revalidate=300");
    return res.status(200).json({ configured: true, track });
  } catch (err) {
    console.error("YouTube Music error:", err);
    return res.status(200).json({ configured: true, track: null });
  }
}
