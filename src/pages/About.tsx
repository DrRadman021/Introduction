import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Page } from "@/components/Page";
import { Reveal, RevealItem, RevealList } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";
import { LINKS } from "@/data/projects";
import { toFa } from "@/lib/utils";

const SKILLS = {
  fluent: [
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Python",
    "HTML / CSS",
    "Git",
    "Linux",
    "PWA",
  ],
  learning: ["Next.js", "Supabase", "تست‌نویسی"],
};

const TIMELINE = [
  {
    title: "انترااسپری",
    note: "بازنویسی برای فهمیدن؛ نه برای ساختن ابزار تازه.",
    tag: "پایتون",
  },
  {
    title: "راچم",
    note: "ابزاری برای کلاس، بدون سرور و بدون اینترنت.",
    tag: "وب",
  },
  {
    title: "استادی‌فلو",
    note: "برنامه‌ای که خراب‌شدن یک روز را تحمل می‌کند.",
    tag: "PWA",
  },
  {
    title: "نایت‌شیفت",
    note: "مسیر کامل امنیت، درس‌به‌درس و دوزبانه.",
    tag: "امنیت",
  },
  {
    title: "نقشه راه سایبری",
    note: "همان مسیر، فشرده در یک صفحه.",
    tag: "آموزش",
  },
  {
    title: "خلاصه‌ساز",
    note: "Next.js و Supabase، برای اولین بار در یک پروژه‌ی واقعی.",
    tag: "وب",
  },
];

const LANGUAGES = [
  { name: "فارسی", level: "بومی" },
  { name: "انگلیسی", level: "کامل" },
  { name: "اسپانیایی", level: "در حال تقویت" },
  { name: "ترکی", level: "در حال تقویت" },
];

