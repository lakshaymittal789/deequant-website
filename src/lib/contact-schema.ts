import { z } from "zod";
import { services } from "@/config/services";
import { preferredTimes } from "@/config/site";

/** Accepts Indian numbers: 10 digits, optionally prefixed with +91, 91 or 0. */
export function normalisePhone(raw: string): string | null {
  const digits = raw.replace(/[\s\-().]/g, "");
  const match = /^(?:\+?91|0)?(\d{10})$/.exec(digits);
  return match ? match[1] : null;
}

const timeValues = preferredTimes.map((t) => t.value) as [
  (typeof preferredTimes)[number]["value"],
  ...(typeof preferredTimes)[number]["value"][],
];

const serviceSlugs: string[] = [...services.map((s) => s.slug), "not-sure"];

export const contactSchema = z.object({
  name: z
    .string({ error: "Please enter your name." })
    .trim()
    .min(2, { error: "Please enter your name." })
    .max(80, { error: "Please keep your name under 80 characters." }),
  phone: z
    .string({ error: "Please enter a valid 10-digit phone number." })
    .trim()
    .refine((v) => normalisePhone(v) !== null, {
      error: "Please enter a valid 10-digit phone number.",
    }),
  email: z
    .string({ error: "Please enter a valid email address, or leave it blank." })
    .trim()
    .max(120, { error: "Please keep your email under 120 characters." })
    .refine((v) => v === "" || z.email().safeParse(v).success, {
      error: "Please enter a valid email address, or leave it blank.",
    })
    .optional()
    .default(""),
  preferredTime: z.enum(timeValues, { error: "Please choose a preferred time." }),
  service: z
    .string({ error: "Please choose a service, or leave it blank." })
    .refine((v) => v === "" || serviceSlugs.includes(v), {
      error: "Please choose a service, or leave it blank.",
    })
    .optional()
    .default(""),
  message: z
    .string({ error: "Please enter a message, or leave it blank." })
    .trim()
    .max(1000, { error: "Please keep your message under 1,000 characters." })
    .optional()
    .default(""),
  consent: z.literal(true, { error: "Please confirm we may contact you." }),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = keyof ContactInput;
export type ContactFieldErrors = Partial<Record<ContactField, string>>;

/** First error message per field, for display next to each input. */
export function firstErrors(error: z.ZodError): ContactFieldErrors {
  const out: ContactFieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as ContactField | undefined;
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}

/** Name of the hidden honeypot field. Humans never fill it. */
export const HONEYPOT_FIELD = "company_website";
