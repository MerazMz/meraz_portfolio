import { useState } from "react";
import { cn } from "@/utils";

const TINTS = ["#0e7490", "#c2410c", "#7c3aed", "#15803d", "#be185d", "#1d4ed8"];

function tint(name: string) {
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return TINTS[h % TINTS.length];
}

/** Profile photo with an initial-letter fallback when there's no image or it fails to load. */
export function Avatar({ name, src, className }: { name: string; src: string | null; className?: string }) {
  const [failed, setFailed] = useState(false);
  const base = cn("shrink-0 overflow-hidden rounded-full border border-white/10", className);

  if (!src || failed) {
    return (
      <span
        className={cn(base, "grid place-items-center font-outfit text-sm font-medium text-white")}
        style={{ backgroundColor: tint(name) }}
        aria-hidden="true"
      >
        {name.trim().charAt(0).toUpperCase() || "?"}
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={cn(base, "object-cover")}
    />
  );
}
