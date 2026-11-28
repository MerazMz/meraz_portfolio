// Copyright Ayush Singh 2021,2022. All Rights Reserved.
// Project: folio
// Author contact: https://www.linkedin.com/in/alphaayush/
// This file is licensed under the MIT License.
// License text available at https://opensource.org/licenses/MIT

import { gsap, Linear } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useEffect, useRef } from "react";
import { prefersMotion } from "@/lib/motion";

const QuoteSection = () => {
  const quoteRef = useRef<HTMLParagraphElement>(null);
  const targetSection = useRef<HTMLElement>(null);

  useEffect(() => {
    const strong = quoteRef.current?.querySelector(".text-strong");
    if (!prefersMotion() || !strong) {
      if (strong) (strong as HTMLElement).style.backgroundPositionX = "100%";
      return;
    }

    const timeline = gsap.timeline({ defaults: { ease: Linear.easeNone } });
    timeline
      .from(quoteRef.current, { opacity: 0, duration: 2 })
      .to(strong, { backgroundPositionX: "100%", duration: 1 });

    const trigger = ScrollTrigger.create({
      trigger: targetSection.current,
      start: "center bottom",
      end: "center center",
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
      ref={targetSection}
      aria-label="Philosophy"
      className="section-container flex min-h-[40svh] w-full items-center justify-center py-12 md:min-h-[50svh]"
    >
      <p
        ref={quoteRef}
        className="max-w-[18ch] text-center font-outfit font-medium text-fg text-balance"
        style={{ fontSize: "clamp(2rem, 5.6vw, 4.5rem)", lineHeight: 1.08, letterSpacing: "-0.03em" }}
      >
        I have a <span className="text-strong font-nyght font-normal italic">strong obsession</span> for attention to detail.
      </p>
    </section>
  );
};

export default QuoteSection;
