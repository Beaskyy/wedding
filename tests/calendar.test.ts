import assert from "node:assert/strict";
import test from "node:test";
import { buildIcs, googleCalendarUrl } from "@/lib/calendar";

test("googleCalendarUrl encodes the updated 24 April 2027 Nikah date in UTC", () => {
  const url = new URL(googleCalendarUrl());
  assert.equal(url.origin + url.pathname, "https://calendar.google.com/calendar/render");
  // 10:00-13:00 Africa/Lagos (UTC+1) -> 09:00Z-12:00Z
  assert.equal(url.searchParams.get("dates"), "20270424T090000Z/20270424T120000Z");
  assert.match(url.searchParams.get("text") ?? "", /Morenikeji Aisha and Adeyinka Abdulafeez/);
  assert.equal(url.searchParams.get("location"), "International Conference Centre, Lagos, Nigeria");
});

test("buildIcs creates a valid CRLF VCALENDAR payload for 24 April 2027", () => {
  const fixedNow = new Date("2026-12-19T12:00:00Z");
  const ics = buildIcs(fixedNow);
  const lines = ics.split("\r\n");

  assert.ok(lines.includes("BEGIN:VCALENDAR"));
  assert.ok(lines.includes("END:VCALENDAR"));
  assert.ok(lines.includes("DTSTAMP:20261219T120000Z"));
  assert.ok(lines.includes("DTSTART:20270424T090000Z"));
  assert.ok(lines.includes("DTEND:20270424T120000Z"));
  assert.ok(lines.includes("UID:nikah-20270424T090000Z@fisha.wedding"));
});
