"use client";

import { useId, useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { submitRsvp, type Attendance, type RsvpErrors } from "@/lib/rsvp";
import { wedding } from "@/lib/wedding";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error";

type Fields = {
  fullName: string;
  email: string;
  attendance: Attendance | "";
  guests: number;
  message: string;
};

const initialFields: Fields = {
  fullName: "",
  email: "",
  attendance: "",
  guests: 1,
  message: "",
};

export function Rsvp() {
  const [fields, setFields] = useState<Fields>(initialFields);
  const [errors, setErrors] = useState<RsvpErrors>({});
  const [formError, setFormError] = useState<string | undefined>();
  const [status, setStatus] = useState<Status>("idle");
  const baseId = useId();

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;
    setStatus("submitting");
    setFormError(undefined);

    const result = await submitRsvp(fields);
    if (!result.ok) {
      setErrors(result.errors);
      setFormError(result.formError);
      setStatus("error");
      return;
    }

    setErrors({});
    setStatus("success");
  };

  return (
    <section id="rsvp" className="grid lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)]">
      <div data-nav-theme="dark" className="flex flex-col justify-between bg-forest px-5 py-20 text-ivory sm:px-8 lg:px-14 lg:py-28">
        <div>
          <p className="text-[0.68rem] uppercase tracking-[0.32em] text-gold">RSVP</p>
          <h2 className="mt-8 max-w-md font-display text-[clamp(3.2rem,5.5vw,5.6rem)] italic leading-[0.9] tracking-[-0.03em]">
            Will you be with us?
          </h2>
        </div>
        <p className="mt-16 max-w-sm font-display text-2xl italic leading-snug text-ivory/80">
          {wedding.date.display}
          <span className="mt-3 block text-base not-italic tracking-normal text-gold">
            {wedding.venue.full}
          </span>
        </p>
      </div>

      <div data-nav-theme="light" className="bg-[#F7F3EB] px-5 py-16 sm:px-8 lg:px-16 lg:py-28">
        {status === "success" ? (
          <Success fields={fields} onRevise={() => setStatus("idle")} />
        ) : (
          <form noValidate onSubmit={onSubmit} className="mx-auto max-w-xl" aria-busy={status === "submitting"}>
            <p className="max-w-md text-sm leading-relaxed text-moss">
              Kindly let us know if you will be joining us in Lagos so we can prepare a warm welcome for you and your family.
            </p>

            {formError ? (
              <p role="alert" className="mt-6 text-sm text-[#7A312C]">
                {formError}
              </p>
            ) : null}

            <Field
              id={`${baseId}-name`}
              label="Full name"
              error={errors.fullName}
              className="mt-10"
            >
              <input
                id={`${baseId}-name`}
                name="fullName"
                autoComplete="name"
                value={fields.fullName}
                disabled={status === "submitting"}
                onChange={(event) => setFields((current) => ({ ...current, fullName: event.target.value }))}
                className="field-input font-display text-3xl"
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? `${baseId}-name-error` : undefined}
              />
            </Field>

            <Field id={`${baseId}-email`} label="Email, if you wish" error={errors.email}>
              <input
                id={`${baseId}-email`}
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                value={fields.email}
                disabled={status === "submitting"}
                onChange={(event) => setFields((current) => ({ ...current, email: event.target.value }))}
                className="field-input text-lg"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? `${baseId}-email-error` : undefined}
              />
            </Field>

            <fieldset className="mt-10" aria-describedby={errors.attendance ? `${baseId}-attendance-error` : undefined}>
              <legend className="text-[0.66rem] uppercase tracking-[0.28em] text-moss">Attendance</legend>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <Choice
                  name="attendance"
                  value="attending"
                  checked={fields.attendance === "attending"}
                  disabled={status === "submitting"}
                  onChange={() => setFields((current) => ({ ...current, attendance: "attending" }))}
                >
                  Joyfully accepts
                </Choice>
                <Choice
                  name="attendance"
                  value="declining"
                  checked={fields.attendance === "declining"}
                  disabled={status === "submitting"}
                  onChange={() => setFields((current) => ({ ...current, attendance: "declining" }))}
                >
                  Regretfully declines
                </Choice>
              </div>
              {errors.attendance ? (
                <p id={`${baseId}-attendance-error`} className="mt-3 text-sm text-[#7A312C]">
                  {errors.attendance}
                </p>
              ) : null}
            </fieldset>

            {fields.attendance !== "declining" ? (
              <div className="mt-10">
                <p className="text-[0.66rem] uppercase tracking-[0.28em] text-moss" id={`${baseId}-guests-label`}>
                  Guests, including you
                </p>
                <div className="mt-4 flex items-center gap-6" role="group" aria-labelledby={`${baseId}-guests-label`}>
                  <button
                    type="button"
                    className="grid size-11 place-items-center border border-emerald/20 text-xl text-emerald disabled:opacity-40"
                    onClick={() =>
                      setFields((current) => ({ ...current, guests: Math.max(1, current.guests - 1) }))
                    }
                    disabled={status === "submitting" || fields.guests <= 1}
                    aria-label="Fewer guests"
                  >
                    –
                  </button>
                  <span className="min-w-8 text-center font-display text-5xl tabular-nums text-emerald">
                    {fields.guests}
                  </span>
                  <button
                    type="button"
                    className="grid size-11 place-items-center border border-emerald/20 text-xl text-emerald disabled:opacity-40"
                    onClick={() =>
                      setFields((current) => ({
                        ...current,
                        guests: Math.min(wedding.rsvp.maxGuests, current.guests + 1),
                      }))
                    }
                    disabled={status === "submitting" || fields.guests >= wedding.rsvp.maxGuests}
                    aria-label="More guests"
                  >
                    +
                  </button>
                </div>
                <p className="mt-3 text-sm text-moss">Up to {wedding.rsvp.maxGuests}, including yourself.</p>
                {errors.guests ? (
                  <p className="mt-2 text-sm text-[#7A312C]" role="alert">
                    {errors.guests}
                  </p>
                ) : null}
              </div>
            ) : null}

            <Field id={`${baseId}-message`} label="A note, if you wish" error={errors.message}>
              <textarea
                id={`${baseId}-message`}
                name="message"
                rows={4}
                maxLength={wedding.rsvp.messageLimit}
                value={fields.message}
                disabled={status === "submitting"}
                onChange={(event) => setFields((current) => ({ ...current, message: event.target.value }))}
                className="field-input min-h-28 resize-y text-base leading-relaxed"
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? `${baseId}-message-error` : undefined}
              />
            </Field>

            <button
              type="submit"
              disabled={status === "submitting"}
              className="mt-12 inline-flex min-w-44 items-center justify-center bg-emerald px-8 py-4 text-[0.7rem] uppercase tracking-[0.3em] text-ivory transition-colors duration-300 hover:bg-forest disabled:cursor-wait disabled:opacity-70"
            >
              {status === "submitting" ? "Sending" : "Send reply"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

function Success({ fields, onRevise }: { fields: Fields; onRevise: () => void }) {
  const attending = fields.attendance === "attending";
  const guestLine =
    fields.guests === 1 ? "one guest" : `${fields.guests} guests`;

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-xl">
      <p className="text-[0.68rem] uppercase tracking-[0.3em] text-gold-ink">With thanks</p>
      <h3 className="mt-6 font-display text-[clamp(2.8rem,5vw,4.4rem)] italic leading-[0.95] text-emerald">
        {fields.fullName.trim()}
      </h3>
      <p className="mt-6 font-display text-2xl text-charcoal">
        {attending ? `Joyfully accepts · ${guestLine}` : "Regretfully declines"}
      </p>
      {fields.message.trim() ? (
        <blockquote className="mt-8 border-l border-gold pl-5 font-display text-xl italic leading-relaxed text-charcoal">
          {fields.message.trim()}
        </blockquote>
      ) : null}
      <p className="mt-8 max-w-md text-sm leading-relaxed text-moss">
        {attending
          ? "Jazakumullahu khayran for your response. We look forward to celebrating this blessed day with you in Lagos."
          : "Thank you for letting us know. Your love and prayers mean the world to us as we begin our life together."}
      </p>
      <button
        type="button"
        onClick={onRevise}
        className="mt-10 text-[0.68rem] uppercase tracking-[0.28em] text-emerald underline-offset-4 hover:underline"
      >
        Revise reply
      </button>
    </motion.div>
  );
}

function Field({
  id,
  label,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("mt-8", className)}>
      <label htmlFor={id} className="text-[0.66rem] uppercase tracking-[0.28em] text-moss">
        {label}
      </label>
      <div className="mt-2">{children}</div>
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-sm text-[#7A312C]">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function Choice({
  name,
  value,
  checked,
  disabled,
  onChange,
  children,
}: {
  name: string;
  value: Attendance;
  checked: boolean;
  disabled: boolean;
  onChange: () => void;
  children: React.ReactNode;
}) {
  return (
    <label
      className={cn(
        "flex cursor-pointer items-center gap-3 border px-4 py-4 text-sm tracking-wide transition-colors",
        checked ? "border-emerald bg-ivory text-emerald" : "border-emerald/15 text-charcoal hover:border-gold",
      )}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        disabled={disabled}
        onChange={onChange}
        className="size-3.5 accent-emerald"
      />
      {children}
    </label>
  );
}
