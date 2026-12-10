import type { ComponentType } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  IconActivityHeartbeat,
  IconAffiliate,
  IconAward,
  IconChartLine,
  IconChevronRight,
  IconPresentationAnalytics,
  IconRoute,
  IconSpeakerphone,
  IconTargetArrow,
  IconUsersGroup,
} from "@tabler/icons-react";
import { ADDITIONAL_SUPPORT, SIX_WAYS_SERVICES } from "@/data/gronxData";

const SERVICE_ICONS: Record<
  string,
  ComponentType<{ className?: string; stroke?: number }>
> = {
  diagnostic: IconActivityHeartbeat,
  "sales-team": IconUsersGroup,
  "digital-marketing": IconSpeakerphone,
  "leadership-workshops": IconPresentationAnalytics,
  "brand-portfolio": IconAward,
  "growth-retainer": IconChartLine,
};

const SUPPORT_ICONS: Record<
  string,
  ComponentType<{ className?: string; stroke?: number }>
> = {
  "Route-to-Market": IconRoute,
  "Vendor Matchmaking": IconAffiliate,
  "Sales Planning": IconTargetArrow,
};

export default function ServicesPreview() {
  return (
    <section className="bg-teal-50/40 border-y border-teal-100 py-12 sm:py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-14">
        {/* Top Executive Header + Visual Banner */}
        <div className="rounded-2xl sm:rounded-3xl bg-white border border-teal-100 p-5 sm:p-8 lg:p-10 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,58fr)_minmax(0,42fr)] gap-6 sm:gap-8 lg:gap-12 items-stretch">
            {/* Left Copy */}
            <div className="flex flex-col justify-between space-y-5 sm:space-y-6">
              <div className="space-y-3 sm:space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 border border-teal-200 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-teal-800">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  What We Do
                </div>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
                  <span className="text-amber-600">Six Ways</span> We Help Your
                  Healthcare Brand Grow
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                  From a comprehensive Business Health Diagnostic to field force
                  enablement, brand positioning, and monthly leadership
                  dashboards—every program is built to unlock measurable
                  commercial momentum.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-1">
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-6 py-3 text-sm font-semibold text-white shadow-xs hover:bg-teal-800 transition-colors"
                >
                  View Full Service Details
                  <IconChevronRight className="w-4 h-4 text-amber-300" stroke={2.5} />
                </Link>
                <span className="text-center sm:text-left text-xs font-semibold uppercase tracking-wider text-teal-800">
                  6 Core Programs &bull; 3 Specialized Capabilities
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

        {/* 6 Core Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {SIX_WAYS_SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.id] ?? IconActivityHeartbeat;
            return (
              <Link
                key={service.id}
                href={`/services#${service.id}`}
                className="group rounded-2xl bg-white border border-teal-100 p-6 shadow-xs hover:shadow-md hover:border-teal-300 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-extrabold text-teal-950 uppercase leading-snug">
                        {service.title}
                      </h3>
                      <p className="inline-block mt-1.5 rounded-full bg-amber-50 border border-amber-200/80 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
                        {service.subtitle}
                      </p>
                    </div>
                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-teal-50 border border-teal-200 text-teal-700 group-hover:bg-teal-700 group-hover:text-white group-hover:border-teal-700 transition-colors shrink-0">
                      <Icon className="w-5 h-5" stroke={1.9} />
                    </span>
                  </div>

                  <p className="text-sm text-slate-600 mt-4 leading-relaxed">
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
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
              We Also Help With
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {ADDITIONAL_SUPPORT.map((item) => {
              const Icon = SUPPORT_ICONS[item.title] ?? IconRoute;
              const isAmber = item.accent === "amber";
              return (
                <div
                  key={item.title}
                  className={`rounded-2xl p-6 border transition-all flex flex-col justify-between ${
                    isAmber
                      ? "bg-amber-50/80 border-amber-200 hover:border-amber-300"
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
                          isAmber
                            ? "bg-amber-100 border-amber-200 text-amber-800"
                            : "bg-teal-50 border-teal-200 text-teal-800"
                        }`}
                      >
                        <Icon className="w-5 h-5" stroke={1.9} />
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 mt-3 leading-relaxed">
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
