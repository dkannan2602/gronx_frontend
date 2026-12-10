import Link from "next/link";
import { ADDITIONAL_SUPPORT, PROCESS_STEPS } from "@/data/gronxData";

export default function AdditionalSupport() {
  return (
    <section className="bg-teal-50/40 border-t border-teal-100 py-12 sm:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-16">
        {/* We Also Help With */}
        <div className="space-y-5 sm:space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-teal-800">
              <span className="text-amber-500 font-black">&gt;</span> We Also Help With
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Specialized Commercial Capabilities
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {ADDITIONAL_SUPPORT.map((item) => (
              <div
                key={item.title}
                className={`rounded-2xl p-5 sm:p-7 border ${
                  item.accent === "amber"
                    ? "bg-amber-50/90 border-amber-200"
                    : "bg-white border-teal-200"
                }`}
              >
                <h3 className="text-lg sm:text-xl font-extrabold text-teal-900">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Process Summary */}
        <div className="rounded-2xl sm:rounded-3xl bg-white border border-teal-100 p-5 sm:p-8 lg:p-10 space-y-6 sm:space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-amber-600">
                How We Deliver
              </p>
              <h2 className="text-xl sm:text-2xl font-extrabold text-teal-900 uppercase mt-1">
                Our 4-Step Engagement Model
              </h2>
            </div>
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl bg-teal-700 px-6 py-3 text-sm font-semibold text-white hover:bg-teal-800 transition-colors"
            >
              Start With Step 01: Diagnose
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-xl bg-teal-50/60 border border-teal-100 p-5"
              >
                <span className="text-xs font-extrabold text-amber-600 uppercase tracking-wider">
                  Step {item.step}
                </span>
                <h3 className="text-lg font-extrabold text-teal-900 uppercase mt-1">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 mt-1.5">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
