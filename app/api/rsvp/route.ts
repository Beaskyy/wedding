import { normalizeRsvp, validateRsvp, type Attendance, type RsvpSubmission } from "@/lib/rsvp";

const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 8;
const requestLog = new Map<string, number[]>();

function isRateLimited(clientKey: string, now = Date.now()): boolean {
  const recent = (requestLog.get(clientKey) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX_REQUESTS) {
    requestLog.set(clientKey, recent);
    return true;
  }
  recent.push(now);
  requestLog.set(clientKey, recent);

  if (requestLog.size > 500) {
    for (const [key, timestamps] of requestLog.entries()) {
      const valid = timestamps.filter((ts) => now - ts < RATE_WINDOW_MS);
      if (valid.length === 0) requestLog.delete(key);
    }
  }
  return false;
}

function getClientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") ?? "local";
}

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
    phone: typeof value.phone === "string" ? value.phone : "",
    attendance,
    guests: typeof value.guests === "number" ? value.guests : Number.NaN,
    message: typeof value.message === "string" ? value.message : "",
    website: typeof value.website === "string" ? value.website : "",
  };
}

export async function POST(request: Request) {
  if (isRateLimited(getClientKey(request))) {
    return Response.json(
      {
        ok: false,
        persisted: false,
        errors: {},
        formError: "Too many attempts right now. Please wait a moment and try again.",
      },
      { status: 429 },
    );
  }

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
  if (!submission || (submission.website ?? "").trim().length > 0) {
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
