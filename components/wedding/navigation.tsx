"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Monogram } from "@/components/wedding/monogram";
import { cn } from "@/lib/utils";
import { wedding, type NavTheme } from "@/lib/wedding";

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<NavTheme>("light");
  const menuRef = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const light = theme === "light" || open;

  useEffect(() => {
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
          "fixed inset-x-0 top-0 z-40 transition-colors duration-500",
          light ? "text-emerald" : "text-ivory",
          scrolled && (light ? "bg-ivory" : "bg-forest"),
        )}
      >
        <div className="mx-auto flex h-[4.25rem] max-w-[1500px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a href="#home" className="rounded-full" aria-label="Back to the beginning">
            <Monogram light={!light} />
          </a>
          <nav aria-label="Invitation" className="hidden items-center gap-8 lg:flex">
            {wedding.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nav-link text-[0.68rem] uppercase tracking-[0.24em]"
              >
                {item.label}
              </a>
            ))}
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
        <div className={cn("h-px", scrolled ? "bg-gold/60" : "bg-transparent")} />
      </header>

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
            transition={{ duration: 0.35 }}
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
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline justify-between border-b border-gold/40 py-4"
                >
                  <span className="font-display text-[clamp(2.15rem,8vw,3.3rem)] leading-none tracking-[-0.03em]">
                    {item.label}
                  </span>
                  <span className="text-[0.65rem] tracking-[0.28em] text-gold-ink">
                    0{index + 1}
                  </span>
                </a>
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
