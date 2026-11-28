import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { motionTokens } from "@/lib/motion";
import { cn } from "@/utils";

const TAGS = ["Motion", "Type", "Feedback", "Craft"] as const;
type Tag = (typeof TAGS)[number];

const content: Record<Tag, { title: string; desc: string }> = {
  Motion: { title: "Micro-interactions", desc: "Subtle movement that confirms intent, never distracting." },
  Type: { title: "Typography", desc: "Clean hierarchy and rhythm for effortless scanning." },
  Feedback: { title: "Responsiveness", desc: "Every hover, click, and focus gets a crisp response." },
  Craft: { title: "Attention to detail", desc: "Polish lives in the edges: spacing, timing, and states." },
};

const Card2 = () => {
  const [active, setActive] = useState<Tag>("Motion");
  const id = "philosophy";
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (index + dir + TAGS.length) % TAGS.length;
    setActive(TAGS[next]);
    tabRefs.current[next]?.focus();
  };

  return (
    <article className="card-surface flex h-full flex-col justify-between gap-8 p-5 sm:p-7 lg:flex-row lg:items-stretch xl:gap-6 xl:pb-40">
      <div className="flex max-w-sm flex-col">
        <p className="eyebrow">Detail-driven UI</p>
        <h3 className="mt-5 font-outfit text-[1.75rem] font-semibold leading-[1.1] tracking-tight text-fg sm:text-[2rem]">
          Interfaces
          <span className="block font-nyght font-normal italic text-fg-2">you can feel.</span>
        </h3>
        <p className="mt-4 text-sm leading-relaxed text-fg-3 text-pretty">
          I strive to create digital experiences that feel organic and human, where every pixel has a purpose.
        </p>
      </div>

      <div className="flex w-full flex-col gap-5 lg:max-w-[20rem] lg:justify-between xl:w-[16.5rem] xl:flex-none">
        <p className="eyebrow lg:justify-end">Philosophy ✦</p>
        <div
          role="tablist"
          aria-label="Design philosophy"
          className="grid grid-cols-4 gap-0.5 rounded-full border border-line bg-black p-1"
        >
          {TAGS.map((tag, i) => {
            const isActive = active === tag;
            return (
              <button
                key={tag}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                id={`${id}-tab-${tag}`}
                role="tab"
                type="button"
                aria-selected={isActive}
                aria-controls={`${id}-panel`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActive(tag)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={cn(
                  "relative h-9 rounded-full px-1 font-outfit text-xs transition-colors duration-200 sm:text-[13px]",
                  isActive ? "text-black" : "text-fg-3 fine:hover:text-fg"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId={`${id}-highlight`}
                    className="absolute inset-0 rounded-full bg-fg"
                    transition={motionTokens.spring.morph}
                    aria-hidden="true"
                  />
                )}
                <span className="relative">{tag}</span>
              </button>
            );
          })}
        </div>
        <div
          id={`${id}-panel`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${active}`}
          className="relative min-h-[4.5rem] lg:text-right"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 6, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -6, filter: "blur(4px)", transition: { duration: motionTokens.duration.exit } }}
              transition={{ duration: motionTokens.duration.considered, ease: motionTokens.ease.standard }}
            >
              <p className="font-outfit text-base font-medium text-fg">{content[active].title}</p>
              <p className="mt-1 text-sm leading-relaxed text-fg-3">{content[active].desc}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </article>
  );
};

export default Card2;
