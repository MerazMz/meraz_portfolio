import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import type { StaticImageData } from "next/image";
import { useRef } from "react";
import { IPhone } from "./iphone";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import { PROJECTS } from "../../constants";
import prolance1 from "../../public/prolance1.jpeg";
import prolance2 from "../../public/prolance2.jpeg";
import prolance3 from "../../public/prolance3.jpeg";

const prolance = PROJECTS.find((p) => p.name === "Prolance");

/** Fanned start pose per phone; every value eases to 0 so the three end level and upright. */
const PHONES: { src: StaticImageData; from: { x: string; y: string; rotate: number } }[] = [
  { src: prolance2, from: { x: "18%", y: "42%", rotate: -14 } },
  { src: prolance1, from: { x: "0%", y: "26%", rotate: 0 } },
  { src: prolance3, from: { x: "-18%", y: "42%", rotate: 14 } },
];

function RisingPhone({ src, from, progress }: { src: StaticImageData; from: (typeof PHONES)[number]["from"]; progress: MotionValue<number> }) {
  const x = useTransform(progress, [0, 1], [from.x, "0%"]);
  const y = useTransform(progress, [0, 1], [from.y, "0%"]);
  const rotate = useTransform(progress, [0, 1], [from.rotate, 0]);

  return (
    <motion.div className="w-[26%] max-w-[10.5rem] origin-bottom will-change-transform" style={{ x, y, rotate }}>
      <IPhone src={src} />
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
        className="relative mt-auto flex h-[12rem] items-start justify-center gap-[3%] overflow-hidden px-[4%] pt-3 sm:h-[14rem] lg:h-[15.5rem]"
        aria-hidden="true"
      >
        {PHONES.map((phone) => (
          <RisingPhone key={phone.src.src} src={phone.src} from={phone.from} progress={progress} />
        ))}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-surface to-transparent" />
      </div>
    </a>
  );
};

export default Card5;
