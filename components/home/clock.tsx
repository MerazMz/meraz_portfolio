import { useEffect, useRef, useState } from "react";
import clockImage from "../../public/clock.png";
import { IST_OFFSET_MS } from "@/hooks/useIndiaTime";

interface AnalogClockProps {
  /** Must be unique per page: a filter defined inside a display:none clock can't be referenced by another. */
  id?: string;
  running?: boolean;
  smooth?: boolean;
  className?: string;
}

function istAngles(withMs: boolean) {
  const t = new Date(Date.now() + IST_OFFSET_MS);
  const h = t.getUTCHours();
  const m = t.getUTCMinutes();
  const s = t.getUTCSeconds() + (withMs ? t.getUTCMilliseconds() / 1000 : 0);
  return {
    sec: s * 6,
    min: (m + s / 60) * 6,
    hour: ((h % 12) + m / 60 + s / 3600) * 30,
  };
}

/** Analog clock showing Jalandhar time. It only animates while on screen. */
const AnalogClock = ({ id = "clock", running = true, smooth = false, className }: AnalogClockProps) => {
  const [mounted, setMounted] = useState(false);
  const shadowId = `${id}-hand-shadow`;
  const rootRef = useRef<SVGSVGElement>(null);
  const hourHandRef = useRef<SVGGElement>(null);
  const minHandRef = useRef<SVGGElement>(null);
  const secHandRef = useRef<SVGGElement>(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!mounted || !running || !rootRef.current) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const useSmooth = smooth && !reduce;
    let frameId = 0;
    let intervalId: ReturnType<typeof setInterval> | undefined;

    const paint = () => {
      const a = istAngles(useSmooth);
      secHandRef.current?.setAttribute("transform", `rotate(${a.sec})`);
      minHandRef.current?.setAttribute("transform", `rotate(${a.min})`);
      hourHandRef.current?.setAttribute("transform", `rotate(${a.hour})`);
    };
    const loop = () => {
      paint();
      frameId = requestAnimationFrame(loop);
    };
    const start = () => {
      stop();
      paint();
      if (useSmooth) frameId = requestAnimationFrame(loop);
      else intervalId = setInterval(paint, 1000);
    };
    const stop = () => {
      cancelAnimationFrame(frameId);
      if (intervalId) clearInterval(intervalId);
    };

    paint();
    const observer = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
    observer.observe(rootRef.current);

    return () => {
      observer.disconnect();
      stop();
    };
  }, [mounted, running, smooth]);

  return (
    <svg
      ref={rootRef}
      viewBox="-100 -100 200 200"
      className={className}
      role="img"
      aria-label="Analog clock showing the time in Jalandhar"
    >
      <defs>
        <filter id={shadowId} x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="2" dy="3" stdDeviation="2" floodColor="#000" floodOpacity="0.6" />
        </filter>
      </defs>

      <image href={clockImage.src} x="-100" y="-100" height="200" width="200" />

      <g filter={`url(#${shadowId})`} style={{ opacity: mounted ? 1 : 0 }}>
        <g ref={hourHandRef}>
          <path d="M -3 0 L -2 -35 L 0 -45 L 2 -35 L 3 0 Z" fill="#999" />
          <path d="M -1.5 0 L -1 -33 L 0 -41 L 1 -33 L 1.5 0 Z" fill="#fff" />
        </g>
        <g ref={minHandRef}>
          <path d="M -2.5 0 L -1.5 -62 L 0 -72 L 1.5 -62 L 2.5 0 Z" fill="#999" />
          <path d="M -1.2 0 L -0.8 -60 L 0 -68 L 0.8 -60 L 1.2 0 Z" fill="#fff" />
        </g>
        <g ref={secHandRef}>
          <line x1="0" y1="18" x2="0" y2="-75" stroke="#ccc" strokeWidth="1" />
          <circle cx="0" cy="12" r="2.5" fill="#ccc" />
        </g>
      </g>

      <circle r="4" fill="#666" filter={`url(#${shadowId})`} />
      <circle r="2.5" fill="#fff" />
      <circle r="1" fill="#222" />
    </svg>
  );
};

export default AnalogClock;
