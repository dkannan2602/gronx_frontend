import type { ComponentType } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  IconActivityHeartbeat,
  IconAffiliate,
  IconArrowRight,
  IconAward,
  IconChartLine,
  IconChevronRight,
  IconCompass,
  IconPresentationAnalytics,
  IconRoute,
  IconSpeakerphone,
  IconTargetArrow,
  IconUsersGroup,
} from "@tabler/icons-react";
import {
  ADDITIONAL_SUPPORT,
  EIGHT_SERVICES,
  HOME_THREE_BLOCKS,
} from "@/data/gronxData";

const SERVICE_ICONS: Record<
  string,
  ComponentType<{ className?: string; stroke?: number }>
> = {
  diagnostic: IconActivityHeartbeat,
  "sales-team": IconUsersGroup,
  "route-to-market": IconRoute,
  "brand-portfolio": IconAward,
  "digital-marketing": IconSpeakerphone,
  "leadership-workshops": IconPresentationAnalytics,
  "market-entry": IconCompass,
  "growth-retainer": IconChartLine,
};

const SUPPORT_ICONS: Record<
  string,
  ComponentType<{ className?: string; stroke?: number }>
> = {
  "Route-to-Market": IconRoute,
  "Vendor & Partner Matchmaking": IconAffiliate,
  "Sales & Tender Planning": IconTargetArrow,
};

export default function ServicesPreview() {
  return (
    <section className="bg-teal-50/40 border-y border-teal-100 py-12 sm:py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-14">
        {/* Three Entry Blocks from Home Page PDF */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {HOME_THREE_BLOCKS.map((block) => (
            <Link
              key={block.id}
              href={block.href}
              className="group rounded-2xl bg-white border border-teal-200 p-6 shadow-xs hover:shadow-md hover:border-teal-400 transition-all flex flex-col justify-between"
            >
              <div>
                <h3 className="text-lg font-extrabold text-teal-950">
                  {block.title}
                </h3>
                <p className="text-sm text-black/70 mt-2 leading-relaxed">
                  {block.description}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-teal-700 group-hover:text-teal-900">
                {block.ctaLabel}
                <IconArrowRight className="w-4 h-4" stroke={2.2} />
              </span>
            </Link>
          ))}
        </div>

        {/* Top Executive Header + Visual Banner */}
        <div className="rounded-2xl sm:rounded-3xl bg-white border border-teal-100 p-5 sm:p-8 lg:p-10 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,58fr)_minmax(0,42fr)] gap-6 sm:gap-8 lg:gap-12 items-stretch">
            {/* Left Copy */}
            <div className="flex flex-col justify-between space-y-5 sm:space-y-6">
              <div className="space-y-3 sm:space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-teal-700 px-3.5 sm:px-4 py-1.5">
                  <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                  <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.1em] sm:tracking-[0.16em] text-white">
                    Our Services
                  </span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-teal-950 tracking-tight leading-[1.15]">
                  Practical Services That Turn Healthcare Distribution Into Growth
                </h2>
                <p className="text-sm sm:text-base text-black/70 leading-relaxed max-w-2xl">
                  Eight focused engagements—every service includes a clear scope,
                  named senior consultants, measurable milestones, and a written
                  deliverable.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-1">
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-6 py-3 text-sm font-semibold text-white shadow-xs hover:bg-teal-800 transition-colors"
                >
                  View Services, Problem Guide &amp; Pricing
                  <IconChevronRight className="w-4 h-4 text-white shrink-0" stroke={2.5} />
                </Link>
                <span className="text-center sm:text-left text-xs font-semibold uppercase tracking-wider text-teal-800">
                  8 Services &bull; Transparent USD Ranges
                </span>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:min-h-[240px] overflow-hidden rounded-2xl border border-teal-100 bg-teal-50/40 flex items-center justify-center">
              <Image
                src="/images/services-growth.jpg"
                alt="Pharmaceutical and healthcare strategy team reviewing growth roadmap"
                width={1024}
                height={1024}
                unoptimized
                className="w-full h-full object-contain block"
              />
            </div>
          </div>
        </div>

        {/* 8 Core Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {EIGHT_SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.id] ?? IconActivityHeartbeat;
            return (
              <Link
                key={service.id}
                href={`/services#${service.id}`}
                className="group rounded-2xl bg-white border border-teal-100 p-5 sm:p-6 shadow-xs hover:shadow-md hover:border-teal-300 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-base sm:text-lg font-extrabold text-teal-950 uppercase leading-snug">
                        {service.title}
                      </h3>
                      <p className="inline-block mt-1.5 rounded-full bg-teal-50 border border-teal-200/80 px-2.5 py-0.5 text-xs font-semibold text-teal-800">
                        {service.duration}
                      </p>
                    </div>
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 text-teal-700 group-hover:bg-teal-700 group-hover:text-white group-hover:border-teal-700 transition-colors shrink-0">
                      <Icon className="w-5 h-5" stroke={1.9} />
                    </span>
                  </div>

                  <p className="text-sm text-black/70 mt-4 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        {/* We Also Help With */}
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-teal-800">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-600" />
              Core Commercial Pillars
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {ADDITIONAL_SUPPORT.map((item) => {
              const Icon = SUPPORT_ICONS[item.title] ?? IconRoute;
              const isTealTinted = item.accent === "teal";
              return (
                <div
                  key={item.title}
                  className={`rounded-2xl p-6 border transition-all flex flex-col justify-between ${
                    isTealTinted
                      ? "bg-teal-50/80 border-teal-200 hover:border-teal-300"
                      : "bg-white border-teal-200 hover:border-teal-300"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-lg font-extrabold text-teal-950">
                        {item.title}
                      </h3>
                      <span
                        className={`inline-flex items-center justify-center w-10 h-10 rounded-xl shrink-0 border ${
                          isTealTinted
                            ? "bg-teal-100 border-teal-200 text-teal-800"
                            : "bg-teal-50 border-teal-200 text-teal-800"
                        }`}
                      >
                        <Icon className="w-5 h-5" stroke={1.9} />
                      </span>
                    </div>
                    <p className="text-sm text-black/70 mt-3 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
