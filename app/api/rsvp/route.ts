import { normalizeRsvp, validateRsvp, type Attendance, type RsvpSubmission } from "@/lib/rsvp";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function readSubmission(value: unknown): RsvpSubmission | null {
  if (!isRecord(value)) return null;

  const attendance: Attendance | "" =
    value.attendance === "attending" || value.attendance === "declining"
      ? value.attendance
      : "";

  return {
    fullName: typeof value.fullName === "string" ? value.fullName : "",
    email: typeof value.email === "string" ? value.email : "",
    attendance,
    guests: typeof value.guests === "number" ? value.guests : Number.NaN,
    message: typeof value.message === "string" ? value.message : "",
  };
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      {
        ok: false,
        persisted: false,
        errors: {},
        formError: "The reply could not be read.",
      },
      { status: 400 },
    );
  }

  const submission = readSubmission(body);
  if (!submission) {
    return Response.json(
      {
        ok: false,
        persisted: false,
        errors: {},
        formError: "The reply could not be read.",
      },
      { status: 400 },
    );
  }

  const errors = validateRsvp(submission);
  if (Object.keys(errors).length > 0) {
    return Response.json(
      { ok: false, persisted: false, errors },
      { status: 422 },
    );
  }

  const accepted = normalizeRsvp(submission);

  // Intentionally not written to a database, file, or log.
  return Response.json(
    {
      ok: true,
      persisted: false,
      fullName: accepted.fullName,
    },
    { status: 202 },
  );
}
