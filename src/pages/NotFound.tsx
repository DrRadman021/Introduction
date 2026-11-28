import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Page } from "@/components/Page";
import { Reveal } from "@/components/Reveal";

export default function NotFound() {
  return (
    <Page
      title="صفحه پیدا نشد"
      description="این صفحه وجود ندارد. بازگشت به خانه یا فهرست نمونه‌کارها."
    >
      <section className="shell flex min-h-[calc(100svh-4rem)] flex-col justify-center py-24">
        <Reveal>
          <p className="mono text-[11px] tracking-[0.06em] text-muted">
            <span className="text-accent-ink">۴۰۴</span>
            <span aria-hidden="true"> — </span>
            خطا
          </p>

          <div className="mt-8 grid gap-8 md:grid-cols-12">
            <div className="md:col-span-8">
              <h1 className="display">
                این صفحه
                <br />
                وجود ندارد.
              </h1>
              <p className="lede mt-6 max-w-[48ch]">
                آدرس اشتباه است یا صفحه جابه‌جا شده. از اینجا می‌شود برگشت.
              </p>

              <div className="mt-10 flex flex-wrap gap-3">
                <Link to="/" className="btn btn-primary">
                  خانه
                  <ArrowLeft size={15} strokeWidth={1.5} aria-hidden="true" />
                </Link>
                <Link to="/works" className="btn">
                  نمونه‌کارها
                </Link>
                <Link to="/contact" className="btn btn-ghost">
                  تماس
                </Link>
              </div>
            </div>

            <div className="md:col-span-3 md:col-start-10">
              <p className="mono text-[120px] leading-none text-text/[0.06]">404</p>
            </div>
          </div>
        </Reveal>
      </section>
    </Page>
  );
}
