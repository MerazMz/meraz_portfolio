import { Marquee } from "@/components/ui/marquee";

const TRAITS = [
  "SEO-READY",
  "IMMERSIVE",
  "PROTECTED",
  "DEPENDABLE",
  "CAPTIVATING",
  "USER-FRIENDLY",
  "ADAPTIVE",
  "PERFORMANT",
  "ACCESSIBLE",
] as const;

const Star = () => (
  <span className="mx-3 inline-block text-white/90" aria-hidden="true">
    ✦
  </span>
);

function Ribbon({ reverse, rotate }: { reverse?: boolean; rotate: string }) {
  return (
    <div className={`relative w-full ${rotate} py-1`}>
      <div className="border-y border-[#7f0f1c] bg-[#b91c1c] py-3 shadow-[0_8px_32px_-8px_rgba(185,28,28,0.55)]">
        <Marquee duration={reverse ? 38 : 42} reverse={reverse} label="Skill traits">
          {TRAITS.map((trait) => (
            <span key={trait} className="inline-flex items-center font-outfit text-sm font-semibold uppercase tracking-[0.18em] text-white sm:text-[15px]">
              {trait}
              <Star />
            </span>
          ))}
        </Marquee>
      </div>
    </div>
  );
}

export default function SkillTraitRibbons() {
  return (
    <div className="relative left-1/2 mb-10 mt-24 w-screen max-w-[100vw] -translate-x-[50vw] sm:mb-16 sm:mt-36 lg:mt-44" aria-hidden="true">
      <Ribbon rotate="-rotate-[2.5deg]" />
      <div className="-mt-2">
        <Ribbon reverse rotate="rotate-[2deg]" />
      </div>
    </div>
  );
}