import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { motionTokens } from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "li" | "article" | "header";
};

/** Fades content up once as it enters the viewport. MotionConfig drops the travel for reduced motion. */
export function Reveal({ children, className, delay = 0, y = 18, as = "div" }: RevealProps) {
  const Component = motion[as];
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.7, ease: motionTokens.ease.enter, delay }}
    >
      {children}
    </Component>
  );
}
