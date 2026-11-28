import { Android } from "./iphone";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import { PROJECTS } from "../../constants";
import prolance1 from "../../public/prolance1.jpeg";
import prolance2 from "../../public/prolance2.jpeg";
import prolance3 from "../../public/prolance3.jpeg";

const prolance = PROJECTS.find((p) => p.name === "Prolance");

const Card5 = () => {
  return (
    <a
      href={prolance?.url}
      target="_blank"
      rel="noreferrer"
      className="card-surface group flex h-full min-h-[22rem] flex-col sm:min-h-[24rem]"
      aria-label="Featured project: Prolance, a freelancing marketplace. Opens the live site."
    >
      <div className="relative z-10 flex items-start justify-between gap-4 p-5 sm:p-7">
        <div className="xl:ml-auto xl:text-right">
          <p className="eyebrow xl:justify-end">Featured project</p>
          <h3 className="mt-4 font-outfit text-2xl font-semibold leading-tight tracking-tight text-fg sm:text-[1.75rem]">
            Featuring <span className="font-nyght font-normal italic text-success">Prolance</span>
          </h3>
          <p className="mt-2 max-w-[18rem] text-sm leading-relaxed text-fg-3 xl:ml-auto">
            A freelancing marketplace that connects freelancers and clients.
          </p>
        </div>
        <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line text-fg-2 transition-[transform,color,border-color] duration-300 ease-standard fine:group-hover:-translate-y-0.5 fine:group-hover:translate-x-0.5 fine:group-hover:border-line-strong fine:group-hover:text-fg">
          <ArrowUpRightIcon size={16} />
        </span>
      </div>

      <div className="relative mt-auto h-[11rem] overflow-hidden sm:h-[13rem] lg:h-[14rem]" aria-hidden="true">
        <div className="absolute left-[14%] top-[26%] w-[24%] max-w-[9.5rem] -rotate-[14deg] opacity-80 transition-transform duration-500 ease-standard fine:group-hover:-translate-y-2 fine:group-hover:-rotate-[16deg]">
          <Android src={prolance2.src} screenId="prolance-2" />
        </div>
        <div className="absolute left-[38%] top-[10%] z-10 w-[24%] max-w-[11.5rem] transition-transform duration-500 ease-standard sm:left-[37%] sm:w-[26%] fine:group-hover:-translate-y-3">
          <Android src={prolance1.src} screenId="prolance-1" />
        </div>
        <div className="absolute right-[14%] top-[26%] w-[24%] max-w-[9.5rem] rotate-[14deg] opacity-80 transition-transform duration-500 ease-standard fine:group-hover:-translate-y-2 fine:group-hover:rotate-[16deg]">
          <Android src={prolance3.src} screenId="prolance-3" />
        </div>
      </div>
    </a>
  );
};

export default Card5;
