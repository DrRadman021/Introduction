import { Link, useParams } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowUpLeft, CircleAlert } from "lucide-react";
import { Page } from "@/components/Page";
import { Reveal, EASE } from "@/components/Reveal";
import { Plate } from "@/components/Plate";
import { ProgressBar } from "@/components/ProgressBar";
import {
  getProject,
  nextProject,
  STATUS_LABEL,
  type Project,
} from "@/data/projects";
import { toFa } from "@/lib/utils";

function PlaceholderLink({ label, url }: { label: string; url: string | null }) {
  if (url) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noreferrer noopener"
        className="group flex items-center justify-between gap-4 border border-line px-4 py-3 text-[13px] transition-colors hover:border-accent hover:text-accent-ink"
      >
        {label}
        <ArrowUpLeft size={14} strokeWidth={1.5} aria-hidden="true" />
      </a>
    );
  }

  return (
    <span
      className="flex items-center justify-between gap-4 border border-dashed border-line-strong px-4 py-3 text-[13px] text-muted"
      title="آدرس واقعی هنوز اضافه نشده است."
    >
      {label}
      <span className="mono text-[10px] tracking-[0.08em] text-muted/70" dir="ltr">
        TODO
      </span>
    </span>
  );
}

function Detail({ project }: { project: Project }) {
  const reduce = useReducedMotion();
  const following = nextProject(project.slug);
  const meta = [
    { label: "نقش", value: project.role },
    { label: "سال", value: project.year },
    { label: "وضعیت", value: STATUS_LABEL[project.status] },
    { label: "دسته", value: project.categories.join(" / ") },
  ];

  return (
    <>
      <ProgressBar />

      <section className="shell pt-10 md:pt-14">
        <Reveal>
          <nav aria-label="مسیر" className="mono text-[11px] text-muted">
            <Link to="/works" className="transition-colors hover:text-accent-ink">
              نمونه‌کارها
            </Link>
            <span aria-hidden="true" className="mx-2 text-muted/50">
              /
            </span>
            <span className="text-text">{project.title}</span>
          </nav>

          <div className="mt-10 grid gap-6 md:grid-cols-12">
            <div className="md:col-span-8">
              <p className="mono text-[11px] tracking-[0.12em] text-muted/80 uppercase">
                {project.latin} — {project.year}
              </p>
              <h1 className="display mt-4">{project.title}</h1>
              <p className="lede mt-5">{project.tagline}</p>
            </div>

            <div className="md:col-span-3 md:col-start-10 md:pt-2">
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>
              <p className="mt-6 border-t border-line pt-4 text-[13px] leading-[1.9] text-muted">
                {project.summary}
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      <motion.div
        className="shell mt-10"
        initial={reduce ? false : { clipPath: "inset(0 0 100% 0)" }}
        whileInView={{ clipPath: "inset(0 0 0% 0)" }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.9, ease: EASE }}
      >
        <Plate
          variant={project.plate}
          latin={project.latin}
          index=""
          className="aspect-[16/10] md:aspect-[16/8]"
        />
      </motion.div>

      <section className="shell section grid gap-12 md:grid-cols-12">
        <aside className="md:col-span-3">
          <div className="md:sticky md:top-24">
            <p className="label mb-4">مشخصات</p>
            <dl className="space-y-3 border-t border-line pt-4">
              {meta.map((row) => (
                <div key={row.label} className="flex items-baseline justify-between gap-4">
                  <dt className="fa-label">{row.label}</dt>
                  <dd className="text-[12px] text-text">{row.value}</dd>
                </div>
              ))}
            </dl>

            <p className="label mt-8 mb-4">در این صفحه</p>
            <ul className="space-y-2 border-t border-line pt-4">
              {project.sections.map((section, index) => (
                <li key={section.label}>
                  <a
                    href={`#${project.slug}-${index + 1}`}
                    className="group flex items-baseline gap-3 text-[12px] text-muted transition-colors hover:text-accent-ink"
                  >
                    <span className="mono text-[10px] text-muted/50">
                      {toFa(`0${index + 1}`)}
                    </span>
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-8 space-y-2">
              <PlaceholderLink label="دموی زنده" url={project.liveUrl} />
              <PlaceholderLink label="مخزن کد" url={project.repoUrl} />
            </div>
            <p className="mt-3 flex items-start gap-2 text-[11px] leading-[1.8] text-muted/60">
              <CircleAlert size={12} strokeWidth={1.5} aria-hidden="true" className="mt-1 shrink-0" />
              آدرس‌های واقعی هنوز اضافه نشده‌اند و به‌صورت TODO علامت خورده‌اند.
            </p>
          </div>
        </aside>

        <div className="md:col-span-8 md:col-start-5">
          <div className="border-t border-line">
            <div className="grid grid-cols-3 border-b border-line py-6">
              {project.facts.map((fact) => (
                <div key={fact.label}>
                  <p className="mono text-[22px] leading-none text-text">
                    {fact.value}
                  </p>
                  <p className="fa-label mt-2">{fact.label}</p>
                </div>
              ))}
            </div>
          </div>

          {project.sections.map((section, index) => (
            <Reveal key={section.label} delay={0.04}>
              <section
                id={`${project.slug}-${index + 1}`}
                className="scroll-mt-28 border-b border-line py-10"
              >
                <div className="flex items-baseline gap-4">
                  <span className="mono text-[11px] text-accent-ink">
                    {toFa(`0${index + 1}`)}
                  </span>
                  <h2 className="h2">{section.label}</h2>
                </div>
                <div className="mt-5 space-y-4 text-[15px] leading-[1.95] text-muted">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 24)} className="max-w-[62ch]">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            </Reveal>
          ))}

          <div className="mt-10 flex flex-col gap-4 border border-line p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="fa-label">پروژه‌ی بعدی</p>
              <p className="mt-1 text-[15px] text-text">{following.title}</p>
            </div>
            <Link
              to={`/works/${following.slug}`}
              className="group inline-flex items-center gap-2 text-[13px] text-muted transition-colors hover:text-accent-ink"
            >
              دیدن
              <ArrowLeft
                size={14}
                strokeWidth={1.5}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />
            </Link>
          </div>

          <Link
            to="/works"
            className="group mt-8 inline-flex items-center gap-2 text-[13px] text-muted transition-colors hover:text-accent-ink"
          >
            <ArrowUpLeft
              size={14}
              strokeWidth={1.5}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-y-0.5"
            />
            بازگشت به همه‌ی پروژه‌ها
          </Link>
        </div>
      </section>
    </>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProject(slug) : undefined;

  if (!project) {
    return (
      <Page
        title="پروژه پیدا نشد"
        description="این پروژه در فهرست نیست."
      >
        <section className="shell flex min-h-[60vh] flex-col justify-center py-20">
          <p className="mono text-[11px] text-muted">۴۰۴ — پروژه</p>
          <h1 className="h2 mt-4">این پروژه در فهرست نیست.</h1>
          <p className="lede mt-3">
            ممکن است آدرس عوض شده باشد یا پروژه هنوز منتشر نشده باشد.
          </p>
          <Link to="/works" className="btn mt-8 self-start">
            دیدن همه‌ی پروژه‌ها
          </Link>
        </section>
      </Page>
    );
  }

  return (
    <Page title={project.title} description={project.summary}>
      <Detail project={project} />
    </Page>
  );
}
