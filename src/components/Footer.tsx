import { Link } from "react-router-dom";
import { ArrowUp, Github } from "lucide-react";
import { LINKS } from "@/data/projects";
import { scrollToTop } from "@/lib/scroll";
import { persianYear } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="shell py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" className="mono inline-flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center border border-line-strong text-[12px]">
                JR
              </span>
              <span className="fa-label text-[12px] text-muted">رادمان</span>
            </Link>
            <p className="mt-5 max-w-[34ch] text-[13px] leading-[1.9] text-muted">
              طراح و توسعه‌دهنده‌ی وب، پایتون و کمی امنیت. تهران.
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="label mb-3">تماس</p>
            <ul className="space-y-2 text-[14px]">
              <li>
                <a className="link" href={`mailto:${LINKS.email}`} dir="ltr">
                  {LINKS.email}
                </a>
              </li>
              <li>
                <a
                  className="link inline-flex items-center gap-2"
                  href={LINKS.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  dir="ltr"
                >
                  <Github size={14} strokeWidth={1.5} aria-hidden="true" />
                  Smiley-Jester
                </a>
              </li>
            </ul>
          </div>

          <div className="flex items-start justify-start md:col-span-3 md:justify-end">
            <button
              type="button"
              onClick={() => scrollToTop(false)}
              className="group inline-flex items-center gap-2 border-b border-transparent pb-1 text-[13px] text-muted transition-colors hover:border-accent hover:text-accent-ink"
            >
              بازگشت به بالا
              <ArrowUp
                size={14}
                strokeWidth={1.5}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-y-0.5"
              />
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6">
          <p className="mono text-[11px] text-muted/70">
            © {persianYear()} — رادمان
          </p>
          <p className="mono text-[11px] tracking-[0.08em] text-muted/60" dir="ltr">
            DESIGNED &amp; BUILT IN TEHRAN
          </p>
        </div>
      </div>
    </footer>
  );
}
