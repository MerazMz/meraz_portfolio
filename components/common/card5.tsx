import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import type { StaticImageData } from "next/image";
import { useRef } from "react";
import { IPhone } from "./iphone";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import { PROJECTS } from "../../constants";
import prolance1 from "../../public/prolance-featured-1.jpg";
import prolance2 from "../../public/prolance-featured-2.jpg";
import prolance3 from "../../public/prolance-featured-3.jpg";

const prolance = PROJECTS.find((p) => p.name === "Prolance");

type Pose = { x: string; y: string; rotate: number };

/** Each phone rises from `from` into a fanned `to`: centre in front, sides lower and tilted outward. */
const PHONES: { src: StaticImageData; from: Pose; to: Pose; front?: boolean }[] = [
  { src: prolance2, from: { x: "30%", y: "55%", rotate: -20 }, to: { x: "20%", y: "18%", rotate: -10 } },
  { src: prolance1, from: { x: "0%", y: "34%", rotate: 0 }, to: { x: "0%", y: "0%", rotate: 0 }, front: true },
  { src: prolance3, from: { x: "-30%", y: "55%", rotate: 20 }, to: { x: "-20%", y: "18%", rotate: 10 } },
];

function RisingPhone({ src, from, to, front, progress }: (typeof PHONES)[number] & { progress: MotionValue<number> }) {
  const x = useTransform(progress, [0, 1], [from.x, to.x]);
  const y = useTransform(progress, [0, 1], [from.y, to.y]);
  const rotate = useTransform(progress, [0, 1], [from.rotate, to.rotate]);

  return (
    <motion.div
      className={
        front
          ? "relative z-10 w-[30%] max-w-[12rem] will-change-transform"
          : "relative w-[27%] max-w-[10.75rem] will-change-transform"
      }
      style={{ x, y, rotate }}
    >
      <IPhone src={src} fit="width" statusBar />
    </motion.div>
  );
}

const Card5 = () => {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 95%", "center 55%"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.6 });
  const settled = useMotionValue(1);
  const progress = reduce ? settled : smooth;

  return (
    <a
      ref={ref}
      href={prolance?.url}
      target="_blank"
      rel="noreferrer"
      className="card-surface group flex h-full min-h-[22rem] flex-col sm:min-h-[24rem]"
      aria-label="Featured project: Prolance, a freelancing marketplace. Opens the live site."
    >
      <div className="relative z-10 flex items-start justify-between gap-4 p-5 sm:p-7">
        <div className="xl:ml-auto xl:text-right">
          <p className="eyebrow xl:justify-end">Featured project</p>
          <h3 className="mt-4 font-outfit text-2xl font-semibold leading-tight tracking-tight text-fg sm:text-[1.75rem]">
            Featuring <span className="font-nyght font-normal italic text-success">Prolance</span>
          </h3>
          <p className="mt-2 max-w-[18rem] text-sm leading-relaxed text-fg-3 xl:ml-auto">
            A freelancing marketplace that connects freelancers and clients.
          </p>
        </div>
        <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line text-fg-2 transition-[transform,color,border-color] duration-300 ease-standard fine:group-hover:-translate-y-0.5 fine:group-hover:translate-x-0.5 fine:group-hover:border-line-strong fine:group-hover:text-fg">
          <ArrowUpRightIcon size={16} />
        </span>
      </div>

      <div
        className="relative mt-auto flex h-[13rem] items-start justify-center overflow-hidden px-[4%] pt-4 sm:h-[15rem] lg:h-[17rem]"
        aria-hidden="true"
      >
        {PHONES.map((phone) => (
          <RisingPhone key={phone.src.src} {...phone} progress={progress} />
        ))}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-surface to-transparent" />
      </div>
    </a>
  );
};

export default Card5;
