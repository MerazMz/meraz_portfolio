import { ArrowUpRightIcon, SOCIAL_ICONS, SOCIAL_LABELS } from "@/components/ui/icons";
import { Signature } from "@/components/ui/signature";
import { useIndiaTime } from "@/hooks/useIndiaTime";
import { MENULINKS, PROJECTS, RESUME_URL, SOCIAL_LINKS } from "../../constants";

type FooterLink = { label: string; href: string; external?: boolean };

const COLUMNS: { title: string; links: FooterLink[] }[] = [
  {
    title: "General",
    links: [
      ...MENULINKS.map((l) => ({ label: l.name, href: `/#${l.ref}` })),
      { label: "Guestbook", href: "/guestbook" },
    ],
  },
  {
    title: "Projects",
    links: PROJECTS.slice(0, 5).map((p) => ({ label: p.name.split(" — ")[0], href: p.url, external: true })),
  },
  {
    title: "Connect",
    links: [
      { label: "Resume", href: RESUME_URL, external: true },
      { label: "GitHub", href: SOCIAL_LINKS.github, external: true },
      { label: "LinkedIn", href: SOCIAL_LINKS.linkedin, external: true },
      { label: "LeetCode", href: SOCIAL_LINKS.leetcode, external: true },
    ],
  },
];

function FooterLinkItem({ link, featured }: { link: FooterLink; featured?: boolean }) {
  return (
    <a
      href={link.href}
      {...(link.external ? { target: "_blank", rel: "noreferrer" } : {})}
      className="group/link inline-flex items-center gap-1.5 font-outfit text-[15px] font-medium text-fg-2 transition-colors duration-200 fine:hover:text-fg"
    >
      <span className={featured ? "underline decoration-line-strong underline-offset-4" : undefined}>{link.label}</span>
      {featured ? (
        <ArrowUpRightIcon size={13} className="text-fg-3 transition-transform duration-200 fine:group-hover/link:-translate-y-0.5 fine:group-hover/link:translate-x-0.5" />
      ) : null}
    </a>
  );
}

const Footer = () => {
  const time = useIndiaTime();

  return (
    <footer id={MENULINKS[4].ref} className="relative w-full bg-bg">
      <div className="section-container pb-8">
        <div className="overflow-hidden rounded-surface border border-line-subtle bg-surface p-6 sm:p-8 lg:p-10">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_repeat(3,minmax(0,1fr))] lg:gap-8">
          <div className="max-w-md">
            <Signature
              text="Meraj Haque"
              color="#f5f5f5"
              fontSize={44}
              lineWeight={0.85}
              duration={1.1}
              inView
              className="h-auto max-w-full"
            />
            <span className="sr-only">Meraj Haque</span>
            <p className="mt-2 text-sm leading-relaxed text-fg-3 text-pretty">
              Building digital experiences that matter, one line of code at a time. Crafting interfaces that feel alive
              and turning ideas into products people enjoy using.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="font-outfit text-sm text-fg-3">{col.title}</p>
              <ul className="mt-5 flex flex-col gap-3">
                {col.links.map((link, i) => (
                  <li key={link.label}>
                    <FooterLinkItem link={link} featured={col.title === "Projects" && i === 0} />
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-4 border-t border-line-subtle pt-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col items-center gap-1.5 text-center sm:items-start sm:text-left">
            <p className="font-outfit text-xs uppercase tracking-[0.12em] text-fg-3">
              © {new Date().getFullYear()} Meraj Haque. All rights reserved.
              <span className="ml-2 normal-case tracking-normal tabular-nums" suppressHydrationWarning>
                {time ? `· ${time} IST` : ""}
              </span>
            </p>
            <p className="font-outfit text-[10px] leading-snug text-fg-3/80 sm:text-[11px]">
              Thanks to{" "}
              <a
                href="https://www.linkedin.com/in/alphaayush/"
                target="_blank"
                rel="noreferrer"
                className="transition-colors duration-200 fine:hover:text-fg-2"
              >
                Ayush Singh
              </a>{" "}
              &amp;{" "}
              <a
                href="https://parthh.in"
                target="_blank"
                rel="noreferrer"
                className="transition-colors duration-200 fine:hover:text-fg-2"
              >
                Parthh
              </a>{" "}
              for the portfolio design idea.
            </p>
          </div>
          <ul className="flex items-center gap-1" aria-label="Social profiles">
            {Object.entries(SOCIAL_LINKS).map(([key, url]) => {
              const Icon = SOCIAL_ICONS[key];
              return (
                <li key={key}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={SOCIAL_LABELS[key]}
                    className="press grid size-9 place-items-center rounded-full text-fg-3 transition-colors duration-200 fine:hover:text-fg"
                  >
                    {Icon ? <Icon size={18} /> : null}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
