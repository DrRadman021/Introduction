import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, ArrowUpLeft, Download } from "lucide-react";
import { Page } from "@/components/Page";
import { EASE, Reveal } from "@/components/Reveal";
import { Marquee } from "@/components/Marquee";
import { SectionHead, HandUnderline } from "@/components/SectionHead";
import { ProjectCard } from "@/components/ProjectCard";
import { Counter } from "@/components/Counter";
import { Magnetic } from "@/components/Magnetic";
import { featuredProjects, LINKS, projects } from "@/data/projects";
import { toFa } from "@/lib/utils";

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const gridY = useTransform(scrollYProgress, [0, 1], [0, -56]);
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden"
    >
      <motion.div
        aria-hidden="true"
        style={reduce ? undefined : { y: gridY, opacity: fade }}
        className="pointer-events-none absolute inset-0"
      >
        <div className="grid-overlay absolute inset-0" />
      </motion.div>
      <div aria-hidden="true" className="noise pointer-events-none absolute inset-0" />

      <div className="shell relative w-full py-20 md:py-28">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
        >
          <motion.div variants={item} className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="mono text-[11px] tracking-[0.08em] text-muted">
              <span className="text-accent-ink">۰۱</span>
              <span aria-hidden="true"> — </span>
              پورتفولیو
            </span>
            <span className="mono text-[11px] tracking-[0.06em] text-muted/70" dir="ltr">
              TEHRAN — OPEN TO REMOTE
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="display mt-8 max-w-[18ch] font-medium text-text"
          >
            محصول را از ایده تا{" "}
            <span className="relative inline-block whitespace-nowrap text-accent-ink">
              انتشار
              <HandUnderline className="absolute -bottom-2 left-0 h-3 w-full" />
            </span>{" "}
            می‌برم.
          </motion.h1>

          <motion.p
            variants={item}
            className="lede mt-8 max-w-[54ch] text-[15px] md:text-[16px]"
          >
            وب، پایتون و کمی امنیت. کارم ساختن چیزهایی است که سریع باز می‌شوند، واضح کار
            می‌کنند و نگهداری‌شان دردسر نیست.
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-3">
            <Magnetic>
              <Link to="/works" className="btn btn-primary group">
                دیدن کارها
                <ArrowLeft
                  size={15}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-x-1"
                />
              </Link>
            </Magnetic>
            <Magnetic>
              <a href={LINKS.cv} className="btn" download>
                <Download size={15} strokeWidth={1.5} aria-hidden="true" />
                دانلود رزومه
              </a>
            </Magnetic>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-16 flex flex-wrap items-end justify-between gap-6 border-t border-line pt-5"
          >
            <p className="mono text-[11px] text-muted/70" dir="ltr">
              SCROLL
            </p>
            <div className="flex items-center gap-8">
              <span className="fa-label text-[12px]">
                <span className="mono text-text">{toFa(projects.length)}</span> پروژه
              </span>
              <span className="fa-label text-[12px]">
                <span className="mono text-text">{toFa(3)}</span> حوزه
              </span>
              <span className="fa-label hidden text-[12px] sm:inline">تهران</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function SelectedWork() {
  return (
    <section className="shell section">
      <Reveal>
        <SectionHead
          index={2}
          title="کارهای انتخابی"
          action={
            <Link
              to="/works"
              className="group inline-flex items-center gap-2 text-[13px] text-muted transition-colors hover:text-accent-ink"
            >
              همه‌ی پروژه‌ها
              <ArrowUpLeft
                size={14}
                strokeWidth={1.5}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-y-0.5"
              />
            </Link>
          }
        />
      </Reveal>

      <div className="mt-10 grid gap-6 md:grid-cols-12">
        {featuredProjects.map((project, index) => (
          <Reveal
            key={project.slug}
            delay={index * 0.06}
            className={
              index === 0
                ? "md:col-span-7"
                : index === 1
                  ? "md:col-span-5 md:mt-20"
                  : "md:col-span-6 md:col-start-4 md:mt-2"
            }
          >
            <ProjectCard project={project} index={index} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function AboutStrip() {
  return (
    <section className="border-t border-line">
      <div className="shell section grid gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <Reveal>
            <p className="mono text-[11px] tracking-[0.06em] text-muted">
              <span className="text-accent-ink">۰۳</span>
              <span aria-hidden="true"> — </span>
              درباره
            </p>
            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-7">
              <div>
                <dt className="fa-label mb-1">درس امنیتی</dt>
                <dd className="mono text-[26px] leading-none text-text">
                  <Counter to={14} />
                </dd>
              </div>
              <div>
                <dt className="fa-label mb-1">هفته برنامه</dt>
                <dd className="mono text-[26px] leading-none text-text">
                  <Counter to={12} />
                </dd>
              </div>
              <div>
                <dt className="fa-label mb-1">کیلوبایت</dt>
                <dd className="mono text-[26px] leading-none text-text">
                  <Counter to={315} />
                </dd>
              </div>
              <div>
                <dt className="fa-label mb-1">پروژه</dt>
                <dd className="mono text-[26px] leading-none text-text">
                  <Counter to={projects.length} />
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <div className="md:col-span-7 md:col-start-6">
          <Reveal delay={0.08}>
            <h2 className="h2 max-w-[22ch]">
              کوتاه درباره‌ی من؛ بدون فهرست کردن همه‌چیز.
            </h2>
            <div className="mt-6 space-y-4 text-[15px] leading-[1.95] text-muted">
              <p className="max-w-[58ch]">
                رادمان هستم؛ طراح و توسعه‌دهنده در تهران. بیشتر روزها بین رابط کاربری و
                بک‌اند می‌گذرد: React برای وب، پایتون برای ابزارها و تحلیل، و امنیت
                به‌عنوان عادت، نه تزئین.
              </p>
              <p className="max-w-[58ch]">
                ترجیح می‌دهم چیزی بسازم که بشود نگهش داشت: کد کم، وابستگی کم، توضیح
                روشن. پروژه‌های این سایت همین قاعده را رعایت می‌کنند.
              </p>
            </div>
            <Link
              to="/about"
              className="group mt-8 inline-flex items-center gap-2 text-[13px] text-text"
            >
              <span className="border-b border-line-strong pb-0.5 transition-colors group-hover:border-accent group-hover:text-accent-ink">
                بیشتر درباره‌ی من
              </span>
              <ArrowUpLeft
                size={14}
                strokeWidth={1.5}
                aria-hidden="true"
                className="text-muted transition-transform duration-300 group-hover:-translate-y-0.5"
              />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ContactCta() {
  return (
    <section className="border-t border-line">
      <div className="shell section">
        <Reveal>
          <p className="mono text-[11px] tracking-[0.06em] text-muted">
            <span className="text-accent-ink">۰۴</span>
            <span aria-hidden="true"> — </span>
            تماس
          </p>
          <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="display max-w-[16ch] text-[clamp(2rem,4.5vw,3.6rem)]">
                چیزی برای ساختن دارید؟
              </h2>
              <a
                href={`mailto:${LINKS.email}`}
                className="link mono mt-6 inline-block text-[14px]"
                dir="ltr"
              >
                {LINKS.email}
              </a>
            </div>
            <Magnetic>
              <Link to="/contact" className="btn btn-primary">
                شروع گفتگو
                <ArrowLeft size={15} strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <Page
      title="رادمان"
      description="پورتفولیوی رادمان؛ طراحی و توسعه‌ی محصول‌های وب با React و پایتون، با نگاهی به امنیت و سرعت."
    >
      <Hero />
      <Marquee />
      <SelectedWork />
      <AboutStrip />
      <ContactCta />
    </Page>
  );
}
