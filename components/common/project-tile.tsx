import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { ArrowUpRightIcon, GithubIcon } from "@/components/ui/icons";
import { cn } from "@/utils";
import { IProject } from "../../constants";

const TECH_LABELS: Record<string, string> = {
  react: "React",
  nodejs: "Node.js",
  express: "Express",
  tailwind: "Tailwind",
  mongodb: "MongoDB",
  html: "HTML",
  php: "PHP",
  javascript: "JavaScript",
  typescript: "TypeScript",
  next: "Next.js",
};

type ProjectTileProps = {
  project: IProject;
  index: number;
  total: number;
  className?: string;
};

const ProjectTile = ({ project, index, total, className }: ProjectTileProps) => {
  const { name, tech, image, description, url, githubUrl, gradient } = project;
  const hasSource = githubUrl && githubUrl !== url && githubUrl.includes("github.com");

  return (
    <article
      className={cn(
        "group/card card-surface grid grid-cols-1 gap-0 bg-surface md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]",
        className
      )}
      aria-labelledby={`project-${index}`}
    >
      <div className="order-2 flex flex-col gap-6 p-5 sm:p-7 md:order-1 lg:p-9">
        <div className="flex items-center justify-between font-outfit text-xs tabular-nums text-fg-3">
          <span className="inline-flex items-center gap-2 uppercase tracking-[0.2em]">
            <span className="size-1.5 rounded-full" style={{ backgroundColor: gradient[1] }} aria-hidden="true" />
            Project
          </span>
          <span>
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </div>

        <div className="flex-1">
          <h3
            id={`project-${index}`}
            className="font-outfit font-semibold leading-[1.05] tracking-tight text-fg text-balance"
            style={{ fontSize: "clamp(1.625rem, 3vw, 2.5rem)" }}
          >
            {name}
          </h3>
          <p className="mt-3 max-w-md text-[15px] leading-relaxed text-fg-2 text-pretty">{description}</p>
        </div>

        <ul className="flex flex-wrap gap-1.5" aria-label="Built with">
          {tech.map((t) => {
            const key = t.toLowerCase();
            return (
              <li
                key={t}
                className="inline-flex h-8 items-center gap-1.5 rounded-full border border-line bg-white/[0.02] pl-1.5 pr-3 font-outfit text-xs text-fg-2"
              >
                <span className="grid size-5 place-items-center">
                  <Image src={`/projects/tech/${key}.svg`} alt="" width={16} height={16} className="object-contain" />
                </span>
                {TECH_LABELS[key] ?? t}
              </li>
            );
          })}
        </ul>

        <div className="flex flex-wrap gap-2">
          <ButtonLink href={url} target="_blank" rel="noreferrer" aria-label={`Visit ${name} live site`}>
            Visit site
            <ArrowUpRightIcon size={15} className="transition-transform duration-200 fine:group-hover/button:-translate-y-0.5 fine:group-hover/button:translate-x-0.5" />
          </ButtonLink>
          {hasSource ? (
            <ButtonLink href={githubUrl} target="_blank" rel="noreferrer" variant="secondary" aria-label={`${name} source code on GitHub`}>
              <GithubIcon size={16} />
              Source
            </ButtonLink>
          ) : null}
        </div>
      </div>

      <a
        href={url}
        target="_blank"
        rel="noreferrer"
        tabIndex={-1}
        aria-hidden="true"
        className="relative order-1 block p-2 sm:p-3 md:order-2 md:pl-0"
      >
        <div className="relative h-full min-h-[14rem] overflow-hidden rounded-[18px] border border-line-subtle bg-raised xs:min-h-[17rem] sm:min-h-[20rem] md:min-h-[24rem]">
          <div className="absolute inset-x-0 top-0 z-10 flex h-8 items-center gap-1.5 border-b border-line-subtle bg-black/70 px-3 backdrop-blur">
            <span className="size-2 rounded-full bg-line-strong" />
            <span className="size-2 rounded-full bg-line-strong" />
            <span className="size-2 rounded-full bg-line-strong" />
            <span className="ml-3 truncate font-outfit text-[11px] text-fg-3">{url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
          </div>
          <Image
            src={image}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1440px) 55vw, 800px"
            className="object-cover object-top pt-8 transition-[object-position,transform] duration-[3500ms] ease-in-out fine:group-hover/card:object-bottom motion-reduce:transition-none"
          />
        </div>
      </a>
    </article>
  );
};

export default ProjectTile;
