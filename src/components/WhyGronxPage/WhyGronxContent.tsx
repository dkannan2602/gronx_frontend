import Link from "next/link";
import { IconArrowRight, IconCheck } from "@tabler/icons-react";
import { WHY_GRONX_REASONS } from "@/data/gronxData";

export default function WhyGronxContent() {
  return (
    <div className="bg-white text-black">
      {/* Hero Banner */}
      <section className="bg-white border-b border-teal-100 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="w-full space-y-5 sm:space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-teal-700 px-3.5 sm:px-4 py-1.5">
              <span className="w-2 h-2 rounded-full bg-white shrink-0" />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.1em] sm:tracking-[0.16em] text-white">
                Why Choose GRONX
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-teal-950 tracking-tight leading-[1.14]">
              Why healthcare companies choose GRONX.
            </h1>

            <p className="text-base sm:text-lg text-black/70 leading-relaxed">
              Hands-on African operator experience, senior Indian healthcare
              industry leaders, strict anti-corruption ethics, and transparent
              USD pricing before you start.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
              <Link
                href="/pricing-process"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-6 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-teal-800 transition-colors"
              >
                See Pricing &amp; Process
                <IconArrowRight className="w-4 h-4 text-white shrink-0" stroke={2.5} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-50 border border-teal-700 px-6 py-3.5 text-sm sm:text-base font-semibold text-teal-900 hover:bg-teal-100 transition-colors"
              >
                Book a Free 30-Min Call
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7 Reasons Grid */}
      <section className="bg-teal-50/40 border-b border-teal-100 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-teal-700 px-3.5 sm:px-4 py-1.5">
              <span className="w-2 h-2 rounded-full bg-white shrink-0" />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.1em] sm:tracking-[0.16em] text-white">
                7 Reasons
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-teal-950 tracking-tight">
              Field-Tested Operators, Not Textbook Advisors
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_GRONX_REASONS.map((reason) => (
              <div
                key={reason.number}
                className="rounded-2xl bg-white border border-teal-100 p-6 shadow-xs hover:border-teal-300 transition-colors space-y-3"
              >
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-teal-700 text-white font-extrabold text-sm">
                  {reason.number}
                </span>
                <h3 className="text-lg font-extrabold text-teal-950">
                  {reason.title}
                </h3>
                <p className="text-sm text-black/70 leading-relaxed">
                  {reason.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promise & Who We Are Best For */}
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl sm:rounded-3xl bg-teal-50/70 border border-teal-200 p-6 sm:p-8 space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-teal-800">
              A Promise We Can Keep
            </p>
            <h2 className="text-2xl font-extrabold text-teal-950">
              Proven Process, Senior People &amp; Monthly Milestones
            </h2>
            <p className="text-sm sm:text-base text-black/75 leading-relaxed">
              We do not guarantee sales figures, because no honest advisor can.
              We promise a proven process, senior people on your project and
              measurable milestones reviewed every month.
            </p>
          </div>

          <div className="rounded-2xl sm:rounded-3xl bg-teal-950 text-white p-6 sm:p-8 space-y-4">
            <p className="text-xs font-bold uppercase tracking-widest text-teal-300">
              Who We Are Best For
            </p>
            <h2 className="text-2xl font-extrabold">
              Companies Serious About Africa
            </h2>
            <p className="text-sm sm:text-base text-teal-100 leading-relaxed">
              Companies that are serious about Africa, ready to invest in their
              team and willing to follow a system.
            </p>
            <div className="pt-1 flex items-center gap-2 text-sm font-semibold text-teal-200">
              <IconCheck className="w-4 h-4 text-teal-300 shrink-0" stroke={2.5} />
              Ethical by contract with full written commission disclosure.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
