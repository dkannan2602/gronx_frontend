import type { ComponentType } from "react";
import {
  IconBriefcase,
  IconCheck,
  IconShieldCheck,
  IconUserStar,
  IconWorldCheck,
} from "@tabler/icons-react";
import {
  COMPANY_VALUES,
  INDUSTRIES_SERVED,
  PEOPLE_PILLARS,
  PROCESS_STEPS,
} from "@/data/gronxData";

const PILLAR_ICONS: Record<
  string,
  ComponentType<{ className?: string; stroke?: number }>
> = {
  "Founder-Led": IconUserStar,
  "Senior Associates": IconBriefcase,
  "Operators, Not Advisors": IconShieldCheck,
  "Local Partners": IconWorldCheck,
};

export default function PeopleAndProcess() {
  return (
    <div className="bg-white text-black">
      {/* The People Behind The Work */}
      <section
        id="why-gronx"
        className="scroll-mt-24 py-12 sm:py-16 lg:py-20 bg-teal-50/40 border-b border-teal-100"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-teal-700 px-3.5 sm:px-4 py-1.5">
              <span className="w-2 h-2 rounded-full bg-white shrink-0" />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.1em] sm:tracking-[0.16em] text-white">
                What Makes Us Different
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-teal-950 uppercase tracking-tight">
              Operators, Not Just Advisors
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {PEOPLE_PILLARS.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.title] ?? IconUserStar;
              return (
                <div
                  key={pillar.title}
                  className="group rounded-2xl bg-white border border-teal-100 p-5 sm:p-7 shadow-xs hover:shadow-md hover:border-teal-300 transition-all"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3.5 sm:mb-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-teal-50 border border-teal-200 text-teal-700 group-hover:bg-teal-700 group-hover:text-white group-hover:border-teal-700 transition-colors shrink-0">
                        <Icon className="w-5 h-5" stroke={1.9} />
                      </span>
                      <h3 className="text-lg sm:text-xl font-extrabold text-teal-950 uppercase">
                        {pillar.title}
                      </h3>
                    </div>
                    <span className="rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold px-3 py-1 shrink-0">
                      {pillar.badge}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base text-black/70 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Values & Industries We Serve */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white border-b border-teal-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
          {/* Our Values */}
          <div className="space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-teal-700 px-3.5 sm:px-4 py-1.5">
                <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.1em] sm:tracking-[0.16em] text-white">
                  How We Conduct Business
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-teal-950 uppercase tracking-tight">
                Our 5 Core Values
              </h2>
            </div>

            <div className="space-y-3">
              {COMPANY_VALUES.map((val) => (
                <div
                  key={val.title}
                  className="rounded-2xl bg-teal-50/50 border border-teal-100 p-4 sm:p-5 flex items-start gap-3.5"
                >
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-teal-700 text-white shrink-0 mt-0.5">
                    <IconCheck className="w-4 h-4" stroke={2.5} />
                  </span>
                  <div>
                    <h3 className="text-base font-extrabold text-teal-950">
                      {val.title}
                    </h3>
                    <p className="text-sm text-black/70 mt-1 leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Industries We Serve */}
          <div className="space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-teal-700 px-3.5 sm:px-4 py-1.5">
                <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.1em] sm:tracking-[0.16em] text-white">
                  Focused On Healthcare
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-teal-950 uppercase tracking-tight">
                Industries We Serve
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {INDUSTRIES_SERVED.map((ind) => (
                <div
                  key={ind.title}
                  className="rounded-2xl bg-teal-50/50 border border-teal-100 p-5 space-y-2 hover:border-teal-300 transition-colors"
                >
                  <h3 className="text-lg font-extrabold text-teal-800">
                    {ind.title}
                  </h3>
                  <p className="text-sm text-black/70 leading-relaxed">
                    {ind.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our 4-Step Process */}
      <section className="py-12 sm:py-16 lg:py-20 bg-teal-50/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-teal-700 px-3.5 sm:px-4 py-1.5">
              <span className="w-2 h-2 rounded-full bg-white shrink-0" />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.1em] sm:tracking-[0.16em] text-white">
                How We Work
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-teal-950 uppercase tracking-tight">
              Our 4-Step Process
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-white border border-teal-100 p-5 sm:p-6 flex flex-col items-start shadow-xs hover:border-teal-300 transition-colors"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-teal-700 text-white font-extrabold text-sm ring-4 ring-teal-100 mb-4">
                  {item.step}
                </span>
                <h3 className="text-lg font-extrabold text-teal-950 uppercase">
                  {item.title}
                </h3>
                <p className="text-sm text-black/70 mt-2 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
