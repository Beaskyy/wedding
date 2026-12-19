"use client";

import { createContext, useContext, useLayoutEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "motion/react";
import { Monogram } from "@/components/wedding/monogram";
import { wedding } from "@/lib/wedding";

const STORAGE_KEY = "fisha-invitation";
const ease = [0.22, 1, 0.36, 1] as const;
const listeners = new Set<() => void>();
let memoryOpened = false;

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function openedFromStorage() {
  if (memoryOpened) return true;
  try {
    return sessionStorage.getItem(STORAGE_KEY) === "open";
  } catch {
    return false;
  }
}

function markOpened() {
  memoryOpened = true;
  try {
    sessionStorage.setItem(STORAGE_KEY, "open");
  } catch {
    /* Storage can be blocked; the invitation still opens. */
  }
  listeners.forEach((listener) => listener());
}

type InvitationState = {
  enteredNow: boolean;
  enter: () => void;
};

const InvitationContext = createContext<InvitationState | null>(null);

export function useInvitation() {
  const value = useContext(InvitationContext);
  if (!value) {
    throw new Error("useInvitation must be used within InvitationShell");
  }
  return value;
}

export function InvitationShell({ children }: { children: React.ReactNode }) {
  const restored = useSyncExternalStore(subscribe, openedFromStorage, () => false);
  const [enteredNow, setEnteredNow] = useState(false);
  const reduce = useReducedMotion();

  useLayoutEffect(() => {
    if (restored || document.documentElement.dataset.invite === "open") return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.getElementById("enter-invitation")?.focus();
    return () => {
      document.body.style.overflow = previous;
    };
  }, [restored]);

  const enter = () => {
    setEnteredNow(true);
    markOpened();
    window.setTimeout(() => {
      document.documentElement.dataset.invite = "open";
    }, reduce ? 0 : 900);
  };

  return (
    <MotionConfig reducedMotion="user">
      <InvitationContext.Provider value={{ enteredNow, enter }}>
        <div className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-px bg-gold" aria-hidden="true" />
        <AnimatePresence>
          {restored ? null : <Intro onEnter={enter} instant={reduce === true} />}
        </AnimatePresence>
        <div inert={restored ? undefined : true}>
          <a className="skip-link" href="#content">
            Skip to content
          </a>
          {children}
        </div>
      </InvitationContext.Provider>
    </MotionConfig>
  );
}

function Intro({ onEnter, instant }: { onEnter: () => void; instant: boolean }) {
  return (
    <motion.div
      className="invite-cover fixed inset-0 z-50 flex flex-col bg-ivory text-emerald"
      role="dialog"
      aria-modal="true"
      aria-labelledby="invite-title"
      aria-describedby="invite-bismillah"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: instant ? 0 : 0.85, ease } }}
    >
      <div className="flex items-center justify-between px-5 py-6 sm:px-8">
        <Monogram />
        <button
          type="button"
          onClick={onEnter}
          className="text-[0.68rem] uppercase tracking-[0.28em] text-moss underline-offset-4 hover:text-emerald hover:underline"
        >
          Skip
        </button>
      </div>

      <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-6 pb-16 text-center">
        <p
          id="invite-bismillah"
          lang="ar"
          dir="rtl"
          className={instant ? "font-arabic text-[clamp(1.7rem,4.6vw,3.15rem)] leading-[1.9] text-emerald" : "invite-rise font-arabic text-[clamp(1.7rem,4.6vw,3.15rem)] leading-[1.9] text-emerald"}
        >
          {wedding.bismillah.arabic}
        </p>
        <p className="mt-4 max-w-md font-display text-lg italic leading-snug text-moss sm:text-xl">
          {wedding.bismillah.english}
        </p>

        <span className="my-8 h-px w-16 bg-gold" aria-hidden="true" />

        <p
          id="invite-title"
          className={instant ? "font-display text-[clamp(2.7rem,8vw,5.4rem)] leading-[0.9] tracking-[-0.03em]" : "invite-rise invite-d2 font-display text-[clamp(2.7rem,8vw,5.4rem)] leading-[0.9] tracking-[-0.03em]"}
        >
          {wedding.bride.first}
          <span className="mx-[0.18em] font-normal text-gold-ink italic">&</span>
          {wedding.groom.first}
        </p>
        <p className={instant ? "mt-5 font-display text-[clamp(1.35rem,2.4vw,1.85rem)] italic text-emerald/80" : "invite-rise invite-d3 mt-5 font-display text-[clamp(1.35rem,2.4vw,1.85rem)] italic text-emerald/80"}>
          {wedding.invitationLine}
        </p>

        <button
          type="button"
          onClick={onEnter}
          className="group relative mt-12 px-12 py-4 text-[0.7rem] uppercase tracking-[0.34em]"
          id="enter-invitation"
        >
          <span className="absolute inset-0 border border-emerald/25 transition-colors duration-500 group-hover:border-gold" />
          <span className="relative">Enter</span>
        </button>
      </div>
    </motion.div>
  );
}
