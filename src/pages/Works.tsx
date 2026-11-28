import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Page } from "@/components/Page";
import { Reveal } from "@/components/Reveal";
import { ProjectCard } from "@/components/ProjectCard";
import { CATEGORIES, projects, type Category } from "@/data/projects";
import { cx, toFa } from "@/lib/utils";

type Filter = "همه" | Category;

const FILTERS: Filter[] = ["همه", ...CATEGORIES];

export default function Works() {
  const [params, setParams] = useSearchParams();
  const reduce = useReducedMotion();

  const raw = params.get("cat");
  const active: Filter = FILTERS.includes(raw as Filter) ? (raw as Filter) : "همه";

  const visible = useMemo(
    () =>
      active === "همه"
        ? projects
        : projects.filter((project) => project.categories.includes(active)),
    [active],
  );

  const countFor = (filter: Filter) =>
    filter === "همه"
      ? projects.length
      : projects.filter((project) => project.categories.includes(filter)).length;

  return (
    <Page
      title="نمونه‌کارها"
      description="فهرست پروژه‌های رادمان در وب، پایتون، امنیت و ابزار؛ با جزئیات مسئله، رویکرد و نتیجه."
    >
      <section className="shell pt-16 pb-10 md:pt-24">
        <Reveal>
          <p className="mono text-[11px] tracking-[0.06em] text-muted">
            <span className="text-accent-ink">۰۲</span>
            <span aria-hidden="true"> — </span>
            نمونه‌کارها
          </p>
          <div className="mt-6 grid gap-6 md:grid-cols-12">
            <h1 className="display md:col-span-7">همه‌ی پروژه‌ها</h1>
            <p className="lede self-end text-[14px] md:col-span-4 md:col-start-9">
              هفت پروژه؛ از نقشه‌ی راه امنیت تا یک ربات کوچک تلگرام. هر کدام یک صفحه‌ی
              جدا دارند با مسئله، رویکرد و نتیجه.
            </p>
          </div>
        </Reveal>
      </section>

      <div className="shell">
        <div className="flex flex-wrap items-center justify-between gap-4 border-y border-line py-4">
          <div
            role="group"
            aria-label="فیلتر دسته‌بندی"
            className="flex flex-wrap items-center gap-x-6 gap-y-3"
          >
            {FILTERS.map((filter) => {
              const isActive = filter === active;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => {
                    if (filter === "همه") setParams({}, { replace: true });
                    else setParams({ cat: filter }, { replace: true });
                  }}
                  className={cx(
                    "group relative pb-1 text-[13px] transition-colors duration-200",
                    isActive ? "text-text" : "text-muted hover:text-text",
                  )}
                >
                  {filter}
                  <span className="mono ms-1.5 text-[10px] text-muted/60">
                    {toFa(countFor(filter))}
                  </span>
                  <span
                    aria-hidden="true"
                    className={cx(
                      "absolute inset-x-0 -bottom-[17px] h-[2px] bg-accent transition-transform duration-300",
                      isActive ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </button>
              );
            })}
          </div>

          <p className="mono text-[11px] text-muted/70" aria-live="polite">
            {toFa(visible.length)} پروژه
          </p>
        </div>
      </div>

      <section className="shell py-10 md:py-14">
        <motion.div layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project, index) => (
              <motion.div
                key={project.slug}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className={index % 2 === 1 ? "md:mt-14" : ""}
              >
                <ProjectCard project={project} index={index} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>
    </Page>
  );
}
