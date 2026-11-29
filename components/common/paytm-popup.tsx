import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { X } from "lucide-react";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { getLenis } from "@/hooks/useSmoothScroll";
import { prefersMotion } from "@/lib/motion";
import { CURRENT_ROLE, MENULINKS } from "../../constants";

const SEEN_KEY = "paytm-popup-seen";
const PAYTM_COLORS = ["#00BAF2", "#012A72", "#ffffff", "#54C1F0"];

async function celebrate() {
  if (!prefersMotion()) return;
  const { default: confetti } = await import("canvas-confetti");
  const shared = { zIndex: 90, colors: PAYTM_COLORS, disableForReducedMotion: true, ticks: 260 };

  confetti({ ...shared, particleCount: 120, spread: 100, startVelocity: 48, origin: { x: 0.5, y: 0.35 } });

  const end = Date.now() + 1400;
  const sideCannons = () => {
    confetti({ ...shared, particleCount: 4, angle: 60, spread: 55, startVelocity: 62, origin: { x: 0, y: 0.75 } });
    confetti({ ...shared, particleCount: 4, angle: 120, spread: 55, startVelocity: 62, origin: { x: 1, y: 0.75 } });
    if (Date.now() < end) requestAnimationFrame(sideCannons);
  };
  sideCannons();
}

/** Once-per-session announcement of the Paytm role, with confetti. */
export function PaytmPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SEEN_KEY)) return;
    } catch {
      /* storage blocked: still show it, just not remembered */
    }
    const id = window.setTimeout(() => setOpen(true), 2200);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    const lenis = getLenis();
    if (open) {
      lenis?.stop();
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {}
      const id = window.setTimeout(celebrate, 220);
      return () => window.clearTimeout(id);
    }
    lenis?.start();
  }, [open]);

  const seeTimeline = useCallback(() => {
    setOpen(false);
    window.setTimeout(() => {
      const el = document.getElementById(MENULINKS[3].ref);
      if (!el) return;
      const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(el, { offset: -offset });
      else el.scrollIntoView({ behavior: "smooth" });
    }, 180);
  }, []);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-h-[calc(100svh-1.5rem)] max-w-[23rem] overflow-y-auto rounded-[26px] border border-white/[0.07] bg-[#0b0b0c]/90 p-1.5 shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)] backdrop-blur-2xl sm:max-w-[48rem]">
        <div className="grid overflow-hidden rounded-[20px] border border-white/[0.06] bg-[#050505] sm:grid-cols-2">
          <div className="relative">
            <Image
              src="/paytm/gentleman-paytm.jpg"
              alt="A frog in a suit announcing: Gentlemen, it is with great pleasure to inform you — I am joining Paytm"
              width={946}
              height={942}
              sizes="(max-width: 640px) 92vw, 384px"
              className="block aspect-square h-auto w-full object-cover sm:h-full"
            />
          </div>

          <div className="relative flex flex-col justify-center p-5 sm:p-7 sm:pl-8">
            <DialogClose
              className="press absolute right-4 top-4 grid size-8 place-items-center rounded-[10px] border border-white/[0.08] bg-white/[0.04] text-fg-2 transition-colors fine:hover:text-fg"
              aria-label="Close"
            >
              <X className="size-4" />
            </DialogClose>
            <p className="font-outfit text-[11px] font-medium uppercase tracking-[0.16em] text-fg-3">Placement update</p>
            <DialogTitle className="mt-3 text-[1.75rem] leading-[1.1] tracking-tight sm:text-[2rem]">
              <span className="block text-[#00BAF2]">Paytm Kro!!</span>
              <span className="mt-1 block">
                Me: <span className="font-nyght font-normal italic text-fg-2">Krliyee.</span>
              </span>
            </DialogTitle>
            <DialogDescription className="mt-4 text-[15px] leading-relaxed text-fg-2 text-pretty">
              I&apos;m joining Paytm as a {CURRENT_ROLE.title} in {CURRENT_ROLE.city}, working on the infrastructure and
              tooling that keeps releases steady. Grateful for the chance, and excited to grow from here.
            </DialogDescription>

            <div className="mt-6 grid grid-cols-2 gap-2">
              <DialogClose className="press inline-flex h-10 items-center justify-center rounded-full border border-line bg-white/[0.04] font-outfit text-sm font-medium text-fg-2 transition-colors fine:hover:text-fg">
                Congrats, Meraj
              </DialogClose>
              <button
                type="button"
                onClick={seeTimeline}
                className="press inline-flex h-10 items-center justify-center rounded-full bg-fg font-outfit text-sm font-medium text-black"
              >
                See the journey
              </button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
