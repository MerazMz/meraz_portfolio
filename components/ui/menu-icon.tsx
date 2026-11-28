import { motion } from "framer-motion";
import { motionTokens } from "@/lib/motion";

/** Menu to close morph from UIArc's icon-morph: outer lines rotate into an X while the middle folds away. */
export function MenuIcon({ open, size = 20 }: { open: boolean; size?: number }) {
  const t = motionTokens.spring.morph;
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
      style={{ overflow: "visible" }}
    >
      <motion.path d="M4 7h16" initial={false} animate={open ? { y: 5, rotate: 45 } : { y: 0, rotate: 0 }} transition={t} />
      <motion.path
        d="M4 12h16"
        initial={false}
        animate={open ? { opacity: 0, scaleX: 0.2 } : { opacity: 1, scaleX: 1 }}
        transition={{ ...motionTokens.spring.snappy, opacity: { duration: motionTokens.duration.fast } }}
      />
      <motion.path d="M4 17h16" initial={false} animate={open ? { y: -5, rotate: -45 } : { y: 0, rotate: 0 }} transition={t} />
    </svg>
  );
}