export default function About() {
  return (
    <Page
      title="درباره"
      description="درباره‌ی رادمان؛ طراح و توسعه‌دهنده در تهران. مهارت‌ها، مسیر پروژه‌ها و زبان‌ها."
    >
      <section className="shell pt-16 pb-10 md:pt-24">
        <Reveal>
          <p className="mono text-[11px] tracking-[0.06em] text-muted">
            <span className="text-accent-ink">۰۳</span>
            <span aria-hidden="true"> — </span>
            درباره
          </p>
          <div className="mt-6 grid gap-8 md:grid-cols-12">
            <h1 className="display md:col-span-8">رادمان؛ تهران.</h1>
            <p className="lede self-end text-[14px] md:col-span-4">
              طراح و توسعه‌دهنده. بیشتر کارم رابط کاربری است، اما تا جایی که لازم باشد
              سرور و خط فرمان را هم خودم می‌نویسم.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="shell pb-16">
        <div className="grid gap-10 border-t border-line pt-10 md:grid-cols-12">
          <div className="md:col-span-3">
            <Reveal>
              <p className="label">بیو</p>
            </Reveal>
          </div>
          <div className="space-y-5 text-[15px] leading-[1.95] text-muted md:col-span-7">
            <Reveal>
              <p className="max-w-[62ch] text-text">
                رادمان هستم. در تهران زندگی می‌کنم و بیشتر روزهایم بین رابط کاربری و
                منطق پشت آن می‌گذرد.
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <p className="max-w-[62ch]">
                شروع کارم با کنجکاوی درباره‌ی این بود که چیزها چطور خراب می‌شوند؛ همان
                کنجکاوی مرا به امنیت و بعد به پایتون رساند. امروز بیشتر پروژه‌هایم جایی
                بین این دو هستند: ابزاری برای یادگیری، یا ابزاری که یک کار تکراری را کم
                می‌کند.
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="max-w-[62ch]">
                چیزی که در کار برایم مهم است سادگی است: کد کم، وابستگی کم و توضیح روشن.
                پروژه‌ای که بعد از شش ماه قابل نگهداری نباشد، حتی اگر امروز تحسین شود،
                شکست خورده است.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-[13px]">
                <a className="link" href={`mailto:${LINKS.email}`} dir="ltr">
                  {LINKS.email}
                </a>
                <a
                  className="link"
                  href={LINKS.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  dir="ltr"
                >
                  github.com/Smiley-Jester
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="shell section border-t border-line">
        <Reveal>
          <SectionHead index={4} title="مهارت‌ها" />
        </Reveal>

        <div className="mt-10 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <Reveal>
              <div className="flex items-baseline justify-between border-b border-line pb-3">
                <h2 className="h3">مسلط</h2>
                <span className="mono text-[10px] text-muted/60">
                  {toFa(SKILLS.fluent.length)}
                </span>
              </div>
              <RevealList className="mt-2">
                {SKILLS.fluent.map((skill) => (
                  <RevealItem key={skill}>
                    <div className="flex items-center justify-between border-b border-line py-3">
                      <span className="text-[14px] text-text" dir="ltr">
                        {skill}
                      </span>
                      <span aria-hidden="true" className="h-px w-6 bg-line-strong" />
                    </div>
                  </RevealItem>
                ))}
              </RevealList>
            </Reveal>
          </div>

          <div className="md:col-span-5 md:col-start-8">
            <Reveal delay={0.08}>
              <div className="flex items-baseline justify-between border-b border-line pb-3">
                <h2 className="h3">در حال یادگیری</h2>
                <span className="mono text-[10px] text-muted/60">
                  {toFa(SKILLS.learning.length)}
                </span>
              </div>
              <RevealList className="mt-2">
                {SKILLS.learning.map((skill) => (
                  <RevealItem key={skill}>
                    <div className="flex items-center justify-between border-b border-line py-3">
                      <span className="text-[14px] text-muted">{skill}</span>
                      <span aria-hidden="true" className="h-px w-6 bg-line-strong" />
                    </div>
                  </RevealItem>
                ))}
              </RevealList>
              <p className="mt-4 text-[12px] leading-[1.9] text-muted/70">
                فهرست عمداً کوتاه است؛ هر چیزی که اینجا نیست، یعنی هنوز آن‌قدر
                استفاده نکرده‌ام که اسمش را بنویسم.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="shell section border-t border-line">
        <Reveal>
          <SectionHead index={5} title="مسیر" />
        </Reveal>

        <RevealList className="mt-6">
          {TIMELINE.map((entry, index) => (
            <RevealItem key={entry.title}>
              <div className="grid grid-cols-[auto_1fr] items-baseline gap-x-6 gap-y-1 border-b border-line py-5 md:grid-cols-[64px_1fr_auto]">
                <span className="mono text-[11px] text-accent-ink">
                  {toFa(`0${index + 1}`)}
                </span>
                <div>
                  <p className="text-[16px] text-text">{entry.title}</p>
                  <p className="mt-1 text-[13px] text-muted">{entry.note}</p>
                </div>
                <span className="chip mt-2 justify-self-start md:mt-0 md:justify-self-end">
                  {entry.tag}
                </span>
              </div>
            </RevealItem>
          ))}
        </RevealList>
        <p className="mono mt-4 text-[11px] text-muted/60">
          ترتیب بر اساس مسیر یادگیری است، نه تاریخ دقیق.
        </p>
      </section>

      <section className="shell section border-t border-line">
        <Reveal>
          <SectionHead index={6} title="زبان‌ها" />
        </Reveal>

        <div className="mt-8 grid gap-x-10 gap-y-0 md:grid-cols-2">
          {LANGUAGES.map((language, index) => (
            <Reveal key={language.name} delay={index * 0.04}>
              <div className="flex items-baseline justify-between border-b border-line py-4">
                <span className="text-[15px] text-text">{language.name}</span>
                <span className="fa-label">{language.level}</span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-14 flex flex-col gap-6 border border-line p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="fa-label">همکاری</p>
              <p className="mt-1 max-w-[42ch] text-[14px] text-text">
                برای پروژه‌ی جدید، یا فقط یک سؤال فنی، ایمیل باز است.
              </p>
            </div>
            <Link to="/contact" className="btn btn-primary self-start">
              تماس
              <ArrowLeft size={15} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </section>
    </Page>
  );
}
