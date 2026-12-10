import Link from "next/link";
import { IconChevronRight } from "@tabler/icons-react";
import { SIX_WAYS_SERVICES } from "@/data/gronxData";

export default function ServicesDetail() {
  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
        <div className="max-w-3xl space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 border border-teal-200 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-teal-800">
            <span className="text-amber-500 font-black">&gt;</span> What We Do
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-amber-600 uppercase tracking-tight">
            Six Ways We Help You Grow
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Targeted commercial interventions for pharma and healthcare
            organizations—from initial diagnostic to team building, brand
            strategy, and ongoing monthly governance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {SIX_WAYS_SERVICES.map((service, idx) => (
            <div
              key={service.id}
              id={service.id}
              className="scroll-mt-24 rounded-2xl bg-teal-50/40 border border-teal-100 p-5 sm:p-7 flex flex-col justify-between hover:border-teal-300 transition-colors"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2.5 mb-4">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-teal-700 text-white font-extrabold text-sm shrink-0">
                    0{idx + 1}
                  </span>
                  <span className="rounded-full bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1">
                    {service.subtitle}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-teal-950 uppercase">
                  {service.title}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
                  {service.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-teal-200/60 pt-4">
                  {service.deliverables.map((deliverable) => (
                    <li
                      key={deliverable}
                      className="flex items-center gap-2.5 text-sm font-medium text-slate-700"
                    >
                      <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
                      {deliverable}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-800 hover:text-amber-600 transition-colors"
                >
                  Inquire about {service.title}
                  <IconChevronRight className="w-4 h-4" stroke={2} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
