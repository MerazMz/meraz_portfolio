import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { useMediaQuery } from "@/hooks/useViewport";
import { prefersMotion } from "@/lib/motion";
import { cn } from "@/utils";

const FINE_POINTER = "(hover: hover) and (pointer: fine)";

const Cursor = () => {
  const fine = useMediaQuery(FINE_POINTER);
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressing, setPressing] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 280, damping: 28, mass: 0.4 });
  const ringY = useSpring(y, { stiffness: 280, damping: 28, mass: 0.4 });

  useEffect(() => {
    setEnabled(fine && prefersMotion());
  }, [fine]);

  useEffect(() => {
    if (!enabled) return;

    const root = document.documentElement;
    root.classList.add("custom-cursor");

    const onMove = (e: MouseEvent) => {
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
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
  <>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[100] size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white mix-blend-difference"
        style={{ x, y }}
        animate={{ scale: pressing ? 0.6 : 1 }}
        transition={{ duration: 0.12 }}
        aria-hidden="true"
      />
      <motion.div
        className={cn(
          "pointer-events-none fixed left-0 top-0 z-[99] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/35 mix-blend-difference",
          hovering ? "size-11 border-white/55" : "size-8"
        )}
        style={{ x: ringX, y: ringY }}
        animate={{ scale: pressing ? 0.85 : 1 }}
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
        aria-hidden="true"
      />
    </>
  );
};

export default Cursor;