import { BadgeCheck, Pin } from "lucide-react";
import { formatEntryDate, type GuestbookEntry } from "@/lib/guestbook";
import { signatureFont } from "@/lib/fonts";
import { cn } from "@/utils";
import { Avatar } from "./avatar";

export function EntryCard({ entry, mine }: { entry: GuestbookEntry; mine?: boolean }) {
  const pinned = Boolean(entry.owner);

  return (
    <article
      className={cn(
        "relative flex h-full flex-col rounded-[16px] border bg-[#050505] p-4 sm:p-5",
        pinned
          ? "border-[#3b82f6]/45 shadow-[0_0_0_1px_rgba(59,130,246,0.08),0_18px_40px_-24px_rgba(59,130,246,0.45)]"
          : "border-white/[0.08]"
      )}
    >
      {pinned ? (
        <span className="absolute -right-2 -top-2 grid size-6 place-items-center rounded-full bg-[#3b82f6] text-white shadow-[0_4px_12px_rgba(59,130,246,0.5)]">
          <Pin className="size-3.5 fill-current" aria-hidden="true" />
        </span>
      ) : null}

      <span
        className="pointer-events-none absolute right-4 top-1 select-none font-outfit text-[5.5rem] font-black leading-none text-white/[0.09]"
        aria-hidden="true"
      >
        &ldquo;
      </span>

      <header className="relative flex items-center gap-3">
        <Avatar name={entry.name} src={entry.image} className="size-9" />
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 font-outfit text-[15px] font-semibold text-fg">
            <span className="truncate">{entry.name}</span>
            {pinned ? <BadgeCheck className="size-4 shrink-0 fill-[#3b82f6] text-black" aria-label="Verified" /> : null}
            {mine && !pinned ? <span className="font-outfit text-[11px] font-normal text-fg-3">(you)</span> : null}
          </p>
          <time
            dateTime={new Date(entry.createdAt).toISOString()}
            className="font-mono text-[10px] uppercase tracking-[0.12em] text-fg-3"
            suppressHydrationWarning
          >
            {formatEntryDate(entry.createdAt)}
          </time>
        </div>
      </header>

      <p className="relative mt-5 whitespace-pre-line break-words font-outfit text-sm leading-relaxed text-fg-2">
        {entry.message}
      </p>

      <p className={cn(signatureFont.className, "mt-3 truncate text-[1.35rem] leading-none text-fg-3/80")}>
        <span className="mr-2 font-outfit text-sm text-fg-3/60">&mdash;</span>
        {entry.name}
      </p>

      {pinned ? (
        <footer className="mt-auto pt-4">
          <div className="border-t border-white/[0.07] pt-3">
            <span className="inline-flex items-center gap-1.5 font-outfit text-[11px] font-medium text-[#60a5fa]">
              <Pin className="size-3 fill-current" aria-hidden="true" />
              Pinned
            </span>
          </div>
        </footer>
      ) : null}
    </article>
  );
}
