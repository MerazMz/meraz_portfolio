// Copyright Ayush Singh 2021,2022. All Rights Reserved.
// Project: folio
// Author contact: https://www.linkedin.com/in/alphaayush/
// This file is licensed under the MIT License.
// License text available at https://opensource.org/licenses/MIT

import { MENULINKS, PROJECTS } from "../../constants";
import ProjectTile from "../common/project-tile";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const ProjectsSection = () => {
  const { ref: projectsSectionRef } = MENULINKS[1];

  return (
    <section id={projectsSectionRef} aria-labelledby="works-title" className="section-container section-space">
      <SectionHeading
        id="works-title"
        eyebrow="Selected work"
        title={
          <>
            Building the web, one project at a time, from college to{" "}
            <span className="serif-accent">production.</span>
          </>
        }
        className="mb-10 sm:mb-16"
      />

      <ol className="flex flex-col gap-4 sm:gap-6">
        {PROJECTS.map((project, i) => (
          <li
            key={project.name}
            className="lg:tall:sticky"
            style={{ top: `calc(var(--header-height) + 1.5rem + ${i * 1.25}rem)` }}
          >
            <Reveal>
              <ProjectTile project={project} index={i} total={PROJECTS.length} className="shadow-[0_-24px_48px_-12px_rgba(0,0,0,0.9)]" />
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default ProjectsSection;
