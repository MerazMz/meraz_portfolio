import { motion } from "framer-motion";
import { LayersIcon, MapPinIcon } from "@/components/ui/icons";
import { motionTokens } from "@/lib/motion";
import { CURRENT_ROLE } from "../../constants";

const NAME = "MERAJ";

const Hero2 = () => {
  const ease = motionTokens.ease.enter;

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative isolate flex min-h-[100svh] w-full flex-col overflow-hidden"
    >
      <div className="hairline-grid pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />

      <div className="section-container flex flex-1 flex-col items-center justify-center pb-10 pt-28 text-center sm:pt-32">
        <motion.p
          className="eyebrow mb-6 sm:mb-8"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease, delay: 0.1 }}
        >
          <span className="relative flex size-1.5" aria-hidden="true">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60" />
            <span className="relative inline-flex size-1.5 rounded-full bg-success" />
          </span>
          {CURRENT_ROLE.status}
        </motion.p>

        <h1 className="sr-only">Meraj Haque, DevOps engineer at Paytm and full stack developer</h1>
        <div
          aria-hidden="true"
          className="flex select-none justify-center font-outfit font-black leading-[0.82] tracking-[-0.055em] text-fg"
          style={{ fontSize: "clamp(4.25rem, min(23vw, 34svh), 17rem)" }}
        >
          {NAME.split("").map((char, i) => (
            <span key={i} className="inline-block overflow-hidden pb-[0.04em]">
              <motion.span
                className="inline-block"
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, ease, delay: 0.15 + i * 0.06 }}
              >
                {char}
              </motion.span>
            </span>
          ))}
        </div>

        <motion.div
          className="mt-6 flex max-w-2xl flex-col items-center gap-2 sm:mt-8 sm:gap-3"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.55 }}
        >
          <p className="font-outfit text-[11px] uppercase tracking-[0.32em] text-fg-3 sm:text-xs sm:tracking-[0.4em]">
            I design and build products that
          </p>
          <p className="font-nyght text-[clamp(1.75rem,5vw,3.25rem)] italic leading-tight text-fg">
            deliver real impact.
          </p>
        </motion.div>
      </div>

      <motion.div
        className="section-container grid grid-cols-2 items-end gap-4 pb-6 sm:grid-cols-3 sm:pb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        <div className="flex flex-col items-start gap-1.5">
          <MapPinIcon size={16} className="mb-1 text-success" />
          <p className="font-outfit text-[11px] font-medium uppercase tracking-[0.18em] text-fg sm:text-xs">Based in Noida,</p>
          <p className="font-outfit text-[10px] uppercase tracking-[0.2em] text-fg-3 sm:text-[11px]">India</p>
        </div>

        <a
          href="#about"
          className="hidden flex-col items-center gap-3 justify-self-center font-outfit text-[11px] uppercase tracking-[0.22em] text-fg-3 transition-colors fine:hover:text-fg sm:flex"
        >
          Scroll to explore
          <span className="relative h-10 w-px overflow-hidden bg-line" aria-hidden="true">
            <span className="absolute inset-0 animate-scroll-cue bg-fg-2" />
          </span>
        </a>

        <div className="flex flex-col items-end gap-1.5 text-right">
          <LayersIcon size={16} className="mb-1 text-accent" />
          <p className="font-outfit text-[11px] font-medium uppercase tracking-[0.18em] text-fg sm:text-xs">DevOps Engineer</p>
          <p className="font-outfit text-[10px] uppercase tracking-[0.2em] text-fg-3 sm:text-[11px]">&amp; Full Stack</p>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero2;
