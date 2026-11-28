import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowLeft, Check, CircleAlert, Github, Mail } from "lucide-react";
import { Page } from "@/components/Page";
import { Reveal } from "@/components/Reveal";
import { LINKS } from "@/data/projects";

type Status = "idle" | "sending" | "sent" | "mailto" | "error";

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const API_BASE = (import.meta.env.VITE_API_URL ?? "").trim().replace(/\/$/, "");

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const trap = String(data.get("website") ?? "").trim();

    const nextErrors: FieldErrors = {};
    if (name.length < 2) nextErrors.name = "نام را بنویسید (حداقل ۲ حرف).";
    if (!EMAIL_RE.test(email)) nextErrors.email = "ایمیل معتبر نیست.";
    if (message.length < 10) nextErrors.message = "پیام کمی کوتاه است؛ حداقل ۱۰ حرف.";

    setErrors(nextErrors);
    setServerError("");

    if (Object.keys(nextErrors).length > 0) return;

    // Honeypot: bots fill it, people never see it.
    if (trap) {
      setStatus("sent");
      form.reset();
      return;
    }

    if (!API_BASE) {
      const subject = encodeURIComponent(`پیام از سایت — ${name}`);
      const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
      window.location.href = `mailto:${LINKS.email}?subject=${subject}&body=${body}`;
      setStatus("mailto");
      return;
    }

    setStatus("sending");

    try {
      const response = await fetch(`${API_BASE}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || payload.ok === false) {
        throw new Error(payload.error ?? "ارسال نشد. لطفاً دوباره تلاش کنید.");
      }

      setStatus("sent");
      form.reset();
    } catch (error) {
      setStatus("error");
      setServerError(
        error instanceof Error
          ? error.message
          : "ارسال نشد. لطفاً دوباره تلاش کنید.",
      );
    }
  }

  return (
    <Page
      title="تماس"
      description="تماس با رادمان؛ برای پروژه‌ی جدید یا یک سؤال فنی. ایمیل و فرم تماس."
    >
      <section className="shell pt-16 pb-10 md:pt-24">
        <Reveal>
          <p className="mono text-[11px] tracking-[0.06em] text-muted">
            <span className="text-accent-ink">۰۳</span>
            <span aria-hidden="true"> — </span>
            تماس
          </p>
          <div className="mt-6 grid gap-8 md:grid-cols-12">
            <h1 className="display md:col-span-7">بنویسید.</h1>
            <p className="lede self-end text-[14px] md:col-span-4 md:col-start-9">
              پروژه، همکاری یا یک سؤال فنی. پیام‌ها را خودم می‌خوانم و معمولاً تا دو
              روز کاری جواب می‌دهم.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="shell pb-20">
        <div className="grid gap-12 border-t border-line pt-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <Reveal>
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="fa-label mb-2 block">
                      نام
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      className="field"
                      placeholder="چطور صدایتان کنم؟"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "name-error" : undefined}
                    />
                    {errors.name && (
                      <p id="name-error" className="mt-2 text-[11px] text-accent-ink">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="fa-label mb-2 block">
                      ایمیل
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      required
                      dir="ltr"
                      className="field text-start"
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "email-error" : undefined}
                    />
                    {errors.email && (
                      <p id="email-error" className="mt-2 text-[11px] text-accent-ink">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="fa-label mb-2 block">
                    پیام
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    className="field resize-y"
                    placeholder="موضوع، محدوده‌ی کار و زمان تقریبی."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "message-error" : undefined}
                  />
                  {errors.message && (
                    <p id="message-error" className="mt-2 text-[11px] text-accent-ink">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div aria-hidden="true" className="pointer-events-none absolute -z-10 h-0 w-0 overflow-hidden opacity-0">
                  <label htmlFor="website">وب‌سایت</label>
                  <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={status === "sending"}
                  >
                    {status === "sending" ? "در حال ارسال…" : "ارسال پیام"}
                    <ArrowLeft size={15} strokeWidth={1.5} aria-hidden="true" />
                  </button>
                  <p className="mono text-[10px] text-muted/60">
                    بدون ثبت‌نام · بدون ذخیره‌ی پیام در پایگاه داده
                  </p>
                </div>

                <div aria-live="polite" className="min-h-[1.5rem]">
                  {status === "sent" && (
                    <p className="flex items-center gap-2 text-[13px] text-text">
                      <Check size={14} strokeWidth={2} aria-hidden="true" className="text-accent-ink" />
                      پیام رسید. ممنون؛ به‌زودی جواب می‌دهم.
                    </p>
                  )}
                  {status === "mailto" && (
                    <div className="flex items-start gap-2 text-[13px] text-muted">
                      <Mail size={14} strokeWidth={1.5} aria-hidden="true" className="mt-1 shrink-0" />
                      <span>
                        برنامه‌ی ایمیل باز شد. اگر باز نشد، مستقیم به{" "}
                        <a className="link" href={`mailto:${LINKS.email}`} dir="ltr">
                          {LINKS.email}
                        </a>{" "}
                        بنویسید.
                      </span>
                    </div>
                  )}
                  {status === "error" && (
                    <p className="flex items-start gap-2 text-[13px] text-accent-ink">
                      <CircleAlert size={14} strokeWidth={1.5} aria-hidden="true" className="mt-1 shrink-0" />
                      {serverError}
                    </p>
                  )}
                </div>
              </form>
            </Reveal>
          </div>

          <aside className="md:col-span-4 md:col-start-9">
            <Reveal delay={0.08}>
              <div className="space-y-8">
                <div>
                  <p className="label mb-3">ایمیل</p>
                  <a
                    className="link mono text-[13px]"
                    href={`mailto:${LINKS.email}`}
                    dir="ltr"
                  >
                    {LINKS.email}
                  </a>
                </div>

                <div>
                  <p className="label mb-3">گیت‌هاب</p>
                  <a
                    className="group inline-flex items-center gap-2 text-[13px] text-muted transition-colors hover:text-accent-ink"
                    href={LINKS.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    dir="ltr"
                  >
                    <Github size={14} strokeWidth={1.5} aria-hidden="true" />
                    Smiley-Jester
                  </a>
                </div>

                <div>
                  <p className="label mb-3">وضعیت</p>
                  <p className="text-[13px] leading-[1.9] text-muted">
                    تهران — دورکاری هم گزینه است.
                    <br />
                    پاسخ معمولاً تا دو روز کاری.
                  </p>
                </div>

                <div className="border-t border-line pt-5">
                  <p className="mono text-[10px] leading-[1.9] tracking-[0.04em] text-muted/60">
                    اطلاعات حساس (رمز، کلید، مدارک) را در فرم نفرستید. اگر لازم شد،
                    مسیر امن را جدا هماهنگ می‌کنیم.
                  </p>
                </div>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>
    </Page>
  );
}
