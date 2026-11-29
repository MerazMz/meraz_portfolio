import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { motionTokens } from "@/lib/motion";
import { cn } from "@/utils";
import { buttonClasses, type ButtonSize, type ButtonVariant } from "./button";

async function writeClipboard(text: string) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const area = document.createElement("textarea");
  area.value = text;
  area.style.cssText = "position:fixed;opacity:0;font-size:16px;";
  document.body.appendChild(area);
  area.select();
  const ok = document.execCommand("copy");
  area.remove();
  if (!ok) throw new Error("Copy failed");
}

type CopyEmailProps = {
  email: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  confetti?: boolean;
  label?: string;
};

/** Copy button with in-place confirmation (UIArc copy-button pattern), optionally celebrating with confetti. */
export function CopyEmail({ email, variant = "secondary", size = "md", className, confetti = false, label = "Copy email" }: CopyEmailProps) {
  const [state, setState] = useState<"idle" | "copied" | "error">("idle");
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => clearTimeout(timeout.current), []);

  const onClick = useCallback(
    async (e: MouseEvent<HTMLButtonElement>) => {
      clearTimeout(timeout.current);
      const rect = e.currentTarget.getBoundingClientRect();
      try {
        await writeClipboard(email);
        setState("copied");
        if (confetti) {
          const { default: fire } = await import("canvas-confetti");
          fire({
            particleCount: 50,
            spread: 60,
            origin: {
              x: (rect.left + rect.width / 2) / window.innerWidth,
              y: (rect.top + rect.height / 2) / window.innerHeight,
            },
            colors: ["#4ade80", "#ffffff", "#a3a3a3"],
            disableForReducedMotion: true,
          });
        }
      } catch {
        setState("error");
      }
      timeout.current = setTimeout(() => setState("idle"), 1900);
    },
    [email, confetti]
  );

  const text = state === "copied" ? "Copied" : state === "error" ? "Copy failed" : label;

  return (
    <button type="button" onClick={onClick} className={buttonClasses(variant, size, cn("overflow-hidden", className))}>
      <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ overflow: "visible" }}>
        <motion.rect
          x="8" y="8" width="13" height="13" rx="2"
          initial={false}
          animate={state === "copied" ? { scale: 0.7, opacity: 0 } : { scale: 1, opacity: 1 }}
          transition={motionTokens.spring.smooth}
        />
        <motion.path
          d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"
          initial={false}
          animate={state === "copied" ? { x: 4, y: 4, opacity: 0 } : { x: 0, y: 0, opacity: 1 }}
          transition={motionTokens.spring.smooth}
        />
        <motion.path
          d="M5 12.5 9.5 17 19 7.5"
          initial={false}
          animate={state === "copied" ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
          transition={{ ...motionTokens.spring.smooth, delay: state === "copied" ? 0.06 : 0 }}
        />
      </svg>
      <span className="relative inline-grid">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={text}
            initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
            transition={{ duration: motionTokens.duration.standard, ease: motionTokens.ease.standard }}
          >
            {text}
          </motion.span>
        </AnimatePresence>
      </span>
      <span className="sr-only" aria-live="polite">
        {state === "copied" ? `${email} copied to clipboard` : ""}
      </span>
    </button>
  );
}
