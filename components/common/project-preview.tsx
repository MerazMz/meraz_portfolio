import Image from "next/image";
import { IPhone } from "@/components/common/iphone";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import { cn } from "@/utils";
import type { IProject } from "../../constants";

type ProjectPreviewProps = {
  project: IProject;
  className?: string;
};

const LIFT = "transition-transform duration-700 ease-standard will-change-transform fine:group-hover/card:-translate-y-2.5";

function displayUrl(url: string) {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

function BrowserWindow({ src, url }: { src: string; url: string }) {
  return (
    <div className="overflow-hidden rounded-t-[12px] border border-b-0 border-white/10 bg-[#0c0c0c] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)]">
      <div className="flex h-8 items-center gap-1.5 border-b border-white/[0.06] bg-[#111] px-3">
        <span className="size-2 rounded-full bg-[#ff5f57]/80" />
        <span className="size-2 rounded-full bg-[#febc2e]/80" />
        <span className="size-2 rounded-full bg-[#28c840]/80" />
        <span className="mx-auto flex h-5 max-w-[60%] items-center truncate rounded-md bg-white/[0.05] px-3 font-outfit text-[10px] text-fg-3">
          {displayUrl(url)}
        </span>
        <span className="w-[42px]" />
      </div>
      <div className="relative aspect-[16/10]">
        <Image
          src={src}
          alt=""
          fill
          sizes="(max-width: 768px) 92vw, (max-width: 1440px) 50vw, 720px"
          className="object-cover object-top"
          draggable={false}
        />
      </div>
    </div>
  );
}

export function ProjectPreview({ project, className }: ProjectPreviewProps) {
  const { image, url, gradient, device = "phone" } = project;

  return (
    <div
      className={cn(
        "relative isolate h-full min-h-[18rem] overflow-hidden rounded-[18px] border border-line-subtle bg-[#070707] xs:min-h-[20rem] sm:min-h-[22rem] md:min-h-[26rem]",
        className
      )}
    >
      <div
        className="absolute inset-0 -z-10 opacity-80 transition-opacity duration-700 fine:group-hover/card:opacity-100"
        style={{
          background: `radial-gradient(60% 55% at 50% 75%, ${gradient[1]}8c 0%, ${gradient[0]}40 45%, transparent 80%), radial-gradient(120% 80% at 50% 120%, ${gradient[0]}59 0%, transparent 70%)`,
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 opacity-[0.35] [background-image:radial-gradient(rgba(255,255,255,0.09)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:radial-gradient(75%_70%_at_50%_40%,black,transparent)]"
        aria-hidden="true"
      />
      <div className="absolute inset-x-8 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" aria-hidden="true" />

      {device === "desktop" ? (
        <div className={cn("absolute inset-x-5 top-12 sm:inset-x-8 sm:top-14 lg:inset-x-10", LIFT)}>
          <BrowserWindow src={image} url={url} />
        </div>
      ) : (
        <>
          <span className="absolute left-4 top-4 z-10 inline-flex max-w-[calc(100%-2rem)] items-center gap-1.5 truncate rounded-full border border-white/10 bg-black/50 px-3 py-1 font-outfit text-[11px] text-fg-2 backdrop-blur sm:left-5 sm:top-5">
            {displayUrl(url)}
            <ArrowUpRightIcon
              size={12}
              className="shrink-0 transition-transform duration-200 fine:group-hover/card:-translate-y-px fine:group-hover/card:translate-x-px"
            />
          </span>
          <div className={cn("absolute left-1/2 top-[3.75rem] w-[52%] max-w-[17rem] -translate-x-1/2 sm:top-16 sm:w-[42%] md:w-[50%]", LIFT)}>
            <IPhone src={image} fit="width" statusBar sizes="(max-width: 768px) 55vw, 18rem" />
          </div>
        </>
      )}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/40 to-transparent" aria-hidden="true" />
    </div>
  );
}
