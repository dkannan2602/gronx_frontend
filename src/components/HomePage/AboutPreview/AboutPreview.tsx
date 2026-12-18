import type { ComponentType } from "react";
import Link from "next/link";
import {
  IconBriefcase,
  IconChevronRight,
  IconMapPin,
  IconShieldCheck,
  IconUserStar,
  IconWorldCheck,
} from "@tabler/icons-react";
import { FOCUS_MARKETS, PEOPLE_PILLARS, SITE_INFO } from "@/data/gronxData";

const PILLAR_ICONS: Record<
  string,
  ComponentType<{ className?: string; stroke?: number }>
> = {
  "Founder-Led": IconUserStar,
  "Senior Associates": IconBriefcase,
  "Operators, Not Advisors": IconShieldCheck,
  "Local Partners": IconWorldCheck,
};

export default function AboutPreview() {
  return (
    <section className="bg-white py-12 sm:py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center">
          {/* Left Column: Intro */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-teal-700 px-3.5 sm:px-4 py-1.5">
              <span className="w-2 h-2 rounded-full bg-white shrink-0" />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.1em] sm:tracking-[0.16em] text-white">
                Why Africa &amp; Who We Are
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-teal-950 leading-[1.18] tracking-tight">
              Built by People Who Have Grown Healthcare in Africa
            </h2>

            <p className="text-base text-black/75 leading-relaxed">
              {SITE_INFO.introParagraph}
            </p>

            <div className="rounded-2xl bg-teal-50/70 border border-teal-200/80 p-4 flex items-center gap-3.5">
              <div className="w-1.5 self-stretch rounded-full bg-teal-600 shrink-0" />
              <div>
                <p className="text-sm font-bold text-teal-950">
                  &ldquo;{SITE_INFO.founderNote}&rdquo;
                </p>
                <p className="text-xs text-black/70 mt-1">
                  — {SITE_INFO.contact.name}, {SITE_INFO.contact.role}
                </p>
              </div>
            </div>

            <div className="pt-1">
              <Link
                href="/about"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white shadow-xs hover:bg-teal-800 transition-colors"
              >
                Read Our Story &amp; Values
                <IconChevronRight className="w-4 h-4 text-white shrink-0" stroke={2.5} />
              </Link>
            </div>
          </div>

          {/* Right Column: The People Behind The Work */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl sm:rounded-3xl bg-teal-50/50 border border-teal-100 p-4 sm:p-6 lg:p-8 space-y-5 sm:space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-teal-200/60 pb-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-teal-700">
                    Operators, Not Just Advisors
                  </p>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-teal-950 tracking-tight mt-0.5">
                    The People Behind The Work
                  </h3>
                </div>
                <span className="self-start sm:self-center rounded-full bg-white border border-teal-200 px-3 py-1 text-xs font-semibold text-teal-800">
                  44 Countries Covered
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
                          <span className="inline-block rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-[11px] font-bold px-2.5 py-0.5">
                            {pillar.badge}
                          </span>
                        </div>
                        <h4 className="text-base sm:text-lg font-extrabold text-teal-950 uppercase tracking-tight">
                          {pillar.title}
                        </h4>
                        <p className="text-sm text-black/70 mt-2 leading-relaxed">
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

        {/* 12 Focus Markets Strip */}
        <div className="rounded-2xl bg-teal-950 text-white p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 shrink-0">
            <IconMapPin className="w-5 h-5 text-teal-300 shrink-0" stroke={2} />
            <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-white">
              Our 12 Focus Markets:
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {FOCUS_MARKETS.map((country) => (
              <span
                key={country}
                className="rounded-full bg-teal-900 border border-teal-700 px-3 py-1 text-xs font-semibold text-teal-50"
              >
                {country}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
