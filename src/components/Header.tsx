import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { EASE } from "@/components/Reveal";
import { LINKS } from "@/data/projects";
import { lockScroll } from "@/lib/scroll";
import { cx, toFa } from "@/lib/utils";

const NAV = [
  { to: "/", label: "خانه", match: (path: string) => path === "/" },
  {
    to: "/works",
    label: "نمونه‌کارها",
    match: (path: string) => path.startsWith("/works"),
  },
  { to: "/about", label: "درباره", match: (path: string) => path === "/about" },
  { to: "/contact", label: "تماس", match: (path: string) => path === "/contact" },
];

export function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    lockScroll(open);

    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      lockScroll(false);
    };
  }, [open]);

  useEffect(() => {
    return () => lockScroll(false);
  }, []);

  return (
    <>
      <header
        className={cx(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
          scrolled || open
            ? "border-b border-line bg-bg/95"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="shell flex h-16 items-center justify-between gap-6">
          <Link
            to="/"
            aria-label="خانه"
            className="group flex items-center gap-3"
            onClick={() => setOpen(false)}
          >
            <span className="mono flex h-8 w-8 items-center justify-center border border-line-strong text-[12px] tracking-[0.06em] text-text transition-colors duration-200 group-hover:border-accent group-hover:text-accent-ink">
              JR
            </span>
            <span className="fa-label hidden text-[12px] text-muted transition-colors group-hover:text-text sm:block">
              رادمان
            </span>
          </Link>

          <nav aria-label="ناوبری اصلی" className="hidden items-center gap-8 md:flex">
            {NAV.map((item) => {
              const active = item.match(pathname);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? "page" : undefined}
                  className={cx(
                    "relative py-2 text-[14px] transition-colors duration-200",
                    active ? "text-text" : "text-muted hover:text-text",
                  )}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={cx(
                      "absolute inset-x-0 -bottom-px h-[2px] origin-right bg-accent transition-transform duration-300",
                      active ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "بستن منو" : "باز کردن منو"}
            className="flex h-11 w-11 items-center justify-center border border-line text-text transition-colors hover:border-accent hover:text-accent-ink md:hidden"
          >
            {open ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col justify-between bg-bg pt-24 pb-10 md:hidden"
            initial={reduce ? { opacity: 0 } : { opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.035]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
                backgroundSize: "64px 64px",
              }}
            />

            <nav aria-label="ناوبری موبایل" className="shell relative">
              <ul className="flex flex-col">
                {NAV.map((item, index) => {
                  const active = item.match(pathname);
                  return (
                    <motion.li
                      key={item.to}
                      initial={reduce ? false : { opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.5,
                        delay: reduce ? 0 : 0.08 + index * 0.06,
                        ease: EASE,
                      }}
                      className="border-b border-line"
                    >
                      <Link
                        to={item.to}
                        onClick={() => setOpen(false)}
                        className="flex items-baseline justify-between py-5"
                      >
                        <span
                          className={cx(
                            "text-[28px] font-medium",
                            active ? "text-text" : "text-muted",
                          )}
                        >
                          {item.label}
                        </span>
                        <span
                          className={cx(
                            "mono text-[11px]",
                            active ? "text-accent-ink" : "text-muted/60",
                          )}
                        >
                          {toFa(`0${index + 1}`)}
                        </span>
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <div className="shell relative flex items-end justify-between gap-6">
              <div>
                <p className="label mb-2">تماس</p>
                <a href={`mailto:${LINKS.email}`} className="link text-[14px]" dir="ltr">
                  {LINKS.email}
                </a>
              </div>
              <span className="mono text-[11px] text-muted" dir="ltr">
                TEHRAN — REMOTE OK
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
