"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { services } from "@/config/services";
import { preferredTimes, site } from "@/config/site";
import {
  HONEYPOT_FIELD,
  contactSchema,
  firstErrors,
  type ContactField,
  type ContactFieldErrors,
} from "@/lib/contact-schema";
import { buttonStyles } from "./ui";

type Status = "idle" | "submitting" | "success" | "error";

const fieldBase =
  "block w-full rounded-[14px] border border-input-border bg-white px-4 py-3 text-base text-ink placeholder:text-subtle transition-[border-color,box-shadow] duration-200 hover:border-ink focus:border-brand-label aria-[invalid=true]:border-error aria-[invalid=true]:ring-1 aria-[invalid=true]:ring-error";
const inputClass = `mt-2 ${fieldBase}`;

const fieldOrder: ContactField[] = ["name", "phone", "email", "preferredTime", "service", "message", "consent"];

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [formError, setFormError] = useState("");
  const serviceRef = useRef<HTMLSelectElement>(null);

  // Pre-select the service when arriving from a service page (/?service=slug#contact).
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("service");
    if (slug && serviceRef.current && services.some((s) => s.slug === slug)) {
      serviceRef.current.value = slug;
    }
  }, [status]);

  function focusFirstError(errs: ContactFieldErrors) {
    const first = fieldOrder.find((f) => errs[f]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;

    const fd = new FormData(e.currentTarget);
    const values = {
      name: String(fd.get("name") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      email: String(fd.get("email") ?? ""),
      preferredTime: String(fd.get("preferredTime") ?? ""),
      service: String(fd.get("service") ?? ""),
      message: String(fd.get("message") ?? ""),
      consent: fd.get("consent") === "on",
    };

    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const errs = firstErrors(parsed.error);
      setErrors(errs);
      setFormError("");
      setStatus("idle");
      focusFirstError(errs);
      return;
    }

    setErrors({});
    setFormError("");
    setStatus("submitting");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...parsed.data, [HONEYPOT_FIELD]: String(fd.get(HONEYPOT_FIELD) ?? "") }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: ContactFieldErrors;
      };

      if (res.ok && data.ok) {
        setStatus("success");
        formRef.current?.reset();
        requestAnimationFrame(() => statusRef.current?.focus());
        return;
      }

      if (data.fieldErrors && Object.keys(data.fieldErrors).length) {
        setErrors(data.fieldErrors);
        focusFirstError(data.fieldErrors);
      }
      setFormError(data.error ?? "Something went wrong. Please try again, or call us.");
      setStatus("error");
    } catch {
      setFormError("We couldn’t reach the server. Please check your connection, or call us.");
      setStatus("error");
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  if (status === "success") {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="rounded-card bg-white p-5 shadow-card outline-none sm:p-9"
      >
        <div className="flex size-12 items-center justify-center rounded-full bg-chip-green-bg text-chip-green">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </div>
        <h3 className="mt-5 text-2xl font-semibold tracking-[-0.02em]">Thank you. We’ve received your message.</h3>
        <p className="mt-3 text-base leading-[1.6] text-muted">
          {site.ceo.shortName}’s team will get back to you at your preferred time. If it’s urgent,
          call us on{" "}
          <a href={site.contact.phoneHref} className="font-semibold">
            {site.contact.phoneDisplay}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-base font-semibold text-brand-brown underline underline-offset-4 hover:text-brand-brown-hover"
        >
          Send another message
        </button>
      </div>
    );
  }

  const submitting = status === "submitting";

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={onSubmit}
      aria-labelledby="contact-form-title"
      aria-busy={submitting}
      className="relative rounded-card bg-white p-5 shadow-card sm:p-9"
    >
      <h3 id="contact-form-title" className="text-xl font-semibold tracking-[-0.02em]">
        Request a call back
      </h3>
      <p className="mt-1.5 text-sm text-subtle">
        Fields marked <span aria-hidden="true">*</span>
        <span className="sr-only">with an asterisk</span> are required.
      </p>

      <div ref={statusRef} tabIndex={-1} className="outline-none">
        {status === "error" && formError && (
          <div role="alert" className="mt-5 rounded-[14px] border border-error-border bg-error-bg px-4 py-3 text-[15px] text-error-ink">
            {formError}
          </div>
        )}
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Full name" required error={errors.name}>
          <input id="name" name="name" type="text" autoComplete="name" required maxLength={80} {...a11y("name", errors)} className={inputClass} />
        </Field>
        <Field id="phone" label="Phone" required error={errors.phone}>
          <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required maxLength={20} placeholder="98765 43210" {...a11y("phone", errors)} className={inputClass} />
        </Field>
        <Field id="email" label="Email" hint="optional" error={errors.email}>
          <input id="email" name="email" type="email" autoComplete="email" maxLength={120} {...a11y("email", errors)} className={inputClass} />
        </Field>
        <Field id="preferredTime" label="Preferred time to call" required error={errors.preferredTime}>
          <div className="relative mt-2">
            <select id="preferredTime" name="preferredTime" required defaultValue="" {...a11y("preferredTime", errors)} className={`${fieldBase} appearance-none pr-11`}>
            <option value="" disabled>
              Choose a time
            </option>
            {preferredTimes.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-ink">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </div>
        </Field>
        <div className="sm:col-span-2">
          <Field id="service" label="Service you’re interested in" hint="optional" error={errors.service}>
            <div className="relative mt-2">
              <select id="service" name="service" ref={serviceRef} defaultValue="" {...a11y("service", errors)} className={`${fieldBase} appearance-none pr-11`}>
                <option value="">Choose a service</option>
                {services.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.title}
                  </option>
                ))}
                <option value="not-sure">Not sure yet</option>
              </select>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-ink">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </div>
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field id="message" label="How can we help?" hint="optional" error={errors.message}>
            <textarea id="message" name="message" rows={4} maxLength={1000} {...a11y("message", errors)} className={`${inputClass} resize-y`} />
          </Field>
        </div>
      </div>

      {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={HONEYPOT_FIELD}>Company website</label>
        <input id={HONEYPOT_FIELD} name={HONEYPOT_FIELD} type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <div className="mt-6">
        <div className="flex items-start gap-3">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            required
            {...a11y("consent", errors)}
            className="mt-0.5 size-5 shrink-0 accent-brand-brown"
          />
          <label htmlFor="consent" className="text-[15px] leading-[1.5] text-muted">
            I agree that {site.name} may contact me by phone, WhatsApp or email about this
            enquiry, as described in the{" "}
            <Link href="/privacy" className="font-medium underline underline-offset-2">
              Privacy Policy
            </Link>
            . <span aria-hidden="true">*</span>
          </label>
        </div>
        {errors.consent && <ErrorText id="consent-error">{errors.consent}</ErrorText>}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className={`${buttonStyles.primary} mt-7 w-full px-8 py-[18px] text-lg disabled:cursor-wait disabled:opacity-80 sm:w-auto`}
      >
        {submitting ? "Sending…" : "Send enquiry"}
      </button>
    </form>
  );
}

function a11y(field: ContactField, errors: ContactFieldErrors) {
  return {
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
  } as const;
}

function Field({
  id,
  label,
  hint,
  required,
  error,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-[15px] font-semibold text-ink">
        {label}
        {required && <span aria-hidden="true"> *</span>}
        {hint && <span className="font-normal text-subtle"> ({hint})</span>}
      </label>
      {children}
      {error && <ErrorText id={`${id}-error`}>{error}</ErrorText>}
    </div>
  );
}

function ErrorText({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="mt-1.5 text-sm font-medium text-error">
      {children}
    </p>
  );
}
