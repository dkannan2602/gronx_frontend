"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";

const BANNER_SLIDES = [
  {
    image: "/images/hero-banner-1.jpg",
    alt: "Healthcare executives collaborating in a modern boardroom overlooking an African city skyline",
    badge: "20+ Years in Africa · 44 Countries Covered",
    title: "Enter African Healthcare Markets With a Clear Plan",
    subtitle:
      "Market selection, regulatory mapping, vetted distributor partnerships, and launch execution across 12 focus markets.",
    ctaLabel: "Enter Africa",
    ctaHref: "/enter-africa",
  },
  {
    image: "/images/hero-banner-2.jpg",
    alt: "Pharmaceutical representative and healthcare director walking through a modern hospital corridor",
    badge: "Field Force · Brand · Route-to-Market",
    title: "Build Stronger Healthcare Teams, Brands & Sales",
    subtitle:
      "We help existing distributors fix what holds back growth—from sales structure and KPIs to hospital and pharmacy coverage.",
    ctaLabel: "Grow in Africa",
    ctaHref: "/grow-africa",
  },
  {
    image: "/images/hero-banner-3.jpg",
    alt: "Clinicians and healthcare leaders reviewing modern diagnostic devices in a white-and-teal medical center",
    badge: "Pharma · Medical Devices · Medical Equipment",
    title: "Operators Who Have Grown Healthcare Businesses in Africa",
    subtitle:
      "Founder-led engagements backed by senior Indian healthcare partners with 25–30 years of hands-on leadership.",
    ctaLabel: "Why GRONX",
    ctaHref: "/why-gronx",
  },
];

const SLIDE_INTERVAL_MS = 40000;

export default function HeeroBannerSec() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % BANNER_SLIDES.length);
    }, SLIDE_INTERVAL_MS);

    return () => clearInterval(timer);
  }, []);

  return (
    <section
      aria-label="Featured Healthcare Growth Banners"
      className="relative w-full overflow-hidden bg-teal-950 border-b border-teal-100"
    >
      {/* Slides */}
      <div className="relative w-full h-[300px] sm:h-[400px] lg:h-[480px]">
        {BANNER_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={slide.image}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                width={1920}
                height={1080}
                priority={index === 0}
                unoptimized
                className="w-full h-full object-cover object-center block"
              />
              {/* Subtle teal/black gradient for crisp text contrast */}
              <div className="absolute inset-0 bg-gradient-to-r from-teal-950/85 via-teal-950/55 to-teal-950/20" />

              {/* Overlay Content */}
              <div className="absolute inset-0 flex items-center">
                <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="max-w-2xl space-y-3 sm:space-y-4 text-white">
                    <span className="inline-flex items-center gap-2 rounded-full bg-teal-700/95 px-3 sm:px-4 py-1 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-white">
                      <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0" />
                      {slide.badge}
                    </span>

                    <h2 className="text-2xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-[1.14] tracking-tight text-white">
                      {slide.title}
                    </h2>

                    <p className="text-xs sm:text-base text-teal-50/90 leading-relaxed max-w-xl line-clamp-2 sm:line-clamp-none">
                      {slide.subtitle}
                    </p>

                    <div className="pt-1">
                      <Link
                        href={slide.ctaHref}
                        className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm font-bold text-teal-950 hover:bg-teal-50 transition-colors shadow-sm"
                      >
                        {slide.ctaLabel}
                        <IconArrowRight className="w-4 h-4 text-teal-950" stroke={2.5} />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
