import Image from "next/image";
import { useEffect, useRef, useState, type RefObject } from "react";
import { prefersMotion } from "@/lib/motion";
import bloomImg from "../../public/skills-bloom.png";

type SkillsBloomProps = {
  scrollRef: RefObject<HTMLElement | null>;
};

/** Metallic bloom graphic: scroll down rotates CW, scroll up rotates CCW while the section is on screen. */
export default function SkillsBloom({ scrollRef }: SkillsBloomProps) {
  const visualRef = useRef<HTMLDivElement>(null);
  const rotation = useRef(0);
  const smooth = useRef(0);
  const lastScrollY = useRef(0);
  const inView = useRef(false);
  const [reduce, setReduce] = useState(true);

  useEffect(() => setReduce(!prefersMotion()), []);

  useEffect(() => {
    const section = scrollRef.current;
    if (!section || reduce) return;

    lastScrollY.current = window.scrollY;

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView.current = entry.isIntersecting;
      },
      { rootMargin: "-5% 0px -5% 0px", threshold: 0 }
    );
    observer.observe(section);

    let frame = 0;
    const loop = () => {
      const y = window.scrollY;
      const delta = y - lastScrollY.current;
      lastScrollY.current = y;

      if (inView.current && delta !== 0) {
        rotation.current += delta * 0.32;
      }

      smooth.current += (rotation.current - smooth.current) * 0.14;
      if (visualRef.current) {
        visualRef.current.style.transform = `rotate(${smooth.current.toFixed(3)}deg)`;
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [scrollRef, reduce]);

  return (
    <div
      className="pointer-events-none relative mx-auto flex w-full justify-center [mask-image:linear-gradient(to_bottom,#000_30%,transparent_82%)]"
      aria-hidden="true"
    >
      <div
        ref={visualRef}
        className="relative aspect-square w-[min(26rem,78vw)] opacity-80 brightness-75 will-change-transform sm:w-[28rem]"
        style={{ transform: "rotate(0deg)" }}
      >
        <Image
          src={bloomImg}
          alt=""
          fill
          sizes="(max-width: 640px) 80vw, 26rem"
          priority
          className="object-contain"
          draggable={false}
        />
      </div>
    </div>
  );
}