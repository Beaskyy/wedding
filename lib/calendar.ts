import { wedding } from "@/lib/wedding";

function toUtcStamp(iso: string) {
  return new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

export function googleCalendarUrl() {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `Nikah of ${wedding.bride.full} and ${wedding.groom.full}`,
    dates: `${toUtcStamp(wedding.date.iso)}/${toUtcStamp(wedding.calendarEndIso)}`,
    details: `Nikah celebration. ${wedding.hashtag}. The gathering begins at ${wedding.date.time} (${wedding.date.timeZone}).`,
    location: wedding.venue.full,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function buildIcs(now = new Date()) {
  const stamp = toUtcStamp(now.toISOString());
  const summary = `Nikah of ${wedding.bride.full} and ${wedding.groom.full}`;
  const description = `Nikah celebration. ${wedding.hashtag}. Begins at ${wedding.date.time} ${wedding.date.timeZone}.`;

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Fisha//Nikah//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:nikah-${toUtcStamp(wedding.date.iso)}@fisha.wedding`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${toUtcStamp(wedding.date.iso)}`,
    `DTEND:${toUtcStamp(wedding.calendarEndIso)}`,
    `SUMMARY:${summary}`,
    `LOCATION:${wedding.venue.full}`,
    `DESCRIPTION:${description}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}
