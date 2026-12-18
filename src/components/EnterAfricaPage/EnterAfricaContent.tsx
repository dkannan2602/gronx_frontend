import Link from "next/link";
import { IconArrowRight, IconShieldCheck } from "@tabler/icons-react";
import {
  ENTER_AFRICA_AVOID,
  ENTER_AFRICA_ROADMAP,
} from "@/data/gronxData";

export default function EnterAfricaContent() {
  return (
    <div className="bg-white text-black">
      {/* Hero Banner */}
      <section className="bg-white border-b border-teal-100 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="w-full space-y-5 sm:space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-teal-700 px-3.5 sm:px-4 py-1.5">
              <span className="w-2 h-2 rounded-full bg-white shrink-0" />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.1em] sm:tracking-[0.16em] text-white">
                Enter The African Market
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-teal-950 tracking-tight leading-[1.14]">
              Entering Africa? Start with a plan, not a shipment.
            </h1>

            <p className="text-base sm:text-lg text-black/70 leading-relaxed">
              Africa is 54 separate countries, each with its own regulator,
              language, payment habits and buying channels. Companies that
              treat it as one market lose time and money. We help you choose
              the right countries, find the right partners and launch with a
              system that works.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-6 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-teal-800 transition-colors"
              >
                Book a Free Discovery Call
                <IconArrowRight className="w-4 h-4 text-white shrink-0" stroke={2.5} />
              </Link>
              <Link
                href="/services#market-entry"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-50 border border-teal-700 px-6 py-3.5 text-sm sm:text-base font-semibold text-teal-900 hover:bg-teal-100 transition-colors"
              >
                View Market Entry Service
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8-Step Roadmap */}
      <section className="bg-teal-50/40 border-b border-teal-100 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-teal-700 px-3.5 sm:px-4 py-1.5">
              <span className="w-2 h-2 rounded-full bg-white shrink-0" />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.1em] sm:tracking-[0.16em] text-white">
                Step-By-Step Entry Roadmap
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-teal-950 tracking-tight">
              The Roadmap We Follow with New Entrants
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {ENTER_AFRICA_ROADMAP.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-white border border-teal-100 p-5 sm:p-6 shadow-xs hover:border-teal-300 transition-colors flex flex-col"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-teal-700 text-white font-extrabold text-sm ring-4 ring-teal-100 mb-4">
                  {item.step}
                </span>
                <h3 className="text-lg font-extrabold text-teal-950">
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

      {/* What You Avoid + CTA */}
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-teal-950">
              What You Avoid by Doing This Properly
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ENTER_AFRICA_AVOID.map((risk) => (
                <div
                  key={risk}
                  className="rounded-xl bg-teal-50/70 border border-teal-200 px-4 py-3 flex items-center gap-3"
                >
                  <IconShieldCheck className="w-5 h-5 text-teal-700 shrink-0" stroke={2} />
                  <span className="text-sm font-semibold text-teal-950">
                    {risk}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl sm:rounded-3xl bg-teal-950 text-white p-6 sm:p-8 space-y-4">
            <p className="text-xs font-bold uppercase tracking-widest text-teal-300">
              Ready to Enter Africa?
            </p>
            <h3 className="text-2xl font-extrabold">
              Get a Shortlist of the Best First Markets for Your Product
            </h3>
            <p className="text-sm text-teal-100 leading-relaxed">
              Book a free 30-minute discovery call to review demand, regulatory
              pathways, and vetted partner options.
            </p>
            <Link
              href="/contact"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-teal-950 hover:bg-teal-50 transition-colors"
            >
              Book a Free 30-Min Call
              <IconArrowRight className="w-4 h-4" stroke={2.5} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
