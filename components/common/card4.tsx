import dynamic from "next/dynamic";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { cn } from "@/utils";

const Globe = dynamic(() => import("./globe"), { ssr: false });

const locations = [
  { name: "India", coords: [28.6139, 77.209] as [number, number], dot: "#4ade80" },
  { name: "USA", coords: [40.7128, -74.006] as [number, number], dot: "#f87171" },
  { name: "UK", coords: [51.5074, -0.1278] as [number, number], dot: "#60a5fa" },
  { name: "UAE", coords: [25.2048, 55.2708] as [number, number], dot: "#fb923c" },
];

const Card4 = () => {
  const [active, setActive] = useState<string | null>(null);
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "200px 0px" });
  const activeCoords = locations.find((l) => l.name === active)?.coords ?? null;

  return (
    <article ref={ref} className="card-surface flex h-full min-h-[22rem] flex-col p-5 sm:min-h-[24rem] sm:p-7">
      <div className="relative z-10 max-w-[16rem]">
        <p className="eyebrow">Available globally</p>
        <h3 className="mt-4 font-outfit text-2xl font-semibold leading-tight tracking-tight text-fg sm:text-[1.75rem]">
          Adaptable across <span className="font-nyght font-normal italic text-fg-2">timezones.</span>
        </h3>
      </div>

      <div
        className="pointer-events-none absolute -bottom-[22%] -left-[14%] w-[88%] max-w-[26rem] sm:-bottom-[30%] sm:w-[78%]"
        aria-hidden="true"
      >
        {inView ? <Globe activeLocation={activeCoords} /> : <div className="aspect-square w-full" />}
      </div>

      <div
        role="group"
        aria-label="Focus the globe on a region"
        className="relative z-10 mt-auto flex flex-col items-end gap-1.5 self-end"
      >
        {locations.map((loc) => {
          const isActive = active === loc.name;
          return (
            <button
              key={loc.name}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActive(isActive ? null : loc.name)}
              className={cn(
                "press inline-flex h-8 min-w-[5.25rem] items-center justify-between gap-2 rounded-full border px-3 font-outfit text-xs transition-colors duration-200",
                isActive
                  ? "border-line-strong bg-white/[0.08] text-fg"
                  : "border-line bg-black/60 text-fg-3 backdrop-blur fine:hover:border-line-strong fine:hover:text-fg"
              )}
            >
              <span className="size-1.5 rounded-full" style={{ backgroundColor: loc.dot }} aria-hidden="true" />
              {loc.name}
            </button>
          );
        })}
      </div>
    </article>
  );
};

export default Card4;
