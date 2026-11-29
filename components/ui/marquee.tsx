import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/utils";

type MarqueeProps = {
  children: ReactNode;
  /** Seconds for one full loop. */
  duration?: number;
  reverse?: boolean;
  className?: string;
  label?: string;
};

/**
 * A continuously moving row, adapted from UIArc's logo marquee: the content renders twice and the track slides
 * by half its width. Hover holds it still on fine pointers; reduced motion stops it and wraps the first copy.
 */
export function Marquee({ children, duration = 40, reverse = false, className, label }: MarqueeProps) {
  return (
    <div
      className={cn("marquee-mask pause-on-hover relative flex overflow-hidden motion-reduce:[mask-image:none]", className)}
      role={label ? "region" : undefined}
      aria-label={label}
      style={{ "--marquee-duration": `${duration}s` } as CSSProperties}
    >
      <div
        className={cn(
          "marquee-track flex w-max motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center",
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        )}
      >
        <div className="flex shrink-0 items-center motion-reduce:flex-wrap motion-reduce:justify-center">{children}</div>
        <div className="flex shrink-0 items-center motion-reduce:hidden" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
