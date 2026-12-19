import assert from "node:assert/strict";
import test from "node:test";
import { normalizeRsvp, validateRsvp, type RsvpSubmission } from "@/lib/rsvp";

function baseSubmission(overrides: Partial<RsvpSubmission> = {}): RsvpSubmission {
  return {
    fullName: "Amina Bello",
    email: "amina@example.com",
    phone: "+234 803 123 4567",
    attendance: "attending",
    guests: 2,
    message: "BarakAllahu lakuma.",
    ...overrides,
  };
}

test("validateRsvp accepts a complete valid attending submission", () => {
  const errors = validateRsvp(baseSubmission());
  assert.deepEqual(errors, {});
});

test("validateRsvp rejects missing or invalid full names", () => {
  assert.ok(validateRsvp(baseSubmission({ fullName: "   " })).fullName);
  assert.ok(validateRsvp(baseSubmission({ fullName: "A" })).fullName);
  assert.ok(validateRsvp(baseSubmission({ fullName: "Guest 123" })).fullName);
});

test("validateRsvp allows optional email and phone when blank, validates when present", () => {
  assert.deepEqual(validateRsvp(baseSubmission({ email: "", phone: "" })), {});
  assert.ok(validateRsvp(baseSubmission({ email: "not-an-email" })).email);
  assert.ok(validateRsvp(baseSubmission({ phone: "abc" })).phone);
});

test("validateRsvp enforces guest bounds only when attending", () => {
  assert.ok(validateRsvp(baseSubmission({ attendance: "attending", guests: 0 })).guests);
  assert.ok(validateRsvp(baseSubmission({ attendance: "attending", guests: 6 })).guests);
  assert.deepEqual(validateRsvp(baseSubmission({ attendance: "declining", guests: 0 })), {});
});

test("normalizeRsvp trims fields and sets declining guest count to 0", () => {
  const normalized = normalizeRsvp(
    baseSubmission({
      fullName: "  Amina Bello  ",
      email: " amina@example.com ",
      phone: " +234 803 123 4567 ",
      attendance: "declining",
      guests: 3,
      message: "  Warm wishes  ",
    }),
  );

  assert.deepEqual(normalized, {
    fullName: "Amina Bello",
    email: "amina@example.com",
    phone: "+234 803 123 4567",
    attendance: "declining",
    guests: 0,
    message: "Warm wishes",
  });
});
