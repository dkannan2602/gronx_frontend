import Link from "next/link";
import { IconArrowRight, IconMail, IconPhone } from "@tabler/icons-react";
import { SITE_INFO } from "@/data/gronxData";

export default function AboutHero() {
  return (
    <section className="bg-teal-950 text-white border-b border-teal-800/80 py-12 sm:py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-teal-900 border border-teal-700 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-white">
              <span className="w-2 h-2 rounded-full bg-amber-600" />
              About GRONX
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              &ldquo;Healthcare Brands,{" "}
              <span className="text-amber-600">Built to Grow</span>&rdquo;
            </h1>

            <p className="text-base sm:text-lg text-teal-100 leading-relaxed">
              {SITE_INFO.aboutSummary}
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4 pt-2">
              <Link
                href="/services"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-amber-600 px-6 py-3 text-sm font-semibold text-white hover:bg-amber-700 transition-colors shadow-sm"
              >
                Explore Our 6 Services
                <IconArrowRight className="w-4 h-4 shrink-0" stroke={2.5} />
              </Link>
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-teal-900 border border-teal-700 px-6 py-3 text-sm font-semibold text-white hover:border-amber-600 hover:bg-teal-800 transition-colors"
              >
                Connect with Leadership
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl sm:rounded-3xl bg-teal-900/70 border border-teal-800 p-5 sm:p-8 space-y-5 shadow-lg">
              <div className="border-l-4 border-amber-600 pl-4">
                <p className="text-xs font-bold uppercase tracking-wider text-amber-600">
                  Managing Director
                </p>
                <h2 className="text-2xl font-extrabold text-white mt-0.5">
                  {SITE_INFO.contact.name}
                </h2>
                <p className="text-sm font-medium text-teal-200">
                  {SITE_INFO.contact.role}
                </p>
              </div>
              <p className="text-sm text-teal-100 leading-relaxed">
                Every GRONX engagement is founder-led—meaning you work directly
                with senior pharma leadership from initial Business Health
                Diagnostic through sustained monthly execution.
              </p>
              <div className="pt-3 border-t border-teal-800 flex flex-col gap-2 text-sm">
                <a
                  href={SITE_INFO.contact.phoneHref}
                  className="inline-flex items-center gap-2.5 font-semibold text-white hover:text-amber-600 transition-colors"
                >
                  <IconPhone className="w-4 h-4 text-amber-600 shrink-0" stroke={2} />
                  {SITE_INFO.contact.phone}
                </a>
                <a
                  href={SITE_INFO.contact.emailHref}
                  className="inline-flex items-center gap-2.5 font-semibold text-white hover:text-amber-600 transition-colors"
                >
                  <IconMail className="w-4 h-4 text-amber-600 shrink-0" stroke={2} />
                  {SITE_INFO.contact.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
