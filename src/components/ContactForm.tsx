"use client";

import { LoaderCircle } from "lucide-react";
import { useState, type FormEvent } from "react";
import { profile } from "@/data/profile";
import { LIMITS, validateContact, type ContactErrors, type ContactInput } from "@/lib/contact";
import { buttonClass } from "./ui/Button";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "success" } | { kind: "error"; message: string };

const empty: ContactInput = { name: "", email: "", subject: "", message: "", website: "" };

const fieldClass =
  "min-h-11 w-full rounded-[10px] border bg-card px-3 py-2.5 text-sm text-ink placeholder:text-muted outline-none transition-shadow focus-visible:outline-none focus:border-ink focus:ring-2 focus:ring-ink/20";

const fields = [
  { name: "name", label: "Name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "subject", label: "Subject", type: "text", autoComplete: "off" },
] as const;

export function ContactForm() {
  const [values, setValues] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const update = (key: keyof ContactInput, value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (key !== "website" && errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus({ kind: "idle" });
      const first = Object.keys(found)[0];
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string; errors?: ContactErrors };
      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        setStatus({ kind: "error", message: data.error ?? "Something went wrong. Please try again." });
        return;
      }
      setValues(empty);
      setStatus({ kind: "success" });
    } catch {
      setStatus({
        kind: "error",
        message: `Network error. Please try again or email me at ${profile.email}.`,
      });
    }
  }

  const sending = status.kind === "sending";

  return (
    <form noValidate onSubmit={onSubmit} className="flex min-w-0 flex-[1_1_320px] flex-col gap-3.5" aria-label="Contact form">
      {fields.map((f) => (
        <div key={f.name} className="flex flex-col gap-1">
          <label htmlFor={`contact-${f.name}`} className="text-[13px] font-semibold text-ink2">
            {f.label}
          </label>
          <input
            id={`contact-${f.name}`}
            name={f.name}
            type={f.type}
            autoComplete={f.autoComplete}
            placeholder={f.label}
            maxLength={LIMITS[f.name]}
            value={values[f.name]}
            onChange={(e) => update(f.name, e.target.value)}
            aria-invalid={!!errors[f.name]}
            aria-describedby={errors[f.name] ? `contact-${f.name}-error` : undefined}
            className={`${fieldClass} ${errors[f.name] ? "border-danger" : "border-line-strong"}`}
          />
          {errors[f.name] && (
            <p id={`contact-${f.name}-error`} className="text-[13px] text-danger">
              {errors[f.name]}
            </p>
          )}
        </div>
      ))}

      <div className="flex flex-col gap-1">
        <label htmlFor="contact-message" className="text-[13px] font-semibold text-ink2">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          placeholder="Message"
          maxLength={LIMITS.message}
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={`${fieldClass} resize-y ${errors.message ? "border-danger" : "border-line-strong"}`}
        />
        {errors.message && (
          <p id="contact-message-error" className="text-[13px] text-danger">
            {errors.message}
          </p>
        )}
      </div>

      {/* Honeypot: hidden from people and assistive tech, bots tend to fill it. */}
      <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => update("website", e.target.value)}
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={sending} className={buttonClass("primary")}>
          {sending && <LoaderCircle size={16} className="animate-spin" aria-hidden="true" />}
          {sending ? "Sending…" : "Send Message"}
        </button>
        <p role="status" aria-live="polite" className="text-sm">
          {status.kind === "success" && (
            <span className="text-ok-ink">Thanks! Your message has been sent. {profile.nickname} will get back to you soon.</span>
          )}
          {status.kind === "error" && <span className="text-danger">{status.message}</span>}
        </p>
      </div>
    </form>
  );
}
