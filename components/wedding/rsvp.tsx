"use client";

import { useId, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { submitRsvp, type Attendance, type RsvpErrors } from "@/lib/rsvp";
import { wedding } from "@/lib/wedding";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error";

type Fields = {
  fullName: string;
  email: string;
  phone: string;
  attendance: Attendance | "";
  guests: number;
  message: string;
  website: string;
};

const initialFields: Fields = {
  fullName: "",
  email: "",
  phone: "",
  attendance: "",
  guests: 1,
  message: "",
  website: "",
};

const ease = [0.22, 1, 0.36, 1] as const;

export function Rsvp() {
  const [fields, setFields] = useState<Fields>(initialFields);
  const [errors, setErrors] = useState<RsvpErrors>({});
  const [formError, setFormError] = useState<string | undefined>();
  const [status, setStatus] = useState<Status>("idle");
  const baseId = useId();
  const reduce = useReducedMotion();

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
          <p className="mt-6 text-[0.68rem] uppercase tracking-[0.28em] text-ivory/70">
            Kindly respond by {wedding.rsvp.deadline}
          </p>
        </div>
        <p className="mt-16 max-w-sm font-display text-2xl italic leading-snug text-ivory/80">
          {wedding.date.display}
          <span className="mt-3 block text-base not-italic tracking-normal text-gold">
            {wedding.venue.full}
          </span>
        </p>
      </div>

      <div
        data-nav-theme="light"
        className="relative overflow-hidden bg-[#F7F3EB] px-5 py-16 sm:px-8 lg:px-16 lg:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none"
        >
          <span className="font-display text-[clamp(10rem,24vw,20rem)] leading-none tracking-[0.08em] text-emerald/[0.05]">
            {wedding.monogram.left} {wedding.monogram.right}
          </span>
        </div>

        <div className="relative z-10">
          <AnimatePresence mode="wait">
          {status === "success" ? (
            <Success key="success" fields={fields} onRevise={() => setStatus("idle")} />
          ) : (
            <motion.form
              key="form"
              noValidate
              onSubmit={onSubmit}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: reduce ? 0 : 0.35, ease }}
              className="mx-auto max-w-xl"
              aria-busy={status === "submitting"}
            >
              <p className="max-w-md text-sm leading-relaxed text-moss">
                Kindly let us know if you will be joining us in Lagos so we can prepare a warm welcome for you and your family.
              </p>

              {/* Honeypot field kept off-screen for automated spam protection */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor={`${baseId}-website`}>Website</label>
                <input
                  id={`${baseId}-website`}
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={fields.website}
                  onChange={(event) =>
                    setFields((current) => ({ ...current, website: event.target.value }))
                  }
                />
              </div>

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

              <div className="grid gap-x-8 sm:grid-cols-2">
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

                <Field id={`${baseId}-phone`} label="Phone / WhatsApp, optional" error={errors.phone}>
                  <input
                    id={`${baseId}-phone`}
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    value={fields.phone}
                    disabled={status === "submitting"}
                    onChange={(event) => setFields((current) => ({ ...current, phone: event.target.value }))}
                    className="field-input text-lg"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? `${baseId}-phone-error` : undefined}
                  />
                </Field>
              </div>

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

              <AnimatePresence initial={false}>
                {fields.attendance !== "declining" ? (
                  <motion.div
                    key="guest-count"
                    initial={reduce ? false : { opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={reduce ? undefined : { opacity: 0, height: 0 }}
                    transition={{ duration: reduce ? 0 : 0.35, ease }}
                    className="overflow-hidden"
                  >
                    <div className="mt-10">
                      <p className="text-[0.66rem] uppercase tracking-[0.28em] text-moss" id={`${baseId}-guests-label`}>
                        Guests, including you
                      </p>
                      <div className="mt-4 flex items-center gap-6" role="group" aria-labelledby={`${baseId}-guests-label`}>
                        <button
                          type="button"
                          className="grid size-11 place-items-center border border-emerald/20 text-xl text-emerald transition-colors hover:border-emerald hover:bg-ivory disabled:opacity-40"
                          onClick={() =>
                            setFields((current) => ({ ...current, guests: Math.max(1, current.guests - 1) }))
                          }
                          disabled={status === "submitting" || fields.guests <= 1}
                          aria-label="Fewer guests"
                        >
                          –
                        </button>
                        <motion.span
                          key={fields.guests}
                          initial={reduce ? false : { y: 6, opacity: 0.4 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ duration: reduce ? 0 : 0.2, ease }}
                          className="min-w-8 text-center font-display text-5xl tabular-nums text-emerald"
                        >
                          {fields.guests}
                        </motion.span>
                        <button
                          type="button"
                          className="grid size-11 place-items-center border border-emerald/20 text-xl text-emerald transition-colors hover:border-emerald hover:bg-ivory disabled:opacity-40"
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
                  </motion.div>
                ) : null}
              </AnimatePresence>

              <Field
                id={`${baseId}-message`}
                label="A prayer or note, if you wish"
                error={errors.message}
              >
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
                <p className="mt-2 text-right text-[0.65rem] tabular-nums tracking-[0.18em] text-moss/75">
                  {fields.message.length}/{wedding.rsvp.messageLimit}
                </p>
              </Field>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="mt-10 inline-flex min-w-44 items-center justify-center bg-emerald px-8 py-4 text-[0.7rem] uppercase tracking-[0.3em] text-ivory transition-all duration-300 hover:bg-forest active:scale-[0.99] disabled:cursor-wait disabled:opacity-70"
              >
                {status === "submitting" ? "Sending" : "Send reply"}
              </button>
            </motion.form>
          )}
        </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Success({ fields, onRevise }: { fields: Fields; onRevise: () => void }) {
  const attending = fields.attendance === "attending";
  const reduce = useReducedMotion();
  const guestLine =
    fields.guests === 1 ? "one guest" : `${fields.guests} guests`;

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduce ? undefined : { opacity: 0, y: -8 }}
      transition={{ duration: reduce ? 0 : 0.4, ease }}
      className="mx-auto max-w-xl"
    >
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
        "flex cursor-pointer items-center gap-3 border px-4 py-4 text-sm tracking-wide transition-all duration-300",
        checked
          ? "border-emerald bg-ivory text-emerald shadow-[inset_0_0_0_1px_#064E3B]"
          : "border-emerald/15 text-charcoal hover:border-gold",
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
