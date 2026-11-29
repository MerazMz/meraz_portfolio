// Copyright Ayush Singh 2021,2022. All Rights Reserved.
// Project: folio
// Author contact: https://www.linkedin.com/in/alphaayush/
// This file is licensed under the MIT License.
// License text available at https://opensource.org/licenses/MIT

import Image from "next/image";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { motionTokens } from "@/lib/motion";
import { cn } from "@/utils";
import { CheckpointNode, ItemSize, MENULINKS, NodeTypes, TIMELINE } from "../../constants";

type Milestone = CheckpointNode & { index: number; year: string };
type YearGroup = { year: string; items: Milestone[] };

function groupByYear(): YearGroup[] {
  const groups: YearGroup[] = [];
  let index = 0;
  TIMELINE.forEach((node) => {
    if (node.type !== NodeTypes.CHECKPOINT) return;
    if (node.size === ItemSize.LARGE) {
      groups.push({ year: node.title, items: [] });
      return;
    }
    const group = groups[groups.length - 1];
    if (group) group.items.push({ ...node, index: index++, year: group.year });
  });
  return groups.filter((g) => g.items.length);
}

const TimelineSection = () => {
  const groups = useMemo(groupByYear, []);
  const milestones = useMemo(() => groups.flatMap((g) => g.items), [groups]);
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);

  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 60%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 });

  useEffect(() => {
    const items = listRef.current?.querySelectorAll<HTMLElement>("[data-milestone]");
    if (!items?.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.milestone));
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const current = milestones[active];

  return (
    <section id={MENULINKS[3].ref} aria-labelledby="timeline-title" className="section-container section-space">
      <SectionHeading
        id="timeline-title"
        eyebrow="Milestones"
        title={
          <>
            A quick recap of <span className="serif-accent">proud moments.</span>
          </>
        }
        className="mb-12 sm:mb-16"
      />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16 xl:gap-24">
        <ol ref={listRef} className="relative flex flex-col pl-8 sm:pl-12">
          <span className="absolute bottom-0 left-[5px] top-2 w-px bg-line sm:left-[7px]" aria-hidden="true" />
          <motion.span
            className="absolute bottom-0 left-[5px] top-2 w-px origin-top bg-fg sm:left-[7px]"
            style={{ scaleY: progress }}
            aria-hidden="true"
          />

          {groups.map((group) => (
            <li key={group.year} className="relative pb-6 last:pb-0">
              <Reveal>
                <h3 className="relative mb-4 font-outfit text-[clamp(2.25rem,5vw,3.5rem)] font-semibold leading-none tracking-tight text-fg-3">
                  <span
                    className="absolute -left-8 top-1/2 size-[11px] -translate-y-1/2 rounded-full border border-line-strong bg-bg sm:-left-12 sm:size-[15px]"
                    aria-hidden="true"
                  />
                  {group.year}
                </h3>
              </Reveal>

              <ol className="flex flex-col">
                {group.items.map((item) => {
                  const isActive = item.index === active;
                  return (
                    <li key={item.index} data-milestone={item.index} className="relative py-6 sm:py-8">
                      <span
                        className={cn(
                          "absolute -left-8 top-[2.35rem] size-[11px] rounded-full border-2 transition-colors duration-300 sm:-left-12 sm:top-[2.85rem] sm:size-[15px]",
                          isActive ? "border-fg bg-fg" : "border-line-strong bg-bg"
                        )}
                        aria-hidden="true"
                      />
                      <Reveal
                        className={cn(
                          "flex flex-col gap-3 transition-opacity duration-500",
                          isActive ? "lg:opacity-100" : "lg:opacity-45"
                        )}
                      >
                        <div className="flex items-center gap-3">
                          {item.image ? (
                            <span
                              className={cn(
                                "grid size-10 shrink-0 place-items-center overflow-hidden rounded-xl border border-line p-1.5",
                                item.imageOnLight ? "bg-white" : "bg-white/[0.04]"
                              )}
                            >
                              <Image src={item.image} alt="" width={28} height={28} className="size-full object-contain" />
                            </span>
                          ) : null}
                          <h4 className="font-outfit text-lg font-medium leading-snug text-fg sm:text-xl">{item.title}</h4>
                        </div>
                        {item.subtitle ? (
                          <p className="max-w-lg text-[15px] leading-relaxed text-fg-2 text-pretty">{item.subtitle.trim()}</p>
                        ) : null}
                        {item.slideImage ? (
                          <div className="relative mt-2 aspect-[16/10] w-full overflow-hidden rounded-panel border border-line bg-raised lg:hidden">
                            <Image
                              src={item.slideImage}
                              alt={item.title}
                              fill
                              sizes="(max-width: 640px) 90vw, 70vw"
                              className="object-cover object-top"
                            />
                          </div>
                        ) : null}
                      </Reveal>
                    </li>
                  );
                })}
              </ol>
            </li>
          ))}
        </ol>

        <div className="hidden lg:block">
          <div className="sticky top-[calc(var(--header-height)+3rem)]">
            <div className="card-surface p-2">
              <div className="flex h-8 items-center gap-1.5 px-2">
                <span className="size-2 rounded-full bg-line-strong" />
                <span className="size-2 rounded-full bg-line-strong" />
                <span className="size-2 rounded-full bg-line-strong" />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[16px] bg-raised">
                <AnimatePresence initial={false}>
                  {current?.slideImage ? (
                    <motion.div
                      key={current.index}
                      className="absolute inset-0"
                      initial={{ opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.5, ease: motionTokens.ease.standard }}
                    >
                      <Image
                        src={current.slideImage}
                        alt={current.title}
                        fill
                        sizes="(max-width: 1440px) 45vw, 680px"
                        className="object-cover object-top"
                      />
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            </div>
            <div className="mt-4 flex items-baseline justify-between gap-4 px-1 font-outfit text-sm" aria-live="polite">
              <span className="truncate text-fg-2">{current?.title}</span>
              <span className="shrink-0 tabular-nums text-fg-3">
                {current?.year} · {String(active + 1).padStart(2, "0")}/{String(milestones.length).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
