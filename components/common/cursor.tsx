import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useMediaQuery } from "@/hooks/useViewport";
import { prefersMotion } from "@/lib/motion";

const FINE_POINTER = "(hover: hover) and (pointer: fine)";

/** Paper-plane style pointer; tip leads, body springs behind slightly. */
const Cursor = () => {
  const fine = useMediaQuery(FINE_POINTER);
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressing, setPressing] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rotate = useMotionValue(0);
  const planeX = useSpring(x, { stiffness: 420, damping: 32, mass: 0.35 });
  const planeY = useSpring(y, { stiffness: 420, damping: 32, mass: 0.35 });
  const planeRotate = useSpring(rotate, { stiffness: 200, damping: 22, mass: 0.4 });
  const last = useRef({ x: -100, y: -100 });

  useEffect(() => {
    setEnabled(fine && prefersMotion());
  }, [fine]);

  useEffect(() => {
    if (!enabled) return;

    const root = document.documentElement;
    root.classList.add("custom-cursor");

    const onMove = (e: MouseEvent) => {
      const dx = e.clientX - last.current.x;
      const dy = e.clientY - last.current.y;
      if (Math.hypot(dx, dy) > 1.25) {
        rotate.set((Math.atan2(dy, dx) * 180) / Math.PI);
      }
      last.current = { x: e.clientX, y: e.clientY };
      x.set(e.clientX);
      y.set(e.clientY);
    };

    const interactive = 'a, button, [role="button"], input, textarea, select, label, summary, [data-cursor="hover"]';

    const onOver = (e: MouseEvent) => {
      const t = e.target as Element | null;
      if (t?.closest(interactive)) setHovering(true);
    };
    const onOut = (e: MouseEvent) => {
      const t = e.target as Element | null;
      if (t?.closest(interactive)) setHovering(false);
    };
    const onDown = () => setPressing(true);
    const onUp = () => setPressing(false);

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("mouseup", onUp);

    return () => {
      root.classList.remove("custom-cursor");
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("mouseup", onUp);
    };
  }, [enabled, x, y, rotate]);

  if (!enabled) return null;

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[100] origin-left mix-blend-difference"
      style={{
        x: planeX,
        y: planeY,
        rotate: planeRotate,
        transformOrigin: "0% 50%",
      }}
      animate={{ scale: pressing ? 0.82 : hovering ? 1.15 : 1 }}
      transition={{ type: "spring", stiffness: 420, damping: 26 }}
      aria-hidden="true"
    >
      <svg
        width={hovering ? 28 : 23}
        height={hovering ? 28 : 23}
        viewBox="0 0 24 24"
        fill="none"
        className="text-white drop-shadow-[0_0_6px_rgba(255,255,255,0.35)]"
      >
        <path
          fill="currentColor"
          d="M3.1 20.2 21.2 12 3.1 3.8 5.4 11l9.6 1-9.6 1-2.3 7.2Z"
        />
        <path
          fill="currentColor"
          fillOpacity={0.35}
          d="M5.4 11 21.2 12 14.8 15.5 10.5 12 5.4 11Z"
        />
      </svg>
    </motion.div>
  );
};

export default Cursor;