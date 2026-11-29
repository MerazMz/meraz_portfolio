import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { prefersMotion } from "@/lib/motion";

let instance: Lenis | null = null;

/** The live Lenis instance, or null when smooth scrolling is off (reduced motion). */
export const getLenis = () => instance;

/** Inertia-based page scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync. */
export function useSmoothScroll() {
  useEffect(() => {
    if (!prefersMotion()) return;

    gsap.registerPlugin(ScrollTrigger);
    const headerOffset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;

    const lenis = new Lenis({
      lerp: 0.09,
      wheelMultiplier: 0.95,
      anchors: { offset: -headerOffset },
      autoToggle: true,
      stopInertiaOnNavigate: true,
    });

    instance = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
      instance = null;
    };
  }, []);
}
