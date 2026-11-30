import { useRouter } from "next/router";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowUp,
  BriefcaseBusiness,
  Check,
  Command as CommandIcon,
  Copy,
  CornerDownLeft,
  FileText,
  History,
  House,
  Layers,
  Mail,
  PenLine,
  ScanSearch,
  Search,
  X,
} from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { DialogClose } from "@/components/ui/dialog";
import { SOCIAL_ICONS, SOCIAL_LABELS } from "@/components/ui/icons";
import { getLenis } from "@/hooks/useSmoothScroll";
import { cn } from "@/utils";
import { EMAIL, RESUME_URL, SOCIAL_LINKS } from "../../constants";

type Platform = "mac" | "other" | null;

function detectPlatform(): Platform {
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  const name = nav.userAgentData?.platform || nav.platform || nav.userAgent;
  return /mac|iphone|ipad|ipod/i.test(name) ? "mac" : "other";
}

/** null until mounted, so server and client render the same markup. */
export function usePlatform(): Platform {
  const [platform, setPlatform] = useState<Platform>(null);
  useEffect(() => setPlatform(detectPlatform()), []);
  return platform;
}

function Kbd({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <kbd
      className={cn(
        "inline-flex h-5 min-w-5 items-center justify-center rounded-[5px] border border-white/10 bg-white/[0.04] px-1 font-outfit text-[11px] font-medium text-fg-2",
        className
      )}
    >
      {children}
    </kbd>
  );
}

const PAGES = [
  { id: "home", title: "Home", hint: "Go to homepage", icon: House },
  { id: "works", title: "Works", hint: "View my work", icon: BriefcaseBusiness },
  { id: "skills", title: "Skills", hint: "My tech stack", icon: Layers },
  { id: "timeline", title: "Timeline", hint: "My journey so far", icon: History },
  { id: "contact", title: "Contact", hint: "Get in touch", icon: Mail },
  { id: "guestbook", title: "Guestbook", hint: "Leave a signature", icon: PenLine, path: "/guestbook" },
];

const LINKS = [
  { key: "resume", title: "Resume", hint: "Download my CV", href: RESUME_URL, icon: FileText },
  ...Object.entries(SOCIAL_LINKS).map(([key, href]) => ({
    key,
    title: SOCIAL_LABELS[key],
    hint: href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""),
    href,
    icon: SOCIAL_ICONS[key],
  })),
];

function ItemBody({ icon, title, hint }: { icon: ReactNode; title: string; hint: string }) {
  return (
    <>
      <span className="grid size-9 shrink-0 place-items-center rounded-[10px] border border-white/[0.08] bg-white/[0.04] text-fg-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition-colors duration-150 group-data-[selected=true]/item:text-rose-500">
        {icon}
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="truncate font-outfit text-[15px] font-medium leading-tight text-fg">{title}</span>
        <span className="truncate font-outfit text-[13px] leading-snug text-fg-3">{hint}</span>
      </span>
      <CornerDownLeft
        className="ml-auto size-4 shrink-0 text-fg-3 opacity-0 transition-opacity duration-150 group-data-[selected=true]/item:opacity-100"
        aria-hidden="true"
      />
    </>
  );
}

