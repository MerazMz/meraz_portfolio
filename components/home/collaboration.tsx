// Copyright Ayush Singh 2021,2022. All Rights Reserved.
// Project: folio
// Author contact: https://www.linkedin.com/in/alphaayush/
// This file is licensed under the MIT License.
// License text available at https://opensource.org/licenses/MIT

import { Fragment } from "react";
import { Marquee } from "@/components/ui/marquee";
import { Reveal } from "@/components/ui/reveal";

const ROW_ONE = ["User Interface Design", "User Experience Design"];
const ROW_TWO = ["Full Stack Development", "API Development", "DevOps"];

/** Repeated so one copy is always wider than ultra-wide viewports. */
function Row({ items }: { items: string[] }) {
  const repeated = [...items, ...items, ...items];
  return (
    <>
      {repeated.map((item, i) => (
        <Fragment key={`${item}-${i}`}>
          <span className="whitespace-nowrap px-4 font-outfit font-semibold tracking-tight text-fg-3 sm:px-6">
            {item}
          </span>
          <span className="text-line-strong" aria-hidden="true">
            ✦
          </span>
        </Fragment>
      ))}
    </>
  );
}

const CollaborationSection = () => {
  return (
    <section aria-labelledby="collab-title" className="section-space !pb-[clamp(3.5rem,7vw,6rem)] flex flex-col gap-8 overflow-hidden sm:gap-12">
      <div className="opacity-40" style={{ fontSize: "clamp(2rem, 6vw, 5rem)" }}>
        <Marquee duration={50}>
          <Row items={ROW_ONE} />
        </Marquee>
      </div>

      <Reveal className="section-container text-center">
        <h2
          id="collab-title"
          className="font-outfit font-medium text-fg text-balance"
          style={{ fontSize: "clamp(2rem, 5vw, 4rem)", lineHeight: 1.08, letterSpacing: "-0.03em" }}
        >
          Interested in <span className="font-nyght font-normal italic text-fg-2">collaboration</span>?
        </h2>
      </Reveal>

      <div className="opacity-40" style={{ fontSize: "clamp(2rem, 6vw, 5rem)" }}>
        <Marquee duration={50} reverse>
          <Row items={ROW_TWO} />
        </Marquee>
      </div>
    </section>
  );
};

export default CollaborationSection;
