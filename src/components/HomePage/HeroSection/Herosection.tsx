import Image from "next/image";
import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";
import { SITE_INFO } from "@/data/gronxData";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white border-b border-teal-100">
      {/* Subtle light teal & amber ambient accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 w-md h-112 rounded-full bg-teal-50/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-amber-50/70 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,60fr)_minmax(0,40fr)] gap-10 lg:gap-12 items-stretch">
          {/* Left Executive Content (60%) */}
          <div className="w-full space-y-6">
            <div className="inline-flex items-center gap-2.5 rounded-full bg-teal-50 border border-teal-200 px-4 py-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-teal-800">
                {SITE_INFO.subtitle}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-slate-900 leading-[1.1]">
              Strategic Growth for{" "}
              <span className="text-teal-800">Healthcare &amp; Pharma</span>{" "}
              Brands.
              <span className="block mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-800">
                Built to{" "}
                <span className="text-amber-600 underline decoration-amber-300 decoration-4 underline-offset-4">
                  Scale Sustainably.
                </span>
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              We partner with pharmaceutical and healthcare leaders to resolve
              commercial bottlenecks across portfolio strategy, field force
              execution, brand positioning, and market access—then stay on to
              make growth measurable and lasting.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-teal-700 px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-sm hover:bg-teal-800 transition-colors"
              >
                Schedule a Diagnostic
                <IconArrowRight className="w-4 h-4 text-amber-300 shrink-0" stroke={2.5} />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-amber-50 border border-amber-200 px-7 py-3.5 text-sm sm:text-base font-semibold text-amber-900 hover:bg-amber-100 transition-colors"
              >
                Explore Our 6 Services
              </Link>
            </div>

            {/* Key Executive Metrics */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-teal-100">
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-teal-800">
                  15–20<span className="text-amber-500">+</span>
                </p>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Years Hands-On Pharma Experience
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-teal-800">
                  Founder<span className="text-amber-500">-Led</span>
                </p>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Direct Senior Accountability
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-teal-800">
                  4<span className="text-amber-500">-Step</span>
                </p>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Diagnose, Plan, Build &amp; Sustain
                </p>
              </div>
            </div>
          </div>

          {/* Right Professional Visual (40%) */}
          <div className="w-full flex flex-col">
            <div className="flex-1 flex flex-col gap-4 h-full">
              <div className="relative w-full flex-1 min-h-70 overflow-hidden rounded-3xl border border-teal-100 shadow-lg bg-teal-50/40 flex items-center justify-center">
                <Image
                  src="/images/hero-healthcare-v2.jpg"
                  alt="Healthcare and pharmaceutical executives reviewing commercial growth strategy"
                  width={1024}
                  height={1024}
                  priority
                  unoptimized
                  className="w-full h-full object-cover block"
                />
              </div>

              {/* Executive Highlight Card */}
              <div className="shrink-0 rounded-2xl bg-white border border-teal-100 p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="border-l-4 border-amber-500 pl-3">
                  <p className="text-sm font-extrabold text-teal-950">
                    &ldquo;{SITE_INFO.tagline}&rdquo;
                  </p>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-700 mt-0.5">
                    {SITE_INFO.bottomBanner}
                  </p>
                </div>
                <span className="self-start sm:self-center shrink-0 inline-flex items-center gap-1.5 rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  {SITE_INFO.poweringLine}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
