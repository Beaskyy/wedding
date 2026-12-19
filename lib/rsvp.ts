import { wedding } from "@/lib/wedding";

export type Attendance = "attending" | "declining";

export type RsvpSubmission = {
  fullName: string;
  email: string;
  phone?: string;
  attendance: Attendance | "";
  guests: number;
  message: string;
  website?: string;
};

export type RsvpField = keyof RsvpSubmission;

export type RsvpErrors = Partial<Record<RsvpField, string>>;

export type RsvpSuccess = {
  ok: true;
  persisted: false;
  fullName: string;
  attendance: Attendance;
  guests: number;
  message: string;
};

export type RsvpFailure = {
  ok: false;
  persisted: false;
  errors: RsvpErrors;
  formError?: string;
};

export type RsvpResponse = RsvpSuccess | RsvpFailure;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^[+\d][\d\s().-]{6,19}$/;
const NAME = /^[\p{L}][\p{L}\s.'’-]*[\p{L}.]$/u;

export function validateRsvp(input: RsvpSubmission): RsvpErrors {
  const errors: RsvpErrors = {};
  const fullName = input.fullName.trim();
  const email = input.email.trim();
  const phone = (input.phone ?? "").trim();
  const message = input.message.trim();

  if (!fullName) {
    errors.fullName = "Please give the name as it should appear.";
  } else if (fullName.length < 2 || fullName.length > 80 || !NAME.test(fullName)) {
    errors.fullName = "Please use the guest’s name, without unusual characters.";
  }

  if (email && (email.length > 120 || !EMAIL.test(email))) {
    errors.email = "That email does not look complete.";
  }

  if (phone && !PHONE.test(phone)) {
    errors.phone = "Please enter a valid phone or WhatsApp number.";
  }

  if (input.attendance !== "attending" && input.attendance !== "declining") {
    errors.attendance = "Please let us know whether you can attend.";
  }

  if (input.attendance === "attending") {
    const guests = input.guests;
    if (!Number.isInteger(guests) || guests < 1 || guests > wedding.rsvp.maxGuests) {
      errors.guests = `Please choose between 1 and ${wedding.rsvp.maxGuests} guests, including yourself.`;
    }
  }

  if (message.length > wedding.rsvp.messageLimit) {
    errors.message = `Please keep your note under ${wedding.rsvp.messageLimit} characters.`;
  }

  return errors;
}

export function normalizeRsvp(input: RsvpSubmission): RsvpSubmission {
  return {
    fullName: input.fullName.trim(),
    email: input.email.trim(),
    phone: (input.phone ?? "").trim(),
    attendance: input.attendance,
    guests: input.attendance === "attending" ? input.guests : 0,
    message: input.message.trim(),
  };
}

/**
 * Single place a future guest book should be connected.
 * The route acknowledges a valid reply and deliberately does not store it.
 */
export async function submitRsvp(input: RsvpSubmission): Promise<RsvpResponse> {
  const errors = validateRsvp(input);
  if (Object.keys(errors).length > 0) {
    return { ok: false, persisted: false, errors };
  }

  const payload = normalizeRsvp(input);

  try {
    const response = await fetch("/api/rsvp", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data: unknown = await response.json().catch(() => null);

    if (!response.ok) {
      if (isFailureBody(data)) {
        return {
          ok: false,
          persisted: false,
          errors: data.errors ?? {},
          formError: data.formError,
        };
      }
      return {
        ok: false,
        persisted: false,
        errors: {},
        formError: "The reply could not be sent. Please try again.",
      };
    }

    return {
      ok: true,
      persisted: false,
      fullName: payload.fullName,
      attendance: payload.attendance === "declining" ? "declining" : "attending",
      guests: payload.guests,
      message: payload.message,
    };
  } catch {
    return {
      ok: false,
      persisted: false,
      errors: {},
      formError: "The reply could not be sent. Please check your connection and try again.",
    };
  }
}

function isFailureBody(
  value: unknown,
): value is { errors?: RsvpErrors; formError?: string } {
  return typeof value === "object" && value !== null;
}
