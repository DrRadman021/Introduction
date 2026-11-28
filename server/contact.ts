/**
 * One contact handler, two entry points: server/index.ts (Express, local or
 * self-hosted) and api/contact.ts (Vercel-style serverless). No database.
 */

export interface ContactPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  website?: unknown;
}

export interface ContactResult {
  status: number;
  body: { ok: true; message: string } | { ok: false; error: string };
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 5;

const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);

  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }

  recent.push(now);
  hits.set(ip, recent);

  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (times.every((time) => now - time >= WINDOW_MS)) hits.delete(key);
    }
  }

  return false;
}

/** Drops tags and control characters, collapses whitespace, caps length. */
function clean(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/<[^>]*>/g, " ")
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function deliver(name: string, email: string, message: string): Promise<void> {
  const to = process.env.CONTACT_TO;
  const from = process.env.MAIL_FROM;

  if (!to || !from) {
    throw new Error("MAIL_NOT_CONFIGURED");
  }

  const subject = `پیام سایت — ${name}`;
  const text = `${message}\n\n— ${name}\n${email}`;
  const html = `<p>${escapeHtml(message).replace(/\n/g, "<br />")}</p><p>— ${escapeHtml(
    name,
  )}<br /><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>`;

  if ((process.env.MAIL_PROVIDER ?? "resend") === "smtp") {
    const nodemailer = await import("nodemailer");
    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT ?? 587),
      secure: Number(process.env.SMTP_PORT ?? 587) === 465,
      auth: process.env.SMTP_USER
        ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
        : undefined,
    });

    await transport.sendMail({ from, to, replyTo: email, subject, text, html });
    return;
  }

  const { Resend } = await import("resend");
  const resend = new Resend(process.env.RESEND_API_KEY);
  const result = await resend.emails.send({
    from,
    to,
    replyTo: email,
    subject,
    text,
    html,
  });

  if (result.error) {
    throw new Error(result.error.message);
  }
}

export async function handleContact(
  payload: ContactPayload,
  ip: string,
): Promise<ContactResult> {
  if (clean(payload.website, 40)) {
    // Honeypot: answer like a success, send nothing.
    return { status: 200, body: { ok: true, message: "پیام دریافت شد." } };
  }

  const name = clean(payload.name, 80);
  const email = clean(payload.email, 200);
  const message = clean(payload.message, 5000);

  if (name.length < 2) {
    return { status: 400, body: { ok: false, error: "نام را کامل بنویسید." } };
  }

  if (!EMAIL_RE.test(email)) {
    return { status: 400, body: { ok: false, error: "ایمیل معتبر نیست." } };
  }

  if (message.length < 10) {
    return {
      status: 400,
      body: { ok: false, error: "پیام خیلی کوتاه است؛ حداقل ۱۰ حرف." },
    };
  }

  if (isRateLimited(ip || "unknown")) {
    return {
      status: 429,
      body: {
        ok: false,
        error: "تعداد پیام‌ها زیاد بود. یک ساعت دیگر دوباره تلاش کنید.",
      },
    };
  }

  try {
    await deliver(name, email, message);
  } catch (error) {
    const code = error instanceof Error ? error.message : "";
    console.error("[contact] delivery failed:", code);
    return {
      status: 500,
      body: {
        ok: false,
        error: "ارسال نشد. مستقیم به radmanv93@gmail.com ایمیل بزنید.",
      },
    };
  }

  return { status: 200, body: { ok: true, message: "پیام رسید. ممنون." } };
}
