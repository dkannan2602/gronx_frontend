import Image from "next/image";
import Link from "next/link";
import { IconMail, IconPhone } from "@tabler/icons-react";
import { NAV_LINKS, SITE_INFO, SIX_WAYS_SERVICES } from "@/data/gronxData";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-teal-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4 flex flex-col items-center text-center lg:items-start lg:text-left">
            <Link
              href="/"
              className="inline-flex items-center justify-center lg:justify-start focus:outline-none"
            >
              <Image
                src="/images/logo03.png"
                alt="GRONX Healthcare Business Development"
                width={320}
                height={100}
                unoptimized
                className="h-24 sm:h-28 w-auto object-contain rounded-md"
              />
            </Link>
            <p className="text-sm text-slate-600 leading-relaxed">
              &ldquo;{SITE_INFO.tagline}&rdquo; — Helping pharma &amp; healthcare
              companies fix what&apos;s holding back sales and sustain long-term
              growth.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 border border-teal-200 px-3 py-1">
              <span className="w-2 h-2 rounded-full bg-teal-600" />
              <span className="text-xs font-semibold text-teal-800 tracking-wide">
                {SITE_INFO.poweringLine}
              </span>
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-teal-800 mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-600 hover:text-teal-700 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-teal-800 mb-4">
              How We Help
            </h3>
            <ul className="space-y-2.5">
              {SIX_WAYS_SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="text-sm text-slate-600 hover:text-teal-700 transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact Column */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-teal-800 mb-4">
              Leadership Contact
            </h3>
            <div className="rounded-xl bg-teal-50/70 border border-teal-100 p-4 space-y-3">
              <div className="border-l-2 border-teal-600 pl-3">
                <p className="text-sm font-bold text-teal-900 uppercase">
                  {SITE_INFO.contact.name}
                </p>
                <p className="text-xs font-medium text-teal-700">
                  {SITE_INFO.contact.role}
                </p>
              </div>
              <div className="space-y-1.5 text-sm">
                <a
                  href={SITE_INFO.contact.phoneHref}
                  className="flex items-center gap-2 text-slate-700 hover:text-teal-800 transition-colors"
                >
                  <IconPhone className="w-4 h-4 text-teal-700 shrink-0" stroke={2} />
                  {SITE_INFO.contact.phone}
                </a>
                <a
                  href={SITE_INFO.contact.emailHref}
                  className="flex items-center gap-2 text-slate-700 hover:text-teal-800 transition-colors"
                >
                  <IconMail className="w-4 h-4 text-teal-700 shrink-0" stroke={2} />
                  {SITE_INFO.contact.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-teal-900 text-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-center md:text-left">
          <p className="text-teal-100/90">
            &copy; 2026 {SITE_INFO.brandName}. All rights reserved.
          </p>
          <p className="font-semibold tracking-wide text-teal-200">
            {SITE_INFO.footerProofLine}
          </p>
        </div>
      </div>
    </footer>
  );
}
