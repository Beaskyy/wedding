"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Monogram } from "@/components/wedding/monogram";
import { cn } from "@/lib/utils";
import { wedding, type NavTheme } from "@/lib/wedding";

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showMobileRsvp, setShowMobileRsvp] = useState(false);
  const [theme, setTheme] = useState<NavTheme>("light");
  const [activeHref, setActiveHref] = useState<string>("#home");
  const menuRef = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const reduce = useReducedMotion();
  const light = theme === "light" || open;

  useEffect(() => {
    const sectionIds = wedding.navigation.map((item) => item.href.slice(1));

    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const marker = 72;
      let next: NavTheme | null = null;
      document.querySelectorAll<HTMLElement>("[data-nav-theme]").forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= marker && rect.bottom >= marker) {
          next = section.dataset.navTheme === "dark" ? "dark" : "light";
        }
      });
      if (next) setTheme(next);

      let currentSection = "#home";
      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (!element) continue;
        const rect = element.getBoundingClientRect();
        if (rect.top <= 140) {
          currentSection = `#${id}`;
        }
      }
      setActiveHref(currentSection);

      const rsvpEl = document.getElementById("rsvp");
      const rsvpInView = rsvpEl
        ? rsvpEl.getBoundingClientRect().top < window.innerHeight * 0.85 &&
          rsvpEl.getBoundingClientRect().bottom > 80
        : false;
      setShowMobileRsvp(window.scrollY > 420 && !rsvpInView);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const root = menuRef.current;
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const getFocusable = () =>
      root?.querySelectorAll<HTMLElement>("a[href], button:not(:disabled)") ?? [];

    getFocusable()[0]?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const items = [...getFocusable()];
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      previous?.focus();
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "no-print fixed inset-x-0 top-0 z-40 transition-colors duration-500",
          light ? "text-emerald" : "text-ivory",
          scrolled && (light ? "bg-ivory/95 backdrop-blur-sm" : "bg-forest/95 backdrop-blur-sm"),
        )}
      >
        <div className="mx-auto flex h-[4.25rem] max-w-[1500px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a href="#home" className="rounded-full" aria-label="Back to the beginning">
            <Monogram light={!light} />
          </a>
          <nav aria-label="Invitation" className="hidden items-center gap-8 lg:flex">
            {wedding.navigation.map((item) => {
              const active = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  data-active={active ? "true" : undefined}
                  aria-current={active ? "location" : undefined}
                  className="nav-link text-[0.68rem] uppercase tracking-[0.24em]"
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <button
            type="button"
            className="text-[0.68rem] uppercase tracking-[0.28em] lg:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
        <div className={cn("h-px transition-colors duration-500", scrolled ? "bg-gold/60" : "bg-transparent")} />
      </header>

      <AnimatePresence>
        {showMobileRsvp && !open ? (
          <motion.a
            href="#rsvp"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: 16 }}
            transition={{ duration: reduce ? 0 : 0.28 }}
            className="no-print fixed right-4 bottom-5 z-30 border border-gold bg-emerald px-5 py-3 text-[0.65rem] uppercase tracking-[0.28em] text-ivory shadow-lg transition-colors hover:bg-forest lg:hidden"
          >
            RSVP
          </motion.a>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {open ? (
          <motion.div
            id={menuId}
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Invitation menu"
            className="fixed inset-0 z-50 flex flex-col bg-ivory text-emerald lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.35 }}
          >
            <div className="flex h-[4.25rem] items-center justify-between px-5">
              <Monogram />
              <button
                type="button"
                className="text-[0.68rem] uppercase tracking-[0.28em]"
                onClick={() => setOpen(false)}
              >
                Close
              </button>
            </div>
            <nav aria-label="Invitation" className="flex flex-1 flex-col justify-center px-6">
              {wedding.navigation.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: reduce ? 0 : 0.35, delay: reduce ? 0 : index * 0.04 }}
                  className={cn(
                    "flex items-baseline justify-between border-b border-gold/40 py-4 transition-colors",
                    activeHref === item.href && "text-gold-ink",
                  )}
                >
                  <span className="font-display text-[clamp(2.15rem,8vw,3.3rem)] leading-none tracking-[-0.03em]">
                    {item.label}
                  </span>
                  <span className="text-[0.65rem] tracking-[0.28em] text-gold-ink">
                    0{index + 1}
                  </span>
                </motion.a>
              ))}
            </nav>
            <p className="px-6 pb-8 text-[0.68rem] uppercase tracking-[0.28em] text-moss">
              {wedding.date.display} · {wedding.venue.city}
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
