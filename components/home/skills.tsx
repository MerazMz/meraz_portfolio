import Image from "next/image";
import { useRef } from "react";
import { Reveal } from "@/components/ui/reveal";
import SkillTraitRibbons from "@/components/home/skill-trait-ribbons";
import SkillsBloom from "@/components/three/skills-bloom";
import { MENULINKS, SKILLS } from "../../constants";

const SKILL_LABELS: Record<string, string> = {
  javascript: "JavaScript",
  typescript: "TypeScript",
  react: "React",
  next: "Next.js",
  html: "HTML",
  css: "CSS",
  tailwind: "Tailwind CSS",
  nodejs: "Node.js",
  python: "Python",
  mongodb: "MongoDB",
  mysql: "MySQL",
  php: "PHP",
  docker: "Docker",
  kubernetes: "Kubernetes",
  terraform: "Terraform",
  aws: "AWS",
  jenkins: "Jenkins",
  linux: "Linux",
  git: "Git",
  github: "GitHub",
};

const ALL_SKILLS = [...SKILLS.frontend, ...SKILLS.backend, ...SKILLS.devops];

/** Row lengths that stack the chips into a diamond; any leftovers become a final row. */
const DIAMOND_ROWS = [2, 5, 6, 5, 2];

function toRows(items: string[]) {
  const rows: string[][] = [];
  let i = 0;
  for (const len of DIAMOND_ROWS) {
    if (i >= items.length) break;
    rows.push(items.slice(i, i + len));
    i += len;
  }
  if (i < items.length) rows.push(items.slice(i));
  return rows;
}

function SkillChip({ skill }: { skill: string }) {
  return (
    <span className="inline-flex h-8 items-center gap-2 rounded-md border border-white/[0.09] bg-gradient-to-b from-[#161616] to-[#0b0b0b] px-2.5 font-mono text-[13px] text-fg-2 shadow-[0_1px_0_rgba(255,255,255,0.06)_inset,0_6px_16px_-6px_rgba(0,0,0,0.9),0_2px_4px_rgba(0,0,0,0.6)] transition-[color,border-color,transform,box-shadow] duration-200 fine:hover:-translate-y-0.5 fine:hover:border-white/20 fine:hover:text-fg fine:hover:shadow-[0_1px_0_rgba(255,255,255,0.08)_inset,0_10px_24px_-8px_rgba(0,0,0,0.95),0_0_0_1px_rgba(255,255,255,0.04)] sm:h-9 sm:text-sm">
      <Image src={`/skills/${skill}.svg`} alt="" width={16} height={16} className="size-4 object-contain" unoptimized />
      {SKILL_LABELS[skill] ?? skill}
    </span>
  );
}

const SkillsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const rows = toRows(ALL_SKILLS);

  return (
    <section
      ref={sectionRef}
      id={MENULINKS[2].ref}
      aria-labelledby="skills-title"
      className="section-space relative overflow-hidden !pb-0"
    >
      <SkillsBloom scrollRef={sectionRef} />

      <div className="section-container relative z-10 -mt-[min(13rem,39vw)] text-center sm:-mt-[14rem]">
        <div
          className="pointer-events-none absolute left-1/2 top-[-2rem] -z-10 h-[16rem] w-[min(44rem,100%)] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.85)_0%,rgba(0,0,0,0.6)_40%,transparent_72%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute left-1/2 top-[3.5rem] -z-10 h-24 w-[min(30rem,80%)] -translate-x-1/2 rounded-full bg-white/[0.07] blur-3xl"
          aria-hidden="true"
        />

        <Reveal>
          <p className="eyebrow justify-center text-fg-2 [text-shadow:0_2px_10px_rgba(0,0,0,0.9)]">My skillset</p>
          <h2
            id="skills-title"
            className="heading-xl mx-auto mt-4 [text-shadow:0_0_28px_rgba(255,255,255,0.28),0_4px_24px_rgba(0,0,0,0.9)]"
          >
            The Magic{" "}
            <span className="bg-gradient-to-r from-fuchsia-500 via-pink-500 to-orange-400 bg-clip-text pr-[0.08em] font-nyght font-normal italic text-transparent [filter:drop-shadow(0_0_18px_rgba(236,72,153,0.35))] [text-shadow:none]">
              Behind
            </span>
          </h2>
        </Reveal>

        <Reveal
          as="div"
          className="mx-auto mt-8 flex max-w-4xl flex-col items-center gap-2.5 sm:mt-10 sm:gap-3"
          delay={0.08}
        >
          {rows.map((row, r) => (
            <ul key={r} className="flex flex-wrap justify-center gap-2 sm:gap-3" aria-label={r === 0 ? "Technologies" : undefined}>
              {row.map((skill) => (
                <li key={skill}>
                  <SkillChip skill={skill} />
                </li>
              ))}
            </ul>
          ))}
        </Reveal>
      </div>

      <SkillTraitRibbons />
    </section>
  );
};

export default SkillsSection;
