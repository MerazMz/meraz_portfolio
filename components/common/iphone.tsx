import Image, { type StaticImageData } from "next/image";
import { cn } from "@/utils";

type IPhoneProps = {
  src: StaticImageData | string;
  alt?: string;
  className?: string;
  sizes?: string;
  /** "width" pins the screenshot to the screen's width and top, cropping only the bottom. */
  fit?: "cover" | "width";
};

const TITANIUM = "bg-[linear-gradient(135deg,#8a8a8f_0%,#3a3a3d_22%,#6b6b70_48%,#2c2c2f_74%,#7d7d82_100%)]";

/** iPhone 15 Pro–proportioned mock: titanium frame, side buttons, bezel, Dynamic Island, glass sheen. */
export function IPhone({ src, alt = "", className, sizes = "(max-width: 768px) 30vw, 12rem", fit = "cover" }: IPhoneProps) {
  return (
    <div className={cn("relative aspect-[716/1466] w-full", className)}>
      <span className={cn("absolute -left-[1.6%] top-[17%] h-[4.5%] w-[1.8%] rounded-l-sm", TITANIUM)} aria-hidden="true" />
      <span className={cn("absolute -left-[1.6%] top-[25%] h-[8.5%] w-[1.8%] rounded-l-sm", TITANIUM)} aria-hidden="true" />
      <span className={cn("absolute -left-[1.6%] top-[35.5%] h-[8.5%] w-[1.8%] rounded-l-sm", TITANIUM)} aria-hidden="true" />
      <span className={cn("absolute -right-[1.6%] top-[28%] h-[13%] w-[1.8%] rounded-r-sm", TITANIUM)} aria-hidden="true" />

      <div
        className={cn(
          "absolute inset-0 rounded-[17%/8.3%] p-[1.7%] shadow-[0_40px_70px_-25px_rgba(0,0,0,0.95),0_0_0_1px_rgba(255,255,255,0.06)]",
          TITANIUM
        )}
      >
        <div className="size-full rounded-[15.6%/7.6%] bg-black p-[3.4%] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05)]">
          <div className="relative size-full overflow-hidden rounded-[12.6%/6.1%] bg-[#0b0b0b]">
            {fit === "width" ? (
              <Image
                src={src}
                alt={alt}
                width={720}
                height={1600}
                sizes={sizes}
                className="absolute inset-x-0 top-0 h-auto w-full"
                draggable={false}
              />
            ) : (
              <Image src={src} alt={alt} fill sizes={sizes} className="object-cover object-top" draggable={false} />
            )}
            <span
              className="absolute left-1/2 top-[1.8%] h-[3.7%] w-[31%] -translate-x-1/2 rounded-full bg-black shadow-[0_0_0_1px_rgba(255,255,255,0.04)]"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(125deg,rgba(255,255,255,0.14)_0%,rgba(255,255,255,0.03)_28%,transparent_45%)]"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
