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

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,60fr)_minmax(0,40fr)] gap-8 sm:gap-10 lg:gap-12 items-stretch">
          {/* Left Executive Content (60%) */}
          <div className="w-full space-y-5 sm:space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 border border-teal-200 px-3.5 sm:px-4 py-1.5 max-w-full">
              <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.1em] sm:tracking-[0.16em] text-teal-800">
                {SITE_INFO.subtitle}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-slate-900 leading-[1.12]">
              Strategic Growth for{" "}
              <span className="text-teal-800">Healthcare &amp; Pharma</span>{" "}
              Brands.
              <span className="block mt-2 text-xl sm:text-3xl lg:text-4xl font-bold text-slate-800">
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
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 pt-5 sm:pt-6 border-t border-teal-100">
              <div className="flex sm:block items-baseline justify-between gap-2">
                <p className="text-2xl sm:text-3xl font-extrabold text-teal-800">
                  15–20<span className="text-amber-500">+</span>
                </p>
                <p className="text-xs sm:text-sm text-slate-600 sm:mt-1 text-right sm:text-left">
                  Years Hands-On Pharma Experience
                </p>
              </div>
              <div className="flex sm:block items-baseline justify-between gap-2">
                <p className="text-2xl sm:text-3xl font-extrabold text-teal-800">
                  Founder<span className="text-amber-500">-Led</span>
                </p>
                <p className="text-xs sm:text-sm text-slate-600 sm:mt-1 text-right sm:text-left">
                  Direct Senior Accountability
                </p>
              </div>
              <div className="flex sm:block items-baseline justify-between gap-2">
                <p className="text-2xl sm:text-3xl font-extrabold text-teal-800">
                  4<span className="text-amber-500">-Step</span>
                </p>
                <p className="text-xs sm:text-sm text-slate-600 sm:mt-1 text-right sm:text-left">
                  Diagnose, Plan, Build &amp; Sustain
                </p>
              </div>
            </div>
          </div>

          {/* Right Professional Visual (40%) */}
          <div className="w-full flex flex-col">
            <div className="flex-1 flex flex-col gap-4 h-full">
              <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:flex-1 lg:min-h-70 overflow-hidden rounded-2xl sm:rounded-3xl border border-teal-100 shadow-lg bg-teal-50/40 flex items-center justify-center">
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
