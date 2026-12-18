"use client";

import { useState, FormEvent } from "react";
import { IconCheck, IconChevronDown, IconMail, IconPhone } from "@tabler/icons-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { FAQ_ITEMS, SITE_INFO } from "@/data/gronxData";

const INTEREST_OPTIONS = [
  {
    value: "Entering Africa",
    label: "Entering Africa — Market selection, partners & launch",
  },
  {
    value: "Growing in Africa",
    label: "Growing in Africa — Sales team, brand & route-to-market",
  },
  {
    value: "Finding a partner",
    label: "Finding a partner — Manufacturer / distributor matchmaking",
  },
  {
    value: "Not sure",
    label: "Not sure — Start with a Business Health Diagnostic",
  },
];

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    country: "",
    email: "",
    whatsapp: "",
    interest: INTEREST_OPTIONS[0].value,
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12">
          {/* Left Column: Direct Leadership Info */}
          <div className="lg:col-span-5 space-y-6 sm:space-y-8">
            <div className="space-y-3 sm:space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 border border-teal-200 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-teal-800">
                <span className="text-teal-600 font-black">&gt;</span> Free 30-Minute Discovery Call
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-black tracking-tight">
                Let&apos;s talk about{" "}
                <span className="text-teal-700">growing your business.</span>
              </h1>
              <p className="text-sm sm:text-base text-black/70 leading-relaxed">
                Tell us about your company, your products and where you want to
                grow. We reply within one working day.
              </p>
            </div>

            {/* Managing Director Card */}
            <div className="rounded-2xl bg-teal-900 text-white p-5 sm:p-7 space-y-5 shadow-md">
              <div className="border-l-4 border-teal-400 pl-4">
                <p className="text-lg sm:text-xl font-extrabold uppercase tracking-wide">
                  {SITE_INFO.contact.name}
                </p>
                <p className="text-xs font-semibold tracking-wider text-teal-200 uppercase mt-0.5">
                  {SITE_INFO.contact.role}
                </p>
              </div>

              <div className="space-y-3 pt-2 border-t border-teal-800">
                <a
                  href={SITE_INFO.contact.phoneHref}
                  className="flex items-center gap-3 text-sm sm:text-base font-semibold text-white hover:text-teal-300 transition-colors"
                >
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-teal-800 text-teal-300 shrink-0">
                    <IconPhone className="w-5 h-5" stroke={2} />
                  </span>
                  {SITE_INFO.contact.phone} (Phone / WhatsApp)
                </a>

                <a
                  href={SITE_INFO.contact.emailHref}
                  className="flex items-center gap-3 text-sm sm:text-base font-semibold text-white hover:text-teal-300 transition-colors break-all sm:break-normal"
                >
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-teal-800 text-teal-300 shrink-0">
                    <IconMail className="w-5 h-5" stroke={2} />
                  </span>
                  {SITE_INFO.contact.email}
                </a>
              </div>

              <div className="pt-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider sm:tracking-widest text-teal-300">
                {SITE_INFO.poweringLine}
              </div>
            </div>
          </div>

          {/* Right Column: Consultation Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl sm:rounded-3xl bg-teal-50/40 border border-teal-100 p-5 sm:p-7 lg:p-10">
              {submitted ? (
                <div className="text-center py-10 space-y-4">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-teal-100 text-teal-800">
                    <IconCheck className="w-7 h-7" stroke={2.5} />
                  </div>
                  <h2 className="text-2xl font-extrabold text-teal-900">
                    Thank You, {formData.name || "Partner"}!
                  </h2>
                  <p className="text-sm sm:text-base text-black/75 max-w-md mx-auto">
                    Your inquiry regarding{" "}
                    <span className="font-semibold text-teal-800">
                      {formData.interest}
                    </span>{" "}
                    has been recorded. We reply within one working day. For
                    immediate assistance, email{" "}
                    <a
                      href={SITE_INFO.contact.emailHref}
                      className="font-semibold text-teal-700 underline"
                    >
                      {SITE_INFO.contact.email}
                    </a>{" "}
                    or message {SITE_INFO.contact.phone}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: "",
                        company: "",
                        country: "",
                        email: "",
                        whatsapp: "",
                        interest: INTEREST_OPTIONS[0].value,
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
                      Book Your Free 30-Minute Call
                    </h2>
                    <p className="text-sm text-black/70 mt-1">
                      Every engagement is covered by a confidentiality agreement.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-xs font-bold uppercase tracking-wider text-teal-900 mb-1.5"
                      >
                        Name *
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
                        className="w-full rounded-xl border border-teal-200 bg-white px-4 py-2.5 text-sm text-black focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="company"
                        className="block text-xs font-bold uppercase tracking-wider text-teal-900 mb-1.5"
                      >
                        Company *
                      </label>
                      <input
                        id="company"
                        type="text"
                        required
                        value={formData.company}
                        onChange={(e) =>
                          setFormData({ ...formData, company: e.target.value })
                        }
                        placeholder="Pharma, device or distributor co."
                        className="w-full rounded-xl border border-teal-200 bg-white px-4 py-2.5 text-sm text-black focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label
                        htmlFor="country"
                        className="block text-xs font-bold uppercase tracking-wider text-teal-900 mb-1.5"
                      >
                        Country *
                      </label>
                      <input
                        id="country"
                        type="text"
                        required
                        value={formData.country}
                        onChange={(e) =>
                          setFormData({ ...formData, country: e.target.value })
                        }
                        placeholder="e.g. India, Kenya"
                        className="w-full rounded-xl border border-teal-200 bg-white px-4 py-2.5 text-sm text-black focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-bold uppercase tracking-wider text-teal-900 mb-1.5"
                      >
                        Email *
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
                        className="w-full rounded-xl border border-teal-200 bg-white px-4 py-2.5 text-sm text-black focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="whatsapp"
                        className="block text-xs font-bold uppercase tracking-wider text-teal-900 mb-1.5"
                      >
                        WhatsApp Number
                      </label>
                      <input
                        id="whatsapp"
                        type="tel"
                        value={formData.whatsapp}
                        onChange={(e) =>
                          setFormData({ ...formData, whatsapp: e.target.value })
                        }
                        placeholder="+91 / +254 ..."
                        className="w-full rounded-xl border border-teal-200 bg-white px-4 py-2.5 text-sm text-black focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="interest"
                      className="block text-xs font-bold uppercase tracking-wider text-teal-900 mb-1.5"
                    >
                      I am interested in
                    </label>
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        id="interest"
                        type="button"
                        className="w-full rounded-xl border border-teal-200 bg-white px-4 py-2.5 text-sm text-black flex items-center justify-between gap-3 text-left hover:border-teal-300 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20 cursor-pointer"
                      >
                        <span className="truncate">
                          {INTEREST_OPTIONS.find(
                            (o) => o.value === formData.interest
                          )?.label ?? formData.interest}
                        </span>
                        <IconChevronDown
                          className="w-4 h-4 text-teal-700 shrink-0"
                          stroke={2}
                        />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="rounded-xl border border-teal-100 bg-white p-1.5 shadow-lg">
                        {INTEREST_OPTIONS.map((option) => {
                          const isSelected = formData.interest === option.value;
                          return (
                            <DropdownMenuItem
                              key={option.value}
                              onClick={() =>
                                setFormData({
                                  ...formData,
                                  interest: option.value,
                                })
                              }
                              className={`rounded-lg px-3 py-2 text-sm cursor-pointer flex items-center justify-between gap-2 ${
                                isSelected
                                  ? "bg-teal-50 text-teal-900 font-semibold"
                                  : "text-black/80 focus:bg-teal-50/70 focus:text-teal-900"
                              }`}
                            >
                              <span className="truncate">{option.label}</span>
                              {isSelected && (
                                <IconCheck
                                  className="w-4 h-4 text-teal-700 shrink-0"
                                  stroke={2.5}
                                />
                              )}
                            </DropdownMenuItem>
                          );
                        })}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-bold uppercase tracking-wider text-teal-900 mb-1.5"
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Tell us about your products, target African countries, or current growth goals..."
                      className="w-full rounded-xl border border-teal-200 bg-white px-4 py-2.5 text-sm text-black focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-teal-700 px-6 py-3.5 text-base font-bold text-white shadow-sm hover:bg-teal-800 transition-colors cursor-pointer"
                  >
                    Book my free 30-minute call
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Frequently Asked Questions */}
        <div className="border-t border-teal-100 pt-12 sm:pt-16 space-y-8">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-teal-800">
              <span className="text-teal-600 font-black">&gt;</span> Frequently Asked Questions
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-black">
              Common Questions Before We Start
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {FAQ_ITEMS.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl bg-teal-50/40 border border-teal-100 p-5 sm:p-6 space-y-2"
              >
                <h3 className="text-base font-extrabold text-teal-950">
                  {faq.question}
                </h3>
                <p className="text-sm text-black/75 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
