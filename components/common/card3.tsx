import { ButtonLink } from "@/components/ui/button";
import { CopyEmail } from "@/components/ui/copy-email";
import { ArrowUpRightIcon, MailIcon } from "@/components/ui/icons";
import { useVisitorCount } from "@/hooks/useVisitorCount";
import { CARD_EMAIL, CURRENT_ROLE, RESUME_URL } from "../../constants";

const Card3 = () => {
  const visitorCount = useVisitorCount();

  return (
    <article className="card-surface flex h-full flex-col gap-6 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex h-8 items-center gap-2 rounded-full border border-line px-3 font-outfit text-xs text-fg-2">
          <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
          {CURRENT_ROLE.status}
        </span>
        {visitorCount !== null ? (
          <span
            className="inline-flex h-8 items-center justify-center rounded-full border border-line px-2.5 font-outfit text-xs tabular-nums text-fg-2"
            title="Unique visitors"
          >
            <span className="sr-only">Unique visitors: </span>
            {visitorCount.toLocaleString()}
            <span className="ml-1.5 text-fg-3" aria-hidden="true">
              visits
            </span>
          </span>
        ) : null}
      </div>

      <div className="flex-1">
        <h3 className="font-outfit text-2xl font-semibold uppercase leading-tight tracking-tight text-fg">
          Let&apos;s build something
        </h3>
        <p className="font-nyght text-xl italic text-fg-2">that actually works.</p>

        <div className="my-5 h-px w-full bg-line" />

        <a
          href={`mailto:${CARD_EMAIL}`}
          className="group flex items-center gap-3 rounded-control text-fg transition-colors"
        >
          <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-line text-fg-2 transition-colors fine:group-hover:border-line-strong fine:group-hover:text-fg">
            <MailIcon size={16} />
          </span>
          <span className="min-w-0 break-all font-nyght text-lg italic">{CARD_EMAIL}</span>
        </a>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <CopyEmail email={CARD_EMAIL} confetti size="md" label="Copy" className="w-full" />
        <ButtonLink href={RESUME_URL} target="_blank" rel="noreferrer" size="md" className="w-full">
          Resume
          <ArrowUpRightIcon size={15} className="transition-transform duration-200 fine:group-hover/button:-translate-y-0.5 fine:group-hover/button:translate-x-0.5" />
        </ButtonLink>
      </div>
    </article>
  );
};

export default Card3;
