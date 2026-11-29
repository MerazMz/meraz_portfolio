import AnalogClock from "@/components/home/clock";
import { useIndiaTime } from "@/hooks/useIndiaTime";

const ClockCard = () => {
  const time = useIndiaTime();

  return (
    <article className="card-surface flex h-full flex-col p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <p className="eyebrow whitespace-nowrap">Local time</p>
        <p className="whitespace-nowrap font-outfit text-sm tabular-nums text-fg-2" suppressHydrationWarning>
          {time || "--:--"} <span className="text-fg-3">IST</span>
        </p>
      </div>
      <div className="flex flex-1 items-center justify-center py-4">
        <AnalogClock smooth className="aspect-square w-full max-w-[15rem] lg:max-w-[13.5rem] xl:max-w-[15rem]" />
      </div>
      <p className="text-center font-outfit text-xs uppercase tracking-[0.14em] text-fg-3">Jalandhar · UTC+5:30</p>
    </article>
  );
};

/** Clock that sits on the junction between grid cards; the page-coloured moat reads as a cutout. */
export const ClockDial = () => (
  <div className="rounded-full bg-bg p-2.5">
    <div className="rounded-full border border-line bg-[radial-gradient(circle_at_50%_30%,var(--surface-raised),var(--background)_70%)] p-3 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.06)]">
      <AnalogClock id="overview-dial" smooth className="block aspect-square w-[18.25rem] 2xl:w-[20.5rem]" />
    </div>
  </div>
);

export default ClockCard;
