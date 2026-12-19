"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { buildIcs, googleCalendarUrl } from "@/lib/calendar";

export function CalendarActions() {
  const [saved, setSaved] = useState(false);

  const saveIcs = () => {
    const file = new File([buildIcs()], "morenikeji-adeyinka-nikah.ics", {
      type: "text/calendar;charset=utf-8",
    });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = file.name;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2400);
  };

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <a
        href={googleCalendarUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center border border-emerald px-6 py-3.5 text-center text-[0.68rem] uppercase tracking-[0.26em] text-emerald transition-colors duration-300 hover:bg-emerald hover:text-ivory"
      >
        Add to calendar
      </a>
      <button
        type="button"
        onClick={saveIcs}
        className="inline-flex items-center justify-center gap-2 border border-gold/80 px-6 py-3.5 text-[0.68rem] uppercase tracking-[0.26em] text-gold-ink transition-colors duration-300 hover:border-emerald hover:text-emerald"
      >
        {saved ? <Check className="size-3.5" aria-hidden="true" /> : null}
        {saved ? "Saved .ics" : "Download .ics"}
      </button>
    </div>
  );
}
