import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";
import { PROCESS_STEPS } from "@/data/gronxData";

export default function ProcessPreview() {
  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-14">
        {/* Process Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-teal-800">
            <span className="text-amber-500 font-black">&gt;</span> How We Work
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-amber-600 uppercase tracking-tight">
            Our 4-Step Process
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            A clear, structured engagement model designed to diagnose bottlenecks,
            align KPIs, build capability, and sustain commercial momentum.
          </p>
        </div>

        {/* 4 Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="relative rounded-2xl bg-teal-50/50 border border-teal-100 p-6 text-center flex flex-col items-center hover:border-teal-300 transition-colors"
            >
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-teal-700 text-white font-extrabold text-sm shadow-sm ring-4 ring-amber-100 mb-4">
                {item.step}
              </span>
              <h3 className="text-xl font-extrabold text-teal-900 uppercase tracking-tight">
                {item.title}
              </h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="rounded-2xl sm:rounded-3xl bg-gradient-to-r from-teal-800 to-teal-900 p-6 sm:p-10 lg:p-12 text-white flex flex-col lg:flex-row items-center justify-between gap-6 shadow-md">
          <div className="space-y-2 text-center lg:text-left">
            <p className="text-xs font-bold uppercase tracking-widest text-amber-400">
              Powering Your Growth
            </p>
            <h3 className="text-2xl sm:text-3xl font-extrabold">
              Ready to build a stronger healthcare brand?
            </h3>
            <p className="text-sm sm:text-base text-teal-100 max-w-xl">
              Connect directly with our Managing Director to schedule a Business
              Health Diagnostic for your pharma or healthcare organization.
            </p>
          </div>
          <Link
            href="/contact"
            className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-7 py-3.5 text-base font-bold text-slate-950 hover:bg-amber-400 transition-colors shadow-sm"
          >
            Schedule a Call
            <IconArrowRight className="w-4 h-4" stroke={2.5} />
          </Link>
        </div>
      </div>
    </section>
  );
}
