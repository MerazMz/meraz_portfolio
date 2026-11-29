import dynamic from "next/dynamic";
import { SOCIAL_ICONS, SOCIAL_LABELS, MapPinIcon } from "@/components/ui/icons";
import { useIndiaTime } from "@/hooks/useIndiaTime";
import { SOCIAL_LINKS } from "../../constants";

const ProfileCube = dynamic(() => import("@/components/three/profile-cube"), { ssr: false });

const CARD_SOCIALS = ["linkedin", "github", "leetcode"] as const;

const PortfolioCard = () => {
  const time = useIndiaTime();

  return (
    <article className="card-surface flex h-full flex-col p-5 sm:p-6">
      <header>
        <h3 className="font-outfit text-[1.75rem] font-semibold leading-tight tracking-tight text-fg">
          Meraj <span className="font-nyght font-normal italic text-fg-2">Haque</span>
        </h3>
        <p className="mt-1.5 flex items-center gap-1.5 font-outfit text-xs uppercase tracking-[0.14em] text-fg-3">
          <MapPinIcon size={13} />
          Jalandhar, IN
          <span aria-hidden="true">·</span>
          <time className="tabular-nums" suppressHydrationWarning>
            {time || "--:-- --"}
          </time>
        </p>
      </header>

      <div className="relative my-5 flex min-h-[13rem] flex-1 items-center justify-center sm:min-h-[15rem]">
        <div
          className="pointer-events-none absolute left-1/2 top-[52%] size-[min(72%,13rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/20 blur-[48px]"
          aria-hidden="true"
        />
        <ProfileCube className="relative aspect-square h-full max-h-[19rem] w-full max-w-[19rem] drop-shadow-[0_0_36px_rgba(255,255,255,0.28)] md:max-h-[22rem] md:max-w-[22rem]" />
      </div>

      <div className="flex justify-end gap-1">
        {CARD_SOCIALS.map((key) => {
          const Icon = SOCIAL_ICONS[key];
          return (
            <a
              key={key}
              href={SOCIAL_LINKS[key]}
              target="_blank"
              rel="noreferrer"
              aria-label={SOCIAL_LABELS[key]}
              className="press grid size-10 place-items-center rounded-full text-fg-3 transition-colors fine:hover:bg-white/[0.06] fine:hover:text-fg"
            >
              <Icon size={18} />
            </a>
          );
        })}
      </div>
    </article>
  );
};

export default PortfolioCard;