import Link from "next/link";
import { IconArrowRight, IconMail, IconPhone } from "@tabler/icons-react";
import { SITE_INFO } from "@/data/gronxData";

export default function AboutHero() {
  return (
    <section className="bg-white text-black border-b border-teal-100 py-12 sm:py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-teal-700 px-3.5 sm:px-4 py-1.5">
              <span className="w-2 h-2 rounded-full bg-white shrink-0" />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.1em] sm:tracking-[0.16em] text-white">
                About GRONX
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-teal-950 tracking-tight leading-[1.14]">
              Built by people who have grown healthcare businesses in Africa.
            </h1>

            <p className="text-base sm:text-lg text-black/70 leading-relaxed">
              {SITE_INFO.aboutSummary}
            </p>

            {/* Mission & Vision */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div className="rounded-2xl bg-teal-50/60 border border-teal-100 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-teal-800">
                  Our Mission
                </p>
                <p className="text-sm text-black/75 mt-1.5 leading-relaxed">
                  To help healthcare companies grow sustainably in Africa and
                  beyond by building strong teams, trusted brands and reliable
                  sales systems.
                </p>
              </div>
              <div className="rounded-2xl bg-teal-50/60 border border-teal-100 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-teal-800">
                  Our Vision
                </p>
                <p className="text-sm text-black/75 mt-1.5 leading-relaxed">
                  To be the first partner that healthcare businesses call when
                  they want to enter, or grow in, emerging markets.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4 pt-2">
              <Link
                href="/services"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-6 py-3.5 text-sm font-semibold text-white hover:bg-teal-800 transition-colors shadow-sm"
              >
                Explore Our 8 Services
                <IconArrowRight className="w-4 h-4 text-white shrink-0" stroke={2.5} />
              </Link>
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-teal-50 border border-teal-700 px-6 py-3.5 text-sm font-semibold text-teal-900 hover:bg-teal-100 transition-colors"
              >
                Book a Free 30-Min Call
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl sm:rounded-3xl bg-teal-50/70 border border-teal-100 p-5 sm:p-8 space-y-5 shadow-xs">
              <div className="border-l-4 border-teal-700 pl-4">
                <p className="text-xs font-bold uppercase tracking-wider text-teal-700">
                  Founder &amp; Managing Director
                </p>
                <h2 className="text-2xl font-extrabold text-teal-950 mt-0.5">
                  {SITE_INFO.contact.name}
                </h2>
                <p className="text-sm font-medium text-black/70">
                  {SITE_INFO.contact.role}
                </p>
              </div>
              <blockquote className="text-sm text-black/80 italic leading-relaxed bg-white border border-teal-100 rounded-xl p-4">
                &ldquo;{SITE_INFO.founderNote}&rdquo;
              </blockquote>
              <div className="pt-3 border-t border-teal-200/70 flex flex-col gap-2 text-sm">
                <a
                  href={SITE_INFO.contact.phoneHref}
                  className="inline-flex items-center gap-2.5 font-semibold text-teal-900 hover:text-teal-700 transition-colors"
                >
                  <IconPhone className="w-4 h-4 text-teal-700 shrink-0" stroke={2} />
                  {SITE_INFO.contact.phone}
                </a>
                <a
                  href={SITE_INFO.contact.emailHref}
                  className="inline-flex items-center gap-2.5 font-semibold text-teal-900 hover:text-teal-700 transition-colors break-all sm:break-normal"
                >
                  <IconMail className="w-4 h-4 text-teal-700 shrink-0" stroke={2} />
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
