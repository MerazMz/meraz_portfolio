// Copyright Ayush Singh 2021,2022. All Rights Reserved.
// Project: folio
// Author contact: https://www.linkedin.com/in/alphaayush/
// This file is licensed under the MIT License.
// License text available at https://opensource.org/licenses/MIT

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { ButtonLink } from "@/components/ui/button";
import { SOCIAL_ICONS, SOCIAL_LABELS } from "@/components/ui/icons";
import { useSectionHref } from "@/hooks/useSectionHref";
import { motionTokens } from "@/lib/motion";
import { cn } from "@/utils";
import { EMAIL, MENULINKS, RESUME_URL, SOCIAL_LINKS } from "../../constants";

type MenuProps = {
  open: boolean;
  onClose: () => void;
  active: string;
};

const Menu = ({ open, onClose, active }: MenuProps) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const { href } = useSectionHref();

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const focusables = () => [
      ...Array.from(document.querySelectorAll<HTMLElement>('[aria-controls="mobile-menu"]')),
      ...Array.from(panel?.querySelectorAll<HTMLElement>("a[href], button") ?? []),
    ];
    focusables()[1]?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusables();
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="pointer-events-auto fixed inset-0 z-40 flex flex-col overflow-y-auto bg-black/95 backdrop-blur-xl md:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.2, ease: motionTokens.ease.exit } }}
          transition={{ duration: 0.25, ease: motionTokens.ease.standard }}
        >
          <nav aria-label="Mobile" className="section-container flex flex-1 flex-col justify-center pb-8 pt-28">
            <ul className="flex flex-col">
              {MENULINKS.map((link, i) => (
                <motion.li
                  key={link.ref}
                  className="border-b border-line-subtle"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: motionTokens.ease.enter, delay: 0.05 + i * 0.05 }}
                >
                  <a
                    href={href(link.ref)}
                    onClick={onClose}
                    aria-current={active === link.ref ? "true" : undefined}
                    className={cn(
                      "flex items-baseline justify-between py-4 font-outfit font-medium tracking-tight transition-colors",
                      active === link.ref ? "text-fg" : "text-fg-2"
                    )}
                    style={{ fontSize: "clamp(2rem, 10vw, 3.25rem)", lineHeight: 1.05 }}
                  >
                    {link.name}
                    <span className="font-outfit text-xs tabular-nums text-fg-3">0{i + 1}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </nav>

          <motion.div
            className="section-container flex flex-col gap-5 pb-[max(2rem,env(safe-area-inset-bottom))]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <a href={`mailto:${EMAIL}`} className="break-all font-nyght text-lg italic text-fg-2">
              {EMAIL}
            </a>
            <div className="flex flex-wrap items-center gap-2">
              {Object.entries(SOCIAL_LINKS).map(([key, url]) => {
                const Icon = SOCIAL_ICONS[key];
                return (
                  <a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={SOCIAL_LABELS[key]}
                    className="press grid size-11 place-items-center rounded-full border border-line text-fg-2"
                  >
                    {Icon ? <Icon size={18} /> : null}
                  </a>
                );
              })}
              <ButtonLink href={RESUME_URL} target="_blank" rel="noreferrer" variant="secondary" className="ml-auto">
                Resume
              </ButtonLink>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Menu;
