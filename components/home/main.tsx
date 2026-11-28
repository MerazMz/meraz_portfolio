import PortfolioCard from "@/components/common/card";
import Card2 from "@/components/common/card2";
import Card3 from "@/components/common/card3";
import Card4 from "@/components/common/card4";
import Card5 from "@/components/common/card5";
import ClockCard, { ClockDial } from "@/components/common/clock-card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { METADATA } from "../../constants";

// From xl up every cell is placed explicitly so the clock dial can share row 2 with the globe and project cards.
const cells = [
  {
    id: "profile",
    Component: PortfolioCard,
    className: "md:row-span-2 lg:col-span-4 xl:col-span-3 xl:col-start-1 xl:row-span-1 xl:row-start-1",
  },
  { id: "philosophy", Component: Card2, className: "lg:col-span-8 xl:col-span-6 xl:col-start-4 xl:row-start-1" },
  { id: "contact", Component: Card3, className: "lg:col-span-4 xl:col-span-3 xl:col-start-10 xl:row-start-1" },
  { id: "clock", Component: ClockCard, className: "lg:col-span-4 xl:hidden" },
  { id: "globe", Component: Card4, className: "lg:col-span-6 xl:col-start-1 xl:row-start-2" },
  { id: "prolance", Component: Card5, className: "md:col-span-2 lg:col-span-6 xl:col-start-7 xl:row-start-2" },
];

export default function GridLayout() {
  return (
    <section aria-labelledby="overview-title" className="section-container section-space !pb-0 !pt-8">
      <SectionHeading
        id="overview-title"
        eyebrow="Overview"
        title={
          <>
            Bridging design and <span className="serif-accent">development.</span>
          </>
        }
        description={METADATA.description}
        className="mb-10 sm:mb-14"
      />

      <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-12">
        {cells.map(({ id, Component, className }, i) => (
          <Reveal key={id} className={`min-w-0 ${className}`} delay={(i % 3) * 0.06}>
            <Component />
          </Reveal>
        ))}

        <div className="pointer-events-none relative z-20 hidden xl:col-span-12 xl:col-start-1 xl:row-start-2 xl:block">
          <div className="absolute left-1/2 top-[-0.5rem] -translate-x-1/2 -translate-y-1/2">
            <Reveal y={0} delay={0.12}>
              <ClockDial />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
