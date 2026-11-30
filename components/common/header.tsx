// Copyright Ayush Singh 2021,2022. All Rights Reserved.
// Project: folio
// Author contact: https://www.linkedin.com/in/alphaayush/
// This file is licensed under the MIT License.
// License text available at https://opensource.org/licenses/MIT

import Image from "next/image";
import { motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { CommandPalette, CommandPaletteTrigger } from "@/components/common/command-palette";
import Menu from "@/components/common/menu";
import { MenuIcon } from "@/components/ui/menu-icon";
import { ButtonLink } from "@/components/ui/button";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useSectionHref } from "@/hooks/useSectionHref";
import { motionTokens } from "@/lib/motion";
import { cn } from "@/utils";
import { MENULINKS, RESUME_URL } from "../../constants";

const SECTION_IDS = MENULINKS.map((l) => l.ref);

const Header = () => {
  const [menuVisible, setMenuVisible] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const sectionInView = useActiveSection(SECTION_IDS);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { href, isHome } = useSectionHref();
  const active = isHome ? sectionInView : "";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.style.overflow = menuVisible ? "hidden" : "";
    return () => {
      root.style.overflow = "";
    };
  }, [menuVisible]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const close = () => mq.matches && setMenuVisible(false);
    mq.addEventListener("change", close);
    return () => mq.removeEventListener("change", close);
  }, []);

  const closeMenu = useCallback(() => {
    setMenuVisible(false);
    menuButtonRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 pt-3 sm:pt-4">
      <div className="section-container">
        <div
          className={cn(
            "pointer-events-auto relative z-50 mx-auto flex h-14 items-center gap-3 rounded-full border pl-4 pr-2 transition-[background-color,border-color,backdrop-filter] duration-300 ease-standard sm:pl-5",
            scrolled || menuVisible
              ? "border-line bg-black/70 backdrop-blur-xl backdrop-saturate-150"
              : "border-transparent bg-transparent"
          )}
        >
          <a href={href("home")} className="relative z-10 flex shrink-0 items-center gap-2.5 rounded-full" aria-label="Meraj Haque, back to top">
            <Image src="/logo.svg" alt="" width={22} height={22} priority />
            <span className="font-outfit text-[15px] font-medium tracking-tight text-fg">
              Meraj<span className="text-fg-3">.</span>
            </span>
          </a>

          <nav
            aria-label="Primary"
            className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:block"
          >
            <ul className="flex items-center justify-center gap-0.5">
              {MENULINKS.map((link) => {
                const isActive = active === link.ref;
                return (
                  <li key={link.ref}>
                    <a
                      href={href(link.ref)}
                      aria-current={isActive ? "true" : undefined}
                      className={cn(
                        "relative inline-flex h-9 items-center rounded-full px-3.5 font-outfit text-[13px] transition-colors duration-200 lg:px-4",
                        isActive ? "text-fg" : "text-fg-3 fine:hover:text-fg"
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-highlight"
                          className="absolute inset-0 rounded-full border border-line bg-white/[0.06]"
                          transition={motionTokens.spring.morph}
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative">{link.name}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="relative z-10 ml-auto flex shrink-0 items-center gap-1.5">
            <CommandPaletteTrigger
              onClick={() => {
                setMenuVisible(false);
                setPaletteOpen(true);
              }}
            />
            <ButtonLink href={RESUME_URL} target="_blank" rel="noreferrer" variant="ghost" size="sm" className="hidden lg:inline-flex">
              Resume
            </ButtonLink>
            <ButtonLink href="#contact" size="sm" className="hidden xs:inline-flex">
              Let&apos;s talk
            </ButtonLink>
            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={menuVisible}
              aria-controls="mobile-menu"
              aria-label={menuVisible ? "Close menu" : "Open menu"}
              onClick={() => setMenuVisible((v) => !v)}
              className="press grid size-9 place-items-center rounded-full border border-line bg-white/[0.04] text-fg md:hidden"
            >
              <MenuIcon open={menuVisible} />
            </button>
          </div>
        </div>
      </div>

      <Menu open={menuVisible} onClose={closeMenu} active={active} />
      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
    </header>
  );
};

export default Header;
