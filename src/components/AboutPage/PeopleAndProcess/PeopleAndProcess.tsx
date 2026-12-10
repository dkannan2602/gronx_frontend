import type { ComponentType } from "react";
import {
  IconBriefcase,
  IconSchool,
  IconUserStar,
  IconWorldCheck,
} from "@tabler/icons-react";
import { PEOPLE_PILLARS, PROCESS_STEPS } from "@/data/gronxData";

const PILLAR_ICONS: Record<
  string,
  ComponentType<{ className?: string; stroke?: number }>
> = {
  "Founder-Led": IconUserStar,
  "Senior Associates": IconBriefcase,
  "Industry Leaders": IconSchool,
  "Local Partners": IconWorldCheck,
};

export default function PeopleAndProcess() {
  return (
    <div className="bg-teal-950 text-white">
      {/* The People Behind The Work */}
      <section className="py-12 sm:py-16 lg:py-20 bg-teal-950 border-b border-teal-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-teal-200">
              <span className="text-amber-600 font-black">&gt;</span> How We Do
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white uppercase tracking-tight">
              The People{" "}
              <span className="text-amber-600">Behind The Work</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {PEOPLE_PILLARS.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.title] ?? IconUserStar;
              return (
                <div
                  key={pillar.title}
                  className="group rounded-2xl bg-teal-900/60 border border-teal-800 p-5 sm:p-7 hover:border-amber-600/80 transition-colors"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3.5 sm:mb-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-teal-950 border border-teal-700 text-amber-600 group-hover:bg-amber-600 group-hover:text-white group-hover:border-amber-600 transition-colors shrink-0">
                        <Icon className="w-5 h-5" stroke={1.9} />
                      </span>
                      <h3 className="text-lg sm:text-xl font-extrabold text-white uppercase">
                        {pillar.title}
                      </h3>
                    </div>
                    <span className="rounded-full bg-amber-600/20 border border-amber-600/50 text-amber-500 text-xs font-bold px-3 py-1 shrink-0">
                      {pillar.badge}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base text-teal-100 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our 4-Step Process */}
      <section className="py-12 sm:py-16 lg:py-20 bg-teal-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-teal-200">
              <span className="text-amber-600 font-black">&gt;</span> How We Work
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white uppercase tracking-tight">
              Our <span className="text-amber-600">4-Step Process</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-teal-900/60 border border-teal-800 p-5 sm:p-6 flex flex-col items-start hover:border-amber-600/80 transition-colors"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-amber-600 text-white font-extrabold text-sm ring-4 ring-amber-600/20 mb-4">
                  {item.step}
                </span>
                <h3 className="text-lg font-extrabold text-white uppercase">
                  {item.title}
                </h3>
                <p className="text-sm text-teal-100 mt-2 leading-relaxed">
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
