import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";
import { PROCESS_STEPS } from "@/data/gronxData";

export default function ProcessPreview() {
  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-14">
        {/* Process Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-teal-700 px-3.5 sm:px-4 py-1.5">
            <span className="w-2 h-2 rounded-full bg-white shrink-0" />
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.1em] sm:tracking-[0.16em] text-white">
              How An Engagement Runs
            </span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-teal-950 uppercase tracking-tight">
            Clear Process. Clear Cost. No Surprises.
          </h2>
          <p className="text-sm sm:text-base text-black/70">
            From a free 30-minute discovery call to a 2–3 week Business Health
            Diagnostic, fixed-scope delivery, and monthly review routines.
          </p>
        </div>

        {/* 4 Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="relative rounded-2xl bg-teal-50/50 border border-teal-100 p-6 text-center flex flex-col items-center hover:border-teal-300 transition-colors"
            >
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-teal-700 text-white font-extrabold text-sm shadow-sm ring-4 ring-teal-100 mb-4">
                {item.step}
              </span>
              <h3 className="text-lg sm:text-xl font-extrabold text-teal-900 uppercase tracking-tight">
                {item.title}
              </h3>
              <p className="text-sm text-black/70 mt-2 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="rounded-2xl sm:rounded-3xl bg-gradient-to-r from-teal-800 to-teal-950 p-6 sm:p-10 lg:p-12 text-white flex flex-col lg:flex-row items-center justify-between gap-6 shadow-md">
          <div className="space-y-2 text-center lg:text-left">
            <p className="text-xs font-bold uppercase tracking-widest text-teal-300">
              Tell Us Where You Want To Be In 12 Months
            </p>
            <h3 className="text-2xl sm:text-3xl font-extrabold">
              We will show you how to get there.
            </h3>
            <p className="text-sm sm:text-base text-teal-100 max-w-xl">
              Book a free 30-minute discovery call directly with our Managing
              Director—no obligation, and a clear quote within a few working days.
            </p>
          </div>
          <Link
            href="/contact"
            className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-base font-bold text-teal-950 hover:bg-teal-50 transition-colors shadow-sm"
          >
            Book a Free 30-Min Call
            <IconArrowRight className="w-4 h-4" stroke={2.5} />
          </Link>
        </div>
      </div>
    </section>
  );
}
