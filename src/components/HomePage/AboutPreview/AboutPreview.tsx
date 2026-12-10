import type { ComponentType } from "react";
import Link from "next/link";
import {
  IconBriefcase,
  IconChevronRight,
  IconSchool,
  IconUserStar,
  IconWorldCheck,
} from "@tabler/icons-react";
import { PEOPLE_PILLARS, SITE_INFO } from "@/data/gronxData";

const PILLAR_ICONS: Record<
  string,
  ComponentType<{ className?: string; stroke?: number }>
> = {
  "Founder-Led": IconUserStar,
  "Senior Associates": IconBriefcase,
  "Industry Leaders": IconSchool,
  "Local Partners": IconWorldCheck,
};

export default function AboutPreview() {
  return (
    <section className="bg-white py-12 sm:py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center">
          {/* Left Column: About Us */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 border border-teal-200 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-teal-800">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
              About Us
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-[1.18] tracking-tight">
              Fixing What&apos;s Holding Back{" "}
              <span className="text-teal-800">Pharma &amp; Healthcare</span>{" "}
              Sales
            </h2>

            <p className="text-base text-slate-600 leading-relaxed">
              {SITE_INFO.aboutSummary}
            </p>

            <div className="rounded-2xl bg-amber-50/70 border border-amber-200/80 p-4 flex items-center gap-3.5">
              <div className="w-1.5 self-stretch rounded-full bg-amber-500 shrink-0" />
              <div>
                <p className="text-sm font-bold text-teal-950">
                  &ldquo;{SITE_INFO.tagline}&rdquo;
                </p>
                <p className="text-xs text-slate-600 mt-0.5">
                  Hands-on execution followed by ongoing monthly governance.
                </p>
              </div>
            </div>

            <div className="pt-1">
              <Link
                href="/about"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white shadow-xs hover:bg-teal-800 transition-colors"
              >
                Meet the people behind the work
                <IconChevronRight className="w-4 h-4 text-amber-300" stroke={2.5} />
              </Link>
            </div>
          </div>

          {/* Right Column: The People Behind The Work */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl sm:rounded-3xl bg-teal-50/50 border border-teal-100 p-4 sm:p-6 lg:p-8 space-y-5 sm:space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-teal-200/60 pb-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-amber-600">
                    How We Do
                  </p>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-teal-950 tracking-tight mt-0.5">
                    The People Behind The Work
                  </h3>
                </div>
                <span className="self-start sm:self-center rounded-full bg-white border border-teal-200 px-3 py-1 text-xs font-semibold text-teal-800">
                  4 Core Pillars
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {PEOPLE_PILLARS.map((pillar) => {
                  const Icon = PILLAR_ICONS[pillar.title] ?? IconUserStar;
                  return (
                    <div
                      key={pillar.title}
                      className="group rounded-2xl bg-white border border-teal-100 p-6 shadow-xs hover:shadow-md hover:border-teal-300 transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2.5 flex-wrap mb-4">
                          <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-teal-50 border border-teal-200 text-teal-700 group-hover:bg-teal-700 group-hover:text-white group-hover:border-teal-700 transition-colors shrink-0">
                            <Icon className="w-5 h-5" stroke={1.9} />
                          </div>
                          <span className="inline-block rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-bold px-2.5 py-0.5">
                            {pillar.badge}
                          </span>
                        </div>
                        <h4 className="text-base sm:text-lg font-extrabold text-teal-950 uppercase tracking-tight">
                          {pillar.title}
                        </h4>
                        <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
