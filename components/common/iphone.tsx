import Image, { type StaticImageData } from "next/image";
import { useEffect, useState } from "react";
import { cn } from "@/utils";

type IPhoneProps = {
  src: StaticImageData | string;
  alt?: string;
  className?: string;
  sizes?: string;
  /** "width" pins the screenshot to the screen's width and top, cropping only the bottom. */
  fit?: "cover" | "width";
  /** Black iOS status bar (time, signal, Wi-Fi, battery); the screenshot starts below it. */
  statusBar?: boolean;
};

const TITANIUM = "bg-[linear-gradient(135deg,#8a8a8f_0%,#3a3a3d_22%,#6b6b70_48%,#2c2c2f_74%,#7d7d82_100%)]";

function formatTime(date: Date) {
  const h = date.getHours() % 12 || 12;
  return `${h}:${String(date.getMinutes()).padStart(2, "0")}`;
}

function useClock() {
  const [time, setTime] = useState("9:41");
  useEffect(() => {
    const tick = () => setTime(formatTime(new Date()));
    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

// Sized in cqw so the bar scales with the phone; the screen is the inline-size container.
function StatusBar() {
  const time = useClock();
  return (
    <div className="absolute inset-x-0 top-0 z-10 flex h-[13cqw] items-center justify-between bg-black pl-[9.5cqw] pr-[7.5cqw] text-white" aria-hidden="true">
      <span className="font-outfit text-[4.3cqw] font-semibold leading-none tracking-[-0.01em] tabular-nums">{time}</span>
      <span className="flex items-center gap-[1.4cqw]">
        <svg viewBox="0 0 18 12" className="h-[2.9cqw] w-auto" fill="currentColor">
          <rect x="0" y="8" width="3" height="4" rx="0.8" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="0.8" />
          <rect x="10" y="3" width="3" height="9" rx="0.8" />
          <rect x="15" y="0" width="3" height="12" rx="0.8" />
        </svg>
        <svg viewBox="0 0 16 12" className="h-[2.9cqw] w-auto" fill="currentColor">
          <path d="M8 2.6c2.3 0 4.4.9 6 2.4l1.3-1.4A10.3 10.3 0 0 0 8 .6 10.3 10.3 0 0 0 .7 3.6L2 5c1.6-1.5 3.7-2.4 6-2.4Z" />
          <path d="M8 6.2c1.3 0 2.5.5 3.4 1.3l1.3-1.4A6.8 6.8 0 0 0 8 4.2c-1.8 0-3.4.7-4.7 1.9l1.3 1.4c.9-.8 2.1-1.3 3.4-1.3Z" />
          <path d="M8 9.6c.5 0 .9.2 1.2.5L8 11.4l-1.2-1.3c.3-.3.7-.5 1.2-.5Z" />
          <path d="M8 7.9c.9 0 1.7.3 2.3.9L9.1 10a1.6 1.6 0 0 0-2.2 0L5.7 8.8c.6-.6 1.4-.9 2.3-.9Z" />
        </svg>
        <svg viewBox="0 0 27 13" className="h-[3.1cqw] w-auto">
          <rect x="0.5" y="0.5" width="23" height="12" rx="3.6" fill="none" stroke="currentColor" strokeOpacity="0.4" />
          <rect x="2" y="2" width="17" height="9" rx="2.2" fill="currentColor" />
          <path d="M25 4.5v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2Z" fill="currentColor" fillOpacity="0.45" />
        </svg>
      </span>
    </div>
  );
}

/** iPhone 15 Pro–proportioned mock: titanium frame, side buttons, bezel, Dynamic Island, glass sheen. */
export function IPhone({ src, alt = "", className, sizes = "(max-width: 768px) 30vw, 12rem", fit = "cover", statusBar = false }: IPhoneProps) {
  return (
    <div className={cn("relative aspect-[716/1466] w-full", className)}>
      <span className={cn("absolute -left-[1.6%] top-[17%] h-[4.5%] w-[1.8%] rounded-l-sm", TITANIUM)} aria-hidden="true" />
      <span className={cn("absolute -left-[1.6%] top-[25%] h-[8.5%] w-[1.8%] rounded-l-sm", TITANIUM)} aria-hidden="true" />
      <span className={cn("absolute -left-[1.6%] top-[35.5%] h-[8.5%] w-[1.8%] rounded-l-sm", TITANIUM)} aria-hidden="true" />
      <span className={cn("absolute -right-[1.6%] top-[28%] h-[13%] w-[1.8%] rounded-r-sm", TITANIUM)} aria-hidden="true" />

      <div
        className={cn(
          "absolute inset-0 rounded-[17%/8.3%] p-[1.7%] shadow-[0_40px_70px_-25px_rgba(0,0,0,0.95),0_0_0_1px_rgba(255,255,255,0.06)]",
          TITANIUM
        )}
      >
        <div className="size-full rounded-[15.6%/7.6%] bg-black p-[3.4%] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05)]">
          <div className="relative size-full overflow-hidden rounded-[12.6%/6.1%] bg-[#0b0b0b] [container-type:inline-size]">
            <div className={cn("absolute inset-x-0 bottom-0", statusBar ? "top-[13cqw]" : "top-0")}>
              {fit === "width" ? (
                <Image
                  src={src}
                  alt={alt}
                  width={720}
                  height={1600}
                  sizes={sizes}
                  className="absolute inset-x-0 top-0 h-auto w-full"
                  draggable={false}
                />
              ) : (
                <Image src={src} alt={alt} fill sizes={sizes} className="object-cover object-top" draggable={false} />
              )}
            </div>
            {statusBar ? <StatusBar /> : null}
            <span
              className="absolute left-1/2 top-[1.8%] z-20 h-[3.7%] w-[31%] -translate-x-1/2 rounded-full bg-black shadow-[0_0_0_1px_rgba(255,255,255,0.04)]"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute inset-0 z-20 bg-[linear-gradient(125deg,rgba(255,255,255,0.14)_0%,rgba(255,255,255,0.03)_28%,transparent_45%)]"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
