import type { ReactNode } from "react";
import { cn } from "@/utils";
import { Reveal } from "./reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
  id?: string;
};

export function SectionHeading({ eyebrow, title, description, align = "left", className, id }: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <Reveal className={cn("flex flex-col gap-4", centered && "items-center text-center", className)}>
      <p className="eyebrow">
        <span className="h-px w-6 bg-line-strong" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 id={id} className="heading-lg text-balance max-w-3xl">
        {title}
      </h2>
      {description ? <p className={cn("lead max-w-xl text-pretty", centered && "mx-auto")}>{description}</p> : null}
    </Reveal>
  );
}
