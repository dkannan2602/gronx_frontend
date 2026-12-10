export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
}

export interface AdditionalSupportItem {
  title: string;
  description: string;
  accent: "amber" | "teal";
}

export interface TeamPillar {
  title: string;
  description: string;
  badge: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const SITE_INFO = {
  brandName: "GRONX",
  subtitle: "HEALTHCARE BUSINESS DEVELOPMENT",
  tagline: "Healthcare Brands, Built to Grow",
  bottomBanner: "BRAND BUILDING | BUSINESS DEVELOPMENT",
  poweringLine: "POWERING YOUR GROWTH",
  heroHeadline: "Build Stronger Healthcare Brands.",
  heroSubheadline: "Drive Sustainable Growth.",
  aboutSummary:
    "We help pharma & healthcare companies fix what's holding back sales (portfolio, field team, brand & market access), then stay on to make the growth last. Our associates bring 15–20 years of hands-on pharma sales and brand experience.",
  contact: {
    name: "Hukkim Bazith U",
    role: "Managing Director | GRONX",
    phone: "+91 9344250591",
    phoneHref: "tel:+919344250591",
    email: "hukkim@thegronx.com",
    emailHref: "mailto:hukkim@thegronx.com",
  },
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const SIX_WAYS_SERVICES: ServiceItem[] = [
  {
    id: "diagnostic",
    title: "Business Health Diagnostic",
    subtitle: "Gap Report and 12-Month plan",
    description:
      "A comprehensive commercial audit across your sales numbers, product portfolio, field force, finances, and territory coverage to uncover immediate bottlenecks.",
    deliverables: [
      "Detailed Commercial Gap Report",
      "Prioritized 12-Month Growth Roadmap",
      "Territory & Portfolio Opportunity Map",
    ],
  },
  {
    id: "sales-team",
    title: "Sales Team Building",
    subtitle: "Structure, KPIs, Incentives, Training",
    description:
      "Design high-performing pharma field teams with clear reporting structures, measurable KPIs, motivating incentive schemes, and practical on-ground coaching.",
    deliverables: [
      "Field Force Org Structure & Roles",
      "KPI Scorecards & Incentive Frameworks",
      "Rep & Manager Skill Training",
    ],
  },
  {
    id: "digital-marketing",
    title: "Local Digital Marketing",
    subtitle: "Website, WhatsApp, LinkedIn leads",
    description:
      "Establish a credible digital presence tailored for healthcare buyers, distributors, and clinicians to generate consistent inbound leads.",
    deliverables: [
      "Conversion-Focused Healthcare Website",
      "WhatsApp & LinkedIn Lead Funnels",
      "Regional Brand Visibility Campaigns",
    ],
  },
  {
    id: "leadership-workshops",
    title: "Leadership Workshops",
    subtitle: "Led by senior Indian pharma leaders",
    description:
      "Interactive capability-building workshops facilitated by veteran Indian pharma executives to sharpen commercial strategy and execution.",
    deliverables: [
      "Executive & Zonal Manager Bootcamps",
      "Real-World Pharma Case Simulations",
      "Actionable Post-Workshop Playbooks",
    ],
  },
  {
    id: "brand-portfolio",
    title: "Brand and Portfolio",
    subtitle: "KOL & Doctor Engagement Plans",
    description:
      "Strengthen brand recall and prescription velocity through targeted product positioning, scientific messaging, and structured doctor engagement.",
    deliverables: [
      "Brand Positioning & Portfolio Strategy",
      "KOL & Doctor Engagement Plans",
      "Medical & Marketing Alignment",
    ],
  },
  {
    id: "growth-retainer",
    title: "Growth Retainer",
    subtitle: "Monthly advice and Dashboards",
    description:
      "Ongoing senior advisory and performance tracking so your commercial transformation stays on course quarter after quarter.",
    deliverables: [
      "Monthly Leadership Review Calls",
      "Custom Sales & Brand Dashboards",
      "Continuous Course Correction",
    ],
  },
];

export const ADDITIONAL_SUPPORT: AdditionalSupportItem[] = [
  {
    title: "Route-to-Market",
    description:
      "Optimize distributor networks, stockist coverage, and market entry pathways for faster product availability.",
    accent: "amber",
  },
  {
    title: "Vendor Matchmaking",
    description:
      "Connect with vetted manufacturing, packaging, creative, and regulatory partners suited to your scale.",
    accent: "teal",
  },
  {
    title: "Sales Planning",
    description:
      "Build realistic monthly and annual sales forecasts, territory quotas, and inventory-aligned demand plans.",
    accent: "amber",
  },
];

export const PEOPLE_PILLARS: TeamPillar[] = [
  {
    title: "Founder-Led",
    badge: "Direct Accountability",
    description:
      "The founder leads every engagement and is your main contact.",
  },
  {
    title: "Senior Associates",
    badge: "15–20 Years Experience",
    description:
      "15–20 years in pharma sales, brand and product management.",
  },
  {
    title: "Industry Leaders",
    badge: "Executive Faculty",
    description:
      "Experienced leaders join as faculty for training and workshops.",
  },
  {
    title: "Local Partners",
    badge: "On-Ground Execution",
    description:
      "A country lead for relationships, regulation and follow-up.",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Diagnose",
    description: "Review Sales, Portfolio, Team, Finances and Territories.",
  },
  {
    step: "02",
    title: "Plan",
    description: "Pick the right project and agree KPIs and owners.",
  },
  {
    step: "03",
    title: "Build",
    description:
      "Associates and Indian leaders train your team, build the system.",
  },
  {
    step: "04",
    title: "Sustain",
    description: "Reviews, dashboards and ongoing advice.",
  },
];