type CommandPaletteProps = { open: boolean; onOpenChange: (open: boolean) => void };

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const platform = usePlatform();
  const router = useRouter();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey) {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  useEffect(() => {
    const lenis = getLenis();
    if (!lenis) return;
    if (open) lenis.stop();
    else lenis.start();
  }, [open]);

  useEffect(() => {
    if (!open) setCopied(false);
  }, [open]);

  const goTo = useCallback(
    (id: string, path?: string) => {
      onOpenChange(false);
      if (path || router.pathname !== "/") {
        router.push(path ?? `/#${id}`);
        return;
      }
      // wait for the dialog to release its scroll lock before scrolling
      window.setTimeout(() => {
        const el = document.getElementById(id);
        if (!el) return;
        const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
        const lenis = getLenis();
        if (lenis) lenis.scrollTo(el, { offset: -offset });
        else el.scrollIntoView({ behavior: "smooth" });
      }, 180);
    },
    [onOpenChange, router]
  );

  const openLink = useCallback(
    (href: string) => {
      onOpenChange(false);
      window.open(href, "_blank", "noopener,noreferrer");
    },
    [onOpenChange]
  );

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => onOpenChange(false), 700);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  }, [onOpenChange]);

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      className="top-[8vh] max-w-[43rem] translate-y-0 rounded-[26px] border border-white/[0.07] bg-[#0b0b0c]/90 p-1.5 shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9),0_0_0_1px_rgba(0,0,0,0.6)] backdrop-blur-2xl"
      commandProps={{
        loop: true,
        className:
          "rounded-[20px] border border-white/[0.06] bg-[#050505] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]",
      }}
    >
      <CommandInput
        placeholder="Type a command or search..."
        icon={<ScanSearch className="size-[18px]" />}
        actions={
          <DialogClose
            className="press grid size-8 shrink-0 place-items-center rounded-[10px] border border-white/[0.08] bg-white/[0.04] text-fg-2 transition-colors duration-150 fine:hover:text-fg"
            aria-label="Close command palette"
          >
            <X className="size-4" />
          </DialogClose>
        }
      />

      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>

        <CommandGroup heading="Pages">
          {PAGES.map(({ id, title, hint, icon: Icon, path }) => (
            <CommandItem key={id} value={`${title} ${hint}`} onSelect={() => goTo(id, path)}>
              <ItemBody icon={<Icon className="size-4" />} title={title} hint={hint} />
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandGroup heading="Links">
          {LINKS.map(({ key, title, hint, href, icon: Icon }) => (
            <CommandItem key={key} value={`${title} ${hint}`} onSelect={() => openLink(href)}>
              <ItemBody icon={Icon ? <Icon size={16} className="size-4" /> : null} title={title} hint={hint} />
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandGroup heading="Actions" className="pb-2">
          <CommandItem value="Copy email address" onSelect={copyEmail}>
            <ItemBody
              icon={copied ? <Check className="size-4 text-success" /> : <Copy className="size-4" />}
              title={copied ? "Copied to clipboard" : "Copy email"}
              hint={EMAIL}
            />
          </CommandItem>
        </CommandGroup>
      </CommandList>

      <div className="flex items-center justify-between gap-4 border-t border-line px-4 py-2.5 font-outfit text-[13px] text-fg-3">
        <div className="flex items-center gap-4">
          <a href={RESUME_URL} target="_blank" rel="noreferrer" className="transition-colors duration-150 fine:hover:text-fg">
            Resume
          </a>
          <a href={`mailto:${EMAIL}`} className="transition-colors duration-150 fine:hover:text-fg">
            Email
          </a>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden items-center gap-1.5 sm:flex">
            <Kbd><ArrowUp className="size-3" /></Kbd>
            <Kbd><ArrowDown className="size-3" /></Kbd>
            Navigate
          </span>
          <span className="flex items-center gap-1.5">
            <Kbd><CornerDownLeft className="size-3" /></Kbd>
            Open
          </span>
          <span className="hidden items-center gap-1.5 sm:flex">
            <Kbd className={platform === "mac" ? undefined : "px-1.5"}>
              {platform === "mac" ? <CommandIcon className="size-3" /> : "Ctrl"}
            </Kbd>
            <Kbd>K</Kbd>
            Toggle
          </span>
        </div>
      </div>
    </CommandDialog>
  );
}

/** Header trigger: ⌘K on Apple devices, Ctrl K elsewhere, a search icon on small screens. */
export function CommandPaletteTrigger({ onClick }: { onClick: () => void }) {
  const platform = usePlatform();
  const label = platform === "mac" ? "⌘K" : "Ctrl K";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Open command palette (${label})`}
      aria-keyshortcuts={platform === "mac" ? "Meta+K" : "Control+K"}
      className="press inline-flex h-9 items-center gap-2 rounded-full border border-line bg-white/[0.04] px-3 font-outfit text-[13px] leading-none text-fg-3 transition-colors duration-200 fine:hover:text-fg md:pl-3 md:pr-1.5"
    >
      <Search className="size-4" aria-hidden="true" />
      <span className="hidden lg:inline">Search</span>
      <span
        className={cn(
          "hidden items-center gap-0.5 transition-opacity duration-200 md:inline-flex",
          platform ? "opacity-100" : "opacity-0"
        )}
        aria-hidden="true"
      >
        <Kbd className={platform === "mac" ? undefined : "px-1.5"}>
          {platform === "mac" ? <CommandIcon className="size-3" /> : "Ctrl"}
        </Kbd>
        <Kbd>K</Kbd>
      </span>
    </button>
  );
}
