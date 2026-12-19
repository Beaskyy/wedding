"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Eyebrow } from "@/components/wedding/ornament";
import { Reveal } from "@/components/wedding/reveal";
import { wedding } from "@/lib/wedding";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

export function GuestGuide() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();
  const reduce = useReducedMotion();

  return (
    <div id="faq" className="mx-auto mt-24 max-w-[1380px] px-5 sm:px-8 lg:mt-32 lg:px-14">
      <div className="grid gap-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <Eyebrow>Guest guide</Eyebrow>
          <h2 className="mt-6 font-display text-[clamp(2.4rem,4vw,3.8rem)] italic leading-[0.95] tracking-[-0.03em] text-emerald">
            Helpful details for the day.
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-moss">
            Everything you may wish to know before arriving at the International Conference Centre.
          </p>
        </Reveal>

        <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.08}>
          <div className="divide-y divide-gold/60 border-y border-gold/60">
            {wedding.faq.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `${baseId}-panel-${index}`;
              const triggerId = `${baseId}-trigger-${index}`;

              return (
                <div key={item.question}>
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex((current) => (current === index ? null : index))}
                      className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                    >
                      <span className="font-display text-[clamp(1.35rem,2.1vw,1.75rem)] leading-snug text-emerald transition-colors group-hover:text-gold-ink">
                        {item.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "relative grid size-7 shrink-0 place-items-center border border-gold/70 text-gold-ink transition-transform duration-300",
                          isOpen && "rotate-45 border-emerald text-emerald",
                        )}
                      >
                        +
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduce ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: reduce ? 0 : 0.35, ease }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-8 text-sm leading-relaxed text-charcoal/80">
                          {item.answer}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </div>
  );
}
