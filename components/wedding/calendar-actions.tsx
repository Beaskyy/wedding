"use client";

import { buildIcs, googleCalendarUrl } from "@/lib/calendar";

export function CalendarActions() {
  const saveIcs = () => {
    const file = new File([buildIcs()], "morenikeji-adeyinka-nikah.ics", {
      type: "text/calendar",
    });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = file.name;
    link.click();
    URL.revokeObjectURL(url);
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
        className="inline-flex items-center justify-center border border-gold/80 px-6 py-3.5 text-[0.68rem] uppercase tracking-[0.26em] text-gold-ink transition-colors duration-300 hover:border-emerald hover:text-emerald"
      >
        Download .ics
      </button>
    </div>
  );
}
