import Image from "next/image";
import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";
import { PROOF_METRICS, SITE_INFO } from "@/data/gronxData";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white border-b border-teal-100">
      {/* Subtle light teal ambient accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 w-md h-112 rounded-full bg-teal-50/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-teal-50/60 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,60fr)_minmax(0,40fr)] gap-8 sm:gap-10 lg:gap-12 items-stretch">
          {/* Left Executive Content (60%) */}
          <div className="w-full space-y-5 sm:space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-teal-700 px-3.5 sm:px-4 py-1.5 max-w-full">
              <span className="w-2 h-2 rounded-full bg-white shrink-0" />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.1em] sm:tracking-[0.16em] text-white">
                {SITE_INFO.subtitle}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.2rem] font-extrabold tracking-tight text-teal-950 leading-[1.14]">
              {SITE_INFO.heroHeadline}
            </h1>

            <p className="text-base sm:text-lg text-black/70 leading-relaxed max-w-2xl">
              {SITE_INFO.heroSubheadline}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 pt-1">
              <Link
                href="/enter-africa"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-teal-700 px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-sm hover:bg-teal-800 transition-colors"
              >
                Enter Africa
                <IconArrowRight className="w-4 h-4 text-white shrink-0" stroke={2.5} />
              </Link>
              <Link
                href="/grow-africa"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-teal-50 border border-teal-700 px-6 py-3.5 text-sm sm:text-base font-semibold text-teal-900 hover:bg-teal-100 transition-colors"
              >
                Grow in Africa
              </Link>
            </div>

            {/* Proof Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 pt-5 sm:pt-6 border-t border-teal-100">
              {PROOF_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="flex sm:block items-baseline justify-between gap-2"
                >
                  <p className="text-2xl sm:text-3xl font-extrabold text-teal-800">
                    {metric.value}{" "}
                    <span className="text-lg sm:text-xl font-bold">
                      {metric.suffix}
                    </span>
                  </p>
                  <p className="text-xs sm:text-sm text-black/70 sm:mt-1 text-right sm:text-left">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Professional Visual (40%) */}
          <div className="w-full flex flex-col">
            <div className="flex-1 flex flex-col gap-4 h-full">
              <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:flex-1 lg:min-h-70 overflow-hidden rounded-2xl sm:rounded-3xl border border-teal-100 shadow-lg bg-teal-50/40 flex items-center justify-center">
                <Image
                  src="/images/hero-healthcare-v2.jpg"
                  alt="Healthcare and pharmaceutical executives reviewing African commercial growth strategy"
                  width={1024}
                  height={1024}
                  priority
                  unoptimized
                  className="w-full h-full object-cover block"
                />
              </div>

              {/* Executive Highlight Card */}
              <div className="shrink-0 rounded-2xl bg-white border border-teal-100 p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="border-l-4 border-teal-600 pl-3">
                  <p className="text-sm font-extrabold text-teal-950">
                    &ldquo;{SITE_INFO.tagline}&rdquo;
                  </p>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-700 mt-0.5">
                    {SITE_INFO.bottomBanner}
                  </p>
                </div>
                <span className="self-start sm:self-center shrink-0 inline-flex items-center gap-1.5 rounded-full bg-teal-50 border border-teal-200 px-2.5 py-0.5 text-[11px] font-bold text-teal-800">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-600" />
                  20+ Yrs Africa · 44 Countries
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
