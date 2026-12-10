"use client";

import { useState, FormEvent } from "react";
import { IconCheck, IconMail, IconPhone } from "@tabler/icons-react";
import { SITE_INFO, SIX_WAYS_SERVICES } from "@/data/gronxData";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: SIX_WAYS_SERVICES[0].title,
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Direct Leadership Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 border border-teal-200 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-teal-800">
                <span className="text-amber-500 font-black">&gt;</span> Contact Us
              </div>
              <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
                Let&apos;s Power Your{" "}
                <span className="text-teal-700">Healthcare Growth</span>
              </h1>
              <p className="text-base text-slate-600 leading-relaxed">
                Reach out directly to discuss a Business Health Diagnostic,
                sales team transformation, or ongoing growth retainer.
              </p>
            </div>

            {/* Managing Director Card */}
            <div className="rounded-2xl bg-teal-900 text-white p-7 space-y-5 shadow-md">
              <div className="border-l-4 border-amber-400 pl-4">
                <p className="text-xl font-extrabold uppercase tracking-wide">
                  {SITE_INFO.contact.name}
                </p>
                <p className="text-xs font-semibold tracking-wider text-teal-200 uppercase mt-0.5">
                  {SITE_INFO.contact.role}
                </p>
              </div>

              <div className="space-y-3 pt-2 border-t border-teal-800">
                <a
                  href={SITE_INFO.contact.phoneHref}
                  className="flex items-center gap-3 text-base font-semibold text-white hover:text-amber-300 transition-colors"
                >
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-teal-800 text-amber-400">
                    <IconPhone className="w-5 h-5" stroke={2} />
                  </span>
                  {SITE_INFO.contact.phone}
                </a>

                <a
                  href={SITE_INFO.contact.emailHref}
                  className="flex items-center gap-3 text-base font-semibold text-white hover:text-amber-300 transition-colors"
                >
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-teal-800 text-amber-400">
                    <IconMail className="w-5 h-5" stroke={2} />
                  </span>
                  {SITE_INFO.contact.email}
                </a>
              </div>

              <div className="pt-2 text-xs font-bold uppercase tracking-widest text-amber-400">
                {SITE_INFO.bottomBanner}
              </div>
            </div>
          </div>

          {/* Right Column: Consultation Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-teal-50/40 border border-teal-100 p-7 sm:p-10">
              {submitted ? (
                <div className="text-center py-10 space-y-4">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-teal-100 text-teal-800">
                    <IconCheck className="w-7 h-7" stroke={2.5} />
                  </div>
                  <h2 className="text-2xl font-extrabold text-teal-900">
                    Thank You, {formData.name || "Partner"}!
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto">
                    Your inquiry regarding{" "}
                    <span className="font-semibold text-teal-800">
                      {formData.service}
                    </span>{" "}
                    has been recorded. For immediate assistance, you can also
                    email{" "}
                    <a
                      href={SITE_INFO.contact.emailHref}
                      className="font-semibold text-amber-700 underline"
                    >
                      {SITE_INFO.contact.email}
                    </a>{" "}
                    or call {SITE_INFO.contact.phone}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: "",
                        company: "",
                        email: "",
                        phone: "",
                        service: SIX_WAYS_SERVICES[0].title,
                        message: "",
                      });
                    }}
                    className="mt-2 inline-flex items-center rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 transition-colors"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="border-b border-teal-100 pb-4">
                    <h2 className="text-xl font-extrabold text-teal-950">
                      Request a Consultation
                    </h2>
                    <p className="text-sm text-slate-600 mt-1">
                      Tell us about your brand, team, or market goals.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-xs font-bold uppercase tracking-wider text-teal-900 mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="Your name"
                        className="w-full rounded-xl border border-teal-200 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="company"
                        className="block text-xs font-bold uppercase tracking-wider text-teal-900 mb-1.5"
                      >
                        Company / Organization
                      </label>
                      <input
                        id="company"
                        type="text"
                        value={formData.company}
                        onChange={(e) =>
                          setFormData({ ...formData, company: e.target.value })
                        }
                        placeholder="Pharma or Healthcare Co."
                        className="w-full rounded-xl border border-teal-200 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-bold uppercase tracking-wider text-teal-900 mb-1.5"
                      >
                        Work Email *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="you@company.com"
                        className="w-full rounded-xl border border-teal-200 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-bold uppercase tracking-wider text-teal-900 mb-1.5"
                      >
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        placeholder="+91 ..."
                        className="w-full rounded-xl border border-teal-200 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="service"
                      className="block text-xs font-bold uppercase tracking-wider text-teal-900 mb-1.5"
                    >
                      Area of Interest
                    </label>
                    <select
                      id="service"
                      value={formData.service}
                      onChange={(e) =>
                        setFormData({ ...formData, service: e.target.value })
                      }
                      className="w-full rounded-xl border border-teal-200 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                    >
                      {SIX_WAYS_SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title} — {s.subtitle}
                        </option>
                      ))}
                      <option value="Route-to-Market / Vendor Matchmaking / Sales Planning">
                        Route-to-Market / Vendor Matchmaking / Sales Planning
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-bold uppercase tracking-wider text-teal-900 mb-1.5"
                    >
                      How Can We Help? *
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Share your current growth goals or challenges..."
                      className="w-full rounded-xl border border-teal-200 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-teal-700 px-6 py-3.5 text-base font-bold text-white shadow-sm hover:bg-teal-800 transition-colors cursor-pointer"
                  >
                    Submit Consultation Request
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
