import Link from "next/link";
import { useEffect, useState } from "react";
import { Avatar } from "@/components/guestbook/avatar";
import { Reveal } from "@/components/ui/reveal";
import { withWelcome, type GuestbookEntry, type GuestbookResponse } from "@/lib/guestbook";
import { cn } from "@/utils";
import type { MusicResponse, MusicTrack } from "../../pages/api/music";

const CARD = "relative flex h-full min-h-[15rem] flex-col overflow-hidden rounded-[18px] border border-white/[0.07] bg-[#050505] p-5 sm:p-6";
const ACCENT = "bg-gradient-to-r from-[#ff3d8b] to-[#ff6a3d] bg-clip-text text-transparent";

const UMZ_URL = "https://umz.vercel.app/";

function ProjectCard() {
  return (
    <a href={UMZ_URL} target="_blank" rel="noreferrer" className={cn(CARD, "group")} aria-label="UMZ, opens the live site">
      <p className="relative z-10 flex items-center gap-2 font-outfit text-[17px] font-semibold tracking-tight text-[#ff4a4a]">
        <span className="grid size-5 place-items-center rounded-[5px] bg-[#ff4a4a] font-black text-black" aria-hidden="true">
          <span className="text-[11px] leading-none">U</span>
        </span>
        umz
      </p>
      <h3 className="relative z-10 mt-5 font-outfit text-[1.6rem] font-semibold leading-[1.12] tracking-tight text-fg sm:text-[1.75rem]">
        Attendance, results <span className={cn("font-nyght font-normal italic", ACCENT)}>&amp;</span>
        <span className={cn("block font-nyght font-normal italic", ACCENT)}>timetables.</span>
      </h3>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%]" aria-hidden="true">
        <div className="absolute left-1/2 top-[22%] aspect-[1.8/1] w-[165%] -translate-x-1/2 rounded-[50%] bg-[#ff2d2d]/60 blur-[80px] transition-opacity duration-500 fine:group-hover:opacity-100 opacity-85" />
        <div className="absolute left-1/2 top-[40%] aspect-[2.1/1] w-[125%] -translate-x-1/2 rounded-[50%] border-t-[10px] border-[#ff6b5b]/80 blur-[14px]" />
        <div className="absolute left-1/2 top-[47%] aspect-[2.1/1] w-[125%] -translate-x-1/2 rounded-[50%] bg-[#050505] blur-[18px]" />
      </div>

      <div className="relative z-10 mt-auto flex items-center justify-between pt-8 font-outfit">
        <span className="text-[11px] text-fg-3">umz.vercel.app</span>
        <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-fg">
          Explore
          <span className="transition-transform duration-200 fine:group-hover:translate-x-0.5" aria-hidden="true">
            &rarr;
          </span>
        </span>
      </div>
    </a>
  );
}

function VisitorsCard() {
  const [recent, setRecent] = useState<GuestbookEntry[]>(withWelcome([]).slice(0, 1));

  useEffect(() => {
    fetch("/api/guestbook")
      .then((r) => r.json())
      .then((data: GuestbookResponse) => setRecent(withWelcome(data.entries ?? []).slice(0, 3)))
      .catch(() => {});
  }, []);

  return (
    <div className={CARD}>
      <p className="font-outfit text-[11px] uppercase tracking-[0.24em] text-fg-3">Visitors</p>
      <h3 className="mt-5 font-outfit text-[2rem] font-bold leading-[1.05] tracking-tight text-fg sm:text-[2.25rem]">
        Leave your
        <span className={cn("block pb-1 font-nyght font-normal italic", ACCENT)}>signature</span>
      </h3>
      <p className="mt-4 font-outfit text-sm text-fg-3">Let me know you were here.</p>

      <div className="mt-auto flex items-center justify-between gap-3 pt-6">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex -space-x-2.5">
            {recent.map((e) => (
              <Avatar key={e.id} name={e.name} src={e.image} className="size-7 ring-2 ring-[#050505]" />
            ))}
          </div>
          <span className="truncate font-outfit text-[13px] text-fg-3">Join others</span>
        </div>
        <Link
          href="/guestbook"
          className="press relative inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-white/10 bg-[#0b0b0b] px-4 font-outfit text-[13px] font-medium text-fg shadow-[0_10px_24px_-10px_rgba(255,140,40,0.85)] transition-colors fine:hover:border-white/20"
        >
          <span
            className="pointer-events-none absolute inset-x-3 -bottom-px h-px bg-gradient-to-r from-transparent via-[#ffa53d] to-transparent"
            aria-hidden="true"
          />
          Sign Guestbook <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
    </div>
  );
}

function YTMusicIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="12" fill="#ff0033" />
      <circle cx="12" cy="12" r="6.6" fill="none" stroke="#fff" strokeWidth="1.2" />
      <path d="M10 9.2v5.6l4.8-2.8L10 9.2Z" fill="#fff" />
    </svg>
  );
}

function MusicCard() {
  const [state, setState] = useState<{ loaded: boolean; configured: boolean; track: MusicTrack | null }>({
    loaded: false,
    configured: true,
    track: null,
  });

  useEffect(() => {
    fetch("/api/music")
      .then((r) => r.json())
      .then((data: MusicResponse) => setState({ loaded: true, ...data }))
      .catch(() => setState({ loaded: true, configured: false, track: null }));
  }, []);

  const { track } = state;
  const Wrapper = track ? "a" : "div";

  return (
    <Wrapper
      {...(track ? { href: track.url, target: "_blank", rel: "noreferrer", "aria-label": `${track.title} by ${track.artist} on YouTube Music` } : {})}
      className={cn(CARD, "group")}
    >
      {track?.albumArt ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={track.albumArt}
          alt=""
          className="pointer-events-none absolute inset-0 size-full scale-125 object-cover opacity-25 blur-3xl"
          aria-hidden="true"
        />
      ) : null}

      <p className="relative z-10 flex items-center gap-2 font-outfit text-[15px] font-semibold text-fg">
        <YTMusicIcon className="size-5" />
        Last Played
        {track?.played ? (
          <span className="ml-auto font-outfit text-[10px] font-medium uppercase tracking-[0.18em] text-fg-3">{track.played}</span>
        ) : null}
      </p>

      <p className="relative z-10 mt-2 font-outfit text-[13px] leading-relaxed text-fg-3">
        {track ? (
          <>
            I recently listened to <span className="font-semibold uppercase text-fg">{track.title}</span> by{" "}
            <span className="font-semibold text-fg">{track.artist}</span>
            {track.album ? (
              <>
                {" "}
                from the album <span className="font-semibold uppercase text-fg">{track.album}</span>
              </>
            ) : null}
          </>
        ) : state.loaded ? (
          state.configured ? "Nothing played recently. Probably deep in a deploy." : "YouTube Music isn't connected yet."
        ) : (
          <span className="inline-block h-3 w-48 animate-pulse rounded bg-white/[0.06]" />
        )}
      </p>

      <div className="pointer-events-none relative mt-auto h-[8.5rem] sm:h-[9rem]" aria-hidden="true">
        <div className="absolute left-1/2 top-0 size-[8.5rem] -translate-x-[38%] transition-transform duration-700 ease-standard fine:group-hover:-translate-y-2 sm:size-[9rem]">
          <div
            className="size-full rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.6)] motion-safe:fine:group-hover:animate-[spin_6s_linear_infinite]"
            style={{
              background:
                "radial-gradient(circle, #1a1a1a 0 13%, #d4d4d4 13.5% 15%, #111 15.5% 30%, #202020 30.5% 31%, #111 31.5% 46%, #202020 46.5% 47%, #0d0d0d 47.5% 100%)",
            }}
          />
        </div>
        <div className="absolute left-1/2 top-[34%] size-[8.5rem] -translate-x-1/2 overflow-hidden rounded-[6px] border border-white/10 bg-[#141414] shadow-[0_18px_40px_rgba(0,0,0,0.7)] sm:size-[9rem]">
          {track?.albumArt ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={track.albumArt} alt="" className="size-full object-cover" />
          ) : (
            <div className="grid size-full place-items-center">
              <YTMusicIcon className="size-10 opacity-15 grayscale" />
            </div>
          )}
        </div>
      </div>
    </Wrapper>
  );
}

const ConnectRow = () => (
  <section aria-label="Projects, guestbook and music" className="section-container pb-4 pt-16 sm:pt-20">
    <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-3">
      <Reveal className="min-w-0">
        <ProjectCard />
      </Reveal>
      <Reveal className="min-w-0" delay={0.06}>
        <VisitorsCard />
      </Reveal>
      <Reveal className="min-w-0" delay={0.12}>
        <MusicCard />
      </Reveal>
    </div>
  </section>
);

export default ConnectRow;
