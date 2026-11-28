import { ButtonLink } from "@/components/ui/button";
import { CopyEmail } from "@/components/ui/copy-email";
import { ArrowUpIcon, ArrowUpRightIcon, SOCIAL_ICONS, SOCIAL_LABELS } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { useIndiaTime } from "@/hooks/useIndiaTime";
import { EMAIL, MENULINKS, RESUME_URL, SOCIAL_LINKS } from "../../constants";

const Footer = () => {
  const time = useIndiaTime();

  return (
    <footer id={MENULINKS[4].ref} className="relative w-full border-t border-line bg-bg">
      <div className="section-container section-space flex flex-col items-center text-center">
        <Reveal className="flex flex-col items-center">
          <p className="eyebrow">
            <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
            Available for work
          </p>
          <h2
            className="mt-6 font-outfit font-semibold text-fg text-balance"
            style={{ fontSize: "clamp(2.25rem, 7vw, 5.5rem)", lineHeight: 1, letterSpacing: "-0.04em" }}
          >
            Got a project in mind?
            <span className="mt-1 block font-nyght font-normal italic tracking-[-0.02em] text-fg-2">
              Let&apos;s make it happen.
            </span>
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="mt-10 flex w-full flex-col items-stretch justify-center gap-2.5 xs:w-auto xs:flex-row xs:items-center">
          <ButtonLink href={`mailto:${EMAIL}`} size="lg">
            Let&apos;s talk
            <ArrowUpRightIcon size={16} className="transition-transform duration-200 fine:group-hover/button:-translate-y-0.5 fine:group-hover/button:translate-x-0.5" />
          </ButtonLink>
          <CopyEmail email={EMAIL} size="lg" />
        </Reveal>

        <ul className="mt-8 flex flex-wrap items-center justify-center gap-2" aria-label="Social profiles">
          {Object.entries(SOCIAL_LINKS).map(([key, url]) => {
            const Icon = SOCIAL_ICONS[key];
            return (
              <li key={key}>
                <a
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={SOCIAL_LABELS[key]}
                  className="press grid size-11 place-items-center rounded-full border border-line text-fg-3 transition-colors duration-200 fine:hover:border-line-strong fine:hover:text-fg"
                >
                  {Icon ? <Icon size={18} /> : null}
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="border-t border-line-subtle">
        <div className="section-container flex flex-col items-center gap-5 py-6 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <p className="font-outfit text-lg font-semibold leading-tight text-fg">
              Meraj <span className="font-nyght font-normal italic text-fg-2">Haque</span>
            </p>
            <p className="mt-1 font-outfit text-xs text-fg-3">
              © {new Date().getFullYear()} · Designed &amp; developed with <span aria-label="love">❤️</span> ·{" "}
              <span className="tabular-nums" suppressHydrationWarning>
                {time ? `${time} IST` : "IST"}
              </span>
            </p>
          </div>

          <div className="flex items-center gap-2">
            <ButtonLink href={RESUME_URL} target="_blank" rel="noreferrer" variant="secondary" size="sm">
              Resume
            </ButtonLink>
            <ButtonLink href="#home" variant="ghost" size="sm" aria-label="Back to top">
              Top
              <ArrowUpIcon size={14} />
            </ButtonLink>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
