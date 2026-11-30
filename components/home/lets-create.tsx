import Image from "next/image";
import MarbleSprite from "@/components/ui/cobalt-sprite";
import { Reveal } from "@/components/ui/reveal";

function Avatar() {
  return (
    <span className="relative inline-block size-[0.9em] shrink-0 translate-y-[0.06em] overflow-hidden rounded-full border border-white/15 align-baseline">
      <Image src="/meraj-avatar.jpg" alt="Meraj Haque" fill sizes="80px" className="object-cover" />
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
          <Avatar />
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
