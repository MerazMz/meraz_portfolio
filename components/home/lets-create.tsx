import MarbleSprite from "@/components/ui/cobalt-sprite";
import { Reveal } from "@/components/ui/reveal";

function AvatarPlaceholder() {
  return (
    <span
      className="relative inline-grid size-[0.9em] shrink-0 translate-y-[0.06em] place-items-center overflow-hidden rounded-full border border-white/15 bg-gradient-to-br from-[#3a3a3e] to-[#121214] align-baseline"
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" className="size-[70%] translate-y-[12%] text-white/45" fill="currentColor">
        <circle cx="12" cy="8" r="4.2" />
        <path d="M3.5 22c.8-4.6 4.2-7.4 8.5-7.4s7.7 2.8 8.5 7.4z" />
      </svg>
    </span>
  );
}

const LetsCreateSection = () => (
  <section aria-labelledby="lets-create-title" className="section-container py-16 sm:py-24">
    <Reveal className="flex items-center justify-between gap-4 sm:gap-8">
      <h2
        id="lets-create-title"
        className="min-w-0 whitespace-nowrap font-display leading-[1.08] tracking-[-0.045em]"
        style={{ fontSize: "clamp(1.3rem, 5.2vw, 4.25rem)" }}
      >
        <span className="flex items-center gap-[0.22em] text-fg">
          <AvatarPlaceholder />
          Let&apos;s create
        </span>
        <span className="block text-[#7c7c7c]">something real.</span>
      </h2>
      <div className="size-28 shrink-0 sm:size-52 lg:size-64" aria-hidden="true">
        <MarbleSprite follow="page" background="#000000" />
      </div>
    </Reveal>
  </section>
);

export default LetsCreateSection;
