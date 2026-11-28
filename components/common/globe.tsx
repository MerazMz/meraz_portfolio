import { useEffect, useRef } from "react";
import createGlobe from "cobe";

export const GLOBE_MARKERS = [
  { location: [28.6139, 77.209] as [number, number], size: 0.06, color: [0.29, 0.87, 0.5] as [number, number, number] },
  { location: [40.7128, -74.006] as [number, number], size: 0.06, color: [0.97, 0.44, 0.44] as [number, number, number] },
  { location: [25.2048, 55.2708] as [number, number], size: 0.06, color: [0.98, 0.57, 0.24] as [number, number, number] },
  { location: [51.5074, -0.1278] as [number, number], size: 0.06, color: [0.38, 0.65, 0.98] as [number, number, number] },
];

export default function Globe({ activeLocation }: { activeLocation?: [number, number] | null }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const currentPhi = useRef(0);
  const currentTheta = useRef(0.2);
  const activeLocationRef = useRef<[number, number] | null>(null);

  useEffect(() => {
    activeLocationRef.current = activeLocation || null;
  }, [activeLocation]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = canvas.offsetWidth;
    const onResize = () => {
      width = canvas.offsetWidth;
    };
    window.addEventListener("resize", onResize, { passive: true });

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const globe = createGlobe(canvas, {
      devicePixelRatio: dpr,
      width: width * dpr,
      height: width * dpr,
      phi: currentPhi.current,
      theta: currentTheta.current,
      dark: 1,
      diffuse: 3,
      mapSamples: 16000,
      mapBrightness: 1.8,
      baseColor: [1, 1, 1],
      markerColor: [1, 1, 1],
      glowColor: [0.1, 0.1, 0.1],
      markers: GLOBE_MARKERS,
      onRender: (state: Record<string, number>) => {
        let targetPhi = currentPhi.current + (reduce ? 0 : 0.0025);
        let targetTheta = 0.2;

        if (activeLocationRef.current) {
          const [lat, lng] = activeLocationRef.current;
          targetPhi = Math.PI - ((lng * Math.PI) / 180 - Math.PI / 2);
          targetTheta = (lat * Math.PI) / 180;
        }

        currentPhi.current += (targetPhi - currentPhi.current) * (activeLocationRef.current ? 0.06 : 1);
        currentTheta.current += (targetTheta - currentTheta.current) * 0.06;

        state.phi = currentPhi.current;
        state.theta = currentTheta.current;
        state.width = width * dpr;
        state.height = width * dpr;
      },
    });

    requestAnimationFrame(() => {
      canvas.style.opacity = "1";
    });

    return () => {
      globe.destroy();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className="aspect-square w-full">
      <canvas
        ref={canvasRef}
        className="size-full opacity-0 transition-opacity duration-1000"
        style={{ contain: "layout paint size" }}
      />
    </div>
  );
}
