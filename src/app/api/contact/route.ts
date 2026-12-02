import { Resend } from "resend";
import { getService } from "@/config/services";
import { preferredTimes, site } from "@/config/site";
import {
  HONEYPOT_FIELD,
  contactSchema,
  firstErrors,
  normalisePhone,
  type ContactInput,
} from "@/lib/contact-schema";
import { clientIp, rateLimit } from "@/lib/rate-limit";

const MAX_BODY_BYTES = 10_000;
const json = (body: unknown, init?: ResponseInit) => Response.json(body, init);

export async function POST(request: Request) {
  const limit = rateLimit(clientIp(request.headers));
  if (!limit.allowed) {
    return json(
      { ok: false, error: "Too many requests. Please try again in a few minutes, or call us." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return json({ ok: false, error: "Message is too large." }, { status: 413 });
  }

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
    if (typeof body !== "object" || body === null) throw new Error("not an object");
  } catch {
    return json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: bots fill every field. Pretend success so they don't retry.
  if (typeof body[HONEYPOT_FIELD] === "string" && body[HONEYPOT_FIELD] !== "") {
    return json({ ok: true });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return json(
      { ok: false, error: "Please check the highlighted fields.", fieldErrors: firstErrors(parsed.error) },
      { status: 422 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || "DeeQuant Website <onboarding@resend.dev>";

  if (!apiKey || !to) {
    if (process.env.NODE_ENV !== "production") {
      // Local development without Resend configured: log instead of sending.
      console.info("[contact] RESEND_API_KEY/CONTACT_TO_EMAIL not set. Enquiry:", parsed.data);
      return json({ ok: true });
    }
    console.error("[contact] RESEND_API_KEY or CONTACT_TO_EMAIL is not configured.");
    return json(
      { ok: false, error: "We couldn’t send your message right now. Please call or WhatsApp us." },
      { status: 503 },
    );
  }

  const { subject, text, html } = buildEmail(parsed.data);

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: to.split(",").map((s) => s.trim()).filter(Boolean),
      subject,
      text,
      html,
      ...(parsed.data.email ? { replyTo: parsed.data.email } : {}),
    });
    if (error) throw new Error(error.message);
  } catch (err) {
    console.error("[contact] Resend failed:", err);
    return json(
      { ok: false, error: "We couldn’t send your message right now. Please call or WhatsApp us." },
      { status: 502 },
    );
  }

  return json({ ok: true });
}

function buildEmail(data: ContactInput) {
  const phone = normalisePhone(data.phone) ?? data.phone;
  const time = preferredTimes.find((t) => t.value === data.preferredTime)?.label ?? data.preferredTime;

  const rows: [string, string][] = [
    ["Name", data.name],
    ["Phone", `+91 ${phone}`],
    ["Email", data.email || "Not provided"],
    ["Preferred time", time],
    [
      "Interested in",
      data.service === "not-sure" ? "Not sure yet" : (getService(data.service)?.title ?? "Not specified"),
    ],
    ["Message", data.message || "(none)"],
    ["Consent to contact", "Yes"],
  ];

  const subject = `New enquiry from ${data.name.replace(/[\r\n\t]+/g, " ")} via ${site.shortName} website`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `<h2 style="font-family:sans-serif">New website enquiry</h2>
<table style="font-family:sans-serif;font-size:15px;border-collapse:collapse">
${rows
  .map(
    ([k, v]) =>
      `<tr><td style="padding:6px 16px 6px 0;color:#6B6560;vertical-align:top">${escapeHtml(k)}</td><td style="padding:6px 0;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
  )
  .join("\n")}
</table>`;

  return { subject, text, html };
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
