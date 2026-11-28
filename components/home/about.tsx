import { gsap, Linear } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useEffect, useRef } from "react";
import { prefersMotion } from "@/lib/motion";

const AboutSection = () => {
  const quoteRef = useRef<HTMLParagraphElement>(null);
  const targetSection = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!prefersMotion() || !quoteRef.current) return;

    const first = quoteRef.current.querySelector(".about-1");
    const second = quoteRef.current.querySelector(".about-2");
    const timeline = gsap.timeline({ defaults: { ease: Linear.easeNone, duration: 0.1 } });
    timeline
      .fromTo(first, { opacity: 0.15 }, { opacity: 1 })
      .to(first, { opacity: 0.15, delay: 0.5 })
      .fromTo(second, { opacity: 0.15 }, { opacity: 1 }, "<")
      .to(second, { opacity: 0.15, delay: 1 });

    const trigger = ScrollTrigger.create({
      trigger: targetSection.current,
      start: "center 80%",
      end: "center top",
      scrub: 0,
      animation: timeline,
    });

    return () => {
      trigger.kill();
      timeline.kill();
    };
  }, []);

  return (
    <section
      id="about"
      ref={targetSection}
      aria-label="About"
      className="section-container flex min-h-[80svh] w-full flex-col justify-center py-24 lg:min-h-[100svh]"
    >
      <p className="eyebrow mb-8">
        <span className="h-px w-6 bg-line-strong" aria-hidden="true" />
        About
      </p>
      <p
        ref={quoteRef}
        className="max-w-[22ch] font-outfit font-medium text-fg text-balance sm:max-w-[26ch] lg:max-w-[30ch]"
        style={{ fontSize: "clamp(1.875rem, 5.2vw, 4.25rem)", lineHeight: 1.12, letterSpacing: "-0.03em" }}
      >
        <span className="about-1">
          Not everything needs to make sense at first. I just follow the{" "}
          <span className="font-nyght font-normal italic text-accent">pattern</span> and build until it clicks.
        </span>{" "}
        <span className="about-2 mt-[0.4em] block">
          Somewhere between trial, error, and instinct, things turn into{" "}
          <span className="font-nyght font-normal italic text-accent">experiences</span> you don&apos;t question.
        </span>
      </p>
    </section>
  );
};

export default AboutSection;
