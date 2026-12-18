export interface ServiceItem {
  id: string;
  title: string;
  duration: string;
  subtitle: string;
  description: string;
  deliverables: string[];
}

export interface AdditionalSupportItem {
  title: string;
  description: string;
  accent: "teal" | "white";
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

export interface ProblemSolutionRow {
  problem: string;
  cost: string;
  solution: string;
}

export interface PricingRow {
  service: string;
  range: string;
}

export interface CompanyValue {
  title: string;
  description: string;
}

export interface IndustryItem {
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_INFO = {
  brandName: "GRONX",
  subtitle: "HEALTHCARE BUSINESS DEVELOPMENT",
  tagline: "Healthcare Brands, Built to Grow",
  bottomBanner: "BRAND BUILDING | BUSINESS DEVELOPMENT",
  poweringLine: "20+ YEARS IN AFRICA · 44 COUNTRIES · 12 FOCUS MARKETS",
  footerProofLine:
    "GRONX | Healthcare Business Development | 20+ years in Africa. 44 countries. 12 focus markets.",
  heroHeadline: "Grow your healthcare business in Africa with people who have done it.",
  heroSubheadline:
    "GRONX helps pharmaceutical, medical device and medical equipment companies enter African markets, and helps existing distributors build stronger teams, brands and sales.",
  introParagraph:
    "Africa rewards companies that understand its markets, and punishes those that do not. Behind every strong healthcare business there is a capable local team, a trusted brand, a sound route to market and a clear sales system. We help you build all four. Our founder has spent more than 20 years in African markets, and our partners bring 25–30 years each in the Indian healthcare industry.",
  aboutSummary:
    "GRONX was founded by Hukkim Bazith U, who has spent more than 20 years working in African healthcare markets and has covered 44 countries across the continent. Our associate partners add 25–30 years each in the Indian healthcare industry, as India business team owners and country sales heads.",
  founderNote:
    "I have seen how much potential sits inside good distributors who simply lack a proper team and system. That is the gap we close.",
  contact: {
    name: "Hukkim Bazith U",
    role: "Founder & Managing Director | GRONX",
    phone: "+91 9344250591",
    phoneHref: "tel:+919344250591",
    email: "hukkim@thegronx.com",
    emailHref: "mailto:hukkim@thegronx.com",
  },
};

export const PROOF_METRICS = [
  {
    value: "20+",
    suffix: "Yrs",
    label: "Working hands-on in Africa",
  },
  {
    value: "44",
    suffix: "Countries",
    label: "Covered across the continent",
  },
  {
    value: "12",
    suffix: "Markets",
    label: "Focus markets that grew with our guidance",
  },
];

export const FOCUS_MARKETS = [
  "Kenya",
  "Ethiopia",
  "Nigeria",
  "South Africa",
  "Tanzania",
  "Uganda",
  "Zambia",
  "Zimbabwe",
  "Rwanda",
  "Cameroon",
  "Ghana",
  "Angola",
];

export const HOME_THREE_BLOCKS = [
  {
    id: "enter-africa",
    title: "New to Africa?",
    description:
      "We guide you from market selection to your first sales: partners, registration support, pricing and launch.",
    ctaLabel: "Enter the African market",
    href: "/services#market-entry",
  },
  {
    id: "grow-africa",
    title: "Already selling in Africa?",
    description:
      "We fix what holds you back: weak sales teams, unclear branding, patchy digital presence and slow growth.",
    ctaLabel: "Grow your Africa business",
    href: "/services#diagnostic",
  },
  {
    id: "find-partner",
    title: "Looking for the right partner?",
    description:
      "We connect Indian and global manufacturers with reliable African distributors, and the reverse.",
    ctaLabel: "Book a free 30-min call",
    href: "/contact",
  },
];

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  { label: "Enter Africa", href: "/enter-africa" },
  { label: "Grow in Africa", href: "/grow-africa" },
  { label: "Services", href: "/services" },
  { label: "Why GRONX", href: "/why-gronx" },
  { label: "Pricing & Process", href: "/pricing-process" },
  { label: "Contact", href: "/contact" },
];

export const EIGHT_SERVICES: ServiceItem[] = [
  {
    id: "diagnostic",
    title: "Business Health Diagnostic",
    duration: "2–3 weeks",
    subtitle: "Written Gap Report & 12-Month Plan",
    description:
      "A structured review of your sales, portfolio, team, finances and territory coverage. You receive a written gap report and a 12-month priority plan. Best first step for any business.",
    deliverables: [
      "Sales, Portfolio & Territory Audit",
      "Written Commercial Gap Report",
      "12-Month Priority Growth Plan",
    ],
  },
  {
    id: "sales-team",
    title: "Sales Team Building",
    duration: "2–4 months",
    subtitle: "Structure, KPIs, Incentives & Training",
    description:
      "We design your sales structure, define hiring profiles, set KPIs and incentives, train your field force and set up call-planning routines.",
    deliverables: [
      "Sales Org Structure & Hiring Profiles",
      "KPIs, Targets & Incentive Frameworks",
      "Field-Force Training & Call Planning",
    ],
  },
  {
    id: "route-to-market",
    title: "Route-to-Market & Territory Strategy",
    duration: "6–10 weeks",
    subtitle: "Channels, Territories & Reach",
    description:
      "We map your channels (hospitals, pharmacies, tenders, sub-distributors), identify untapped territories and design how your products reach each one.",
    deliverables: [
      "Hospital, Pharmacy & Tender Channel Map",
      "Untapped Territory Identification",
      "Distribution & Sub-Distributor Design",
    ],
  },
  {
    id: "brand-portfolio",
    title: "Brand and Portfolio Development",
    duration: "6–12 weeks",
    subtitle: "Positioning & KOL Engagement",
    description:
      "We sharpen how your brands are positioned, find gaps in your product range, plan doctor (KOL) engagement and refresh your brand identity.",
    deliverables: [
      "Brand Positioning & Identity Refresh",
      "Product Range Gap Analysis",
      "Doctor (KOL) Engagement Plan",
    ],
  },
  {
    id: "digital-marketing",
    title: "Local Digital Marketing",
    duration: "3 months, then ongoing",
    subtitle: "Website, WhatsApp & LinkedIn Leads",
    description:
      "A professional website, WhatsApp-led selling, LinkedIn and Facebook presence and compliant B2B lead generation, built for how African healthcare buyers actually communicate.",
    deliverables: [
      "Professional Healthcare Website",
      "WhatsApp-Led Selling & LinkedIn Presence",
      "Compliant B2B Lead Generation",
    ],
  },
  {
    id: "leadership-workshops",
    title: "Leadership and Motivation Workshops",
    duration: "1–2 days",
    subtitle: "Led by Senior Indian Healthcare Leaders",
    description:
      "Energising, practical sessions for owners and teams, led by experienced Indian healthcare leaders and adapted with local examples.",
    deliverables: [
      "1–2 Day Owner & Team Workshops",
      "Indian Industry Leader Faculty",
      "Practical Local Case Examples",
    ],
  },
  {
    id: "market-entry",
    title: "Market Entry and Partner Matchmaking",
    duration: "Per project",
    subtitle: "New Entrants & Distributor Sourcing",
    description:
      "For companies new to Africa: market selection, partner search and vetting, and launch planning. For African distributors: connection to quality Indian and global suppliers.",
    deliverables: [
      "Country Selection & Regulatory Mapping",
      "Distributor / Principal Search & Vetting",
      "Commercial Launch & Registration Roadmap",
    ],
  },
  {
    id: "growth-retainer",
    title: "Monthly Growth Retainer",
    duration: "Minimum 6 months",
    subtitle: "Monthly Reviews & Dashboards",
    description:
      "Ongoing advice, a monthly performance review and dashboard tracking, so growth does not fade after the project ends.",
    deliverables: [
      "Monthly Leadership Performance Review",
      "Sales, Stock & Collections Dashboard",
      "Continuous Course Correction",
    ],
  },
];

// Keep alias for any component referencing SIX_WAYS_SERVICES
export const SIX_WAYS_SERVICES = EIGHT_SERVICES;

export const ADDITIONAL_SUPPORT: AdditionalSupportItem[] = [
  {
    title: "Route-to-Market",
    description:
      "Decide how products reach hospitals, pharmacies and clinics: distributor, sub-distributors, direct tender sales or a mix.",
    accent: "teal",
  },
  {
    title: "Vendor & Partner Matchmaking",
    description:
      "Shortlist, vet and connect Indian and global manufacturers with reliable African distributors—with full written commission disclosure.",
    accent: "white",
  },
  {
    title: "Sales & Tender Planning",
    description:
      "Pricing, margins, credit terms, territory quotas, and tender strategy across 44 African countries.",
    accent: "teal",
  },
];

export const PROBLEM_SOLUTIONS_TABLE: ProblemSolutionRow[] = [
  {
    problem: "No trained sales team, or one that depends on the owner",
    cost: "Sales stall when the owner is busy",
    solution:
      "Team structure, hiring profiles, KPIs, incentives and field-force training",
  },
  {
    problem: "Unclear brand and weak portfolio positioning",
    cost: "You compete only on price",
    solution:
      "Brand positioning, portfolio gap review and a doctor (KOL) engagement plan",
  },
  {
    problem: "Patchy coverage of hospitals, pharmacies and tenders",
    cost: "Missed accounts and unused territories",
    solution: "Territory mapping, channel strategy and call-planning systems",
  },
  {
    problem: "Little or no digital presence",
    cost: "Buyers cannot find or trust you online",
    solution:
      "Website, WhatsApp-led selling, LinkedIn and compliant lead generation",
  },
  {
    problem: "No sales tracking or targets",
    cost: "Problems are seen too late",
    solution: "Simple monthly dashboard and review routine",
  },
  {
    problem: "Over-reliance on one principal or product",
    cost: "One lost contract can hurt badly",
    solution: "Portfolio expansion and principal matchmaking",
  },
  {
    problem: "Leaders and teams lose motivation",
    cost: "High staff turnover",
    solution:
      "Leadership workshops led by experienced Indian industry leaders",
  },
];

export const PRICING_GUIDE_TABLE: PricingRow[] = [
  { service: "Business Health Diagnostic", range: "$1,500–$3,000" },
  { service: "Sales Team Building", range: "$6,000–$15,000" },
  { service: "Route-to-Market project", range: "$5,000–$12,000" },
  { service: "Brand and Portfolio project", range: "$4,000–$10,000" },
  {
    service: "Digital marketing setup",
    range: "$2,000–$5,000, then $500–$1,500/mo",
  },
  { service: "Leadership workshop (1–2 days)", range: "$1,500–$4,000 + travel" },
  {
    service: "Monthly growth retainer",
    range: "$1,000–$3,000/mo (min. 6 months)",
  },
];

export const PEOPLE_PILLARS: TeamPillar[] = [
  {
    title: "Founder-Led",
    badge: "20+ Years in Africa",
    description:
      "Led by Hukkim Bazith U—20+ years hands-on in African healthcare markets across 44 countries.",
  },
  {
    title: "Senior Associates",
    badge: "25–30 Years Experience",
    description:
      "Partners with 25–30 years each in the Indian healthcare industry as India business team owners and country sales heads.",
  },
  {
    title: "Operators, Not Advisors",
    badge: "Field-Tested",
    description:
      "Our team has worked in the field, managing distributors, training sales teams and launching brands in Indian and international markets.",
  },
  {
    title: "Local Partners",
    badge: "12 Focus Markets",
    description:
      "Deep on-ground support across 12 focus African markets, plus regulatory specialists for NAFDAC, PPB, and regional authorities.",
  },
];

export const COMPANY_VALUES: CompanyValue[] = [
  {
    title: "Practical first",
    description:
      "Every recommendation is something a team can act on next week.",
  },
  {
    title: "Honest about results",
    description:
      "We promise a clear process and measurable milestones, not guaranteed sales.",
  },
  {
    title: "Ethical in a high-risk sector",
    description:
      "We work to strict anti-corruption standards in every engagement, with full written disclosure of any introduction commissions.",
  },
  {
    title: "Local respect",
    description: "We build with local teams and partners, not around them.",
  },
  {
    title: "Long-term thinking",
    description:
      "We aim to make your business stronger, not dependent on us.",
  },
];

export const INDUSTRIES_SERVED: IndustryItem[] = [
  {
    title: "Pharmaceuticals",
    description:
      "Branded and generic medicine distributors and manufacturers who need field-force strength, brand building and wider coverage.",
  },
  {
    title: "Medical devices",
    description:
      "Importers and suppliers of consumables, diagnostics and devices who need clinical engagement and reliable channels.",
  },
  {
    title: "Medical equipment",
    description:
      "Suppliers selling into hospital tenders and private clinics who need tender strategy, service networks and strong relationships.",
  },
  {
    title: "Wider healthcare",
    description:
      "Other healthcare businesses that need help with business development, team building and marketing.",
  },
];

export const ENTER_AFRICA_ROADMAP = [
  {
    step: "01",
    title: "Choose your markets",
    description:
      "Compare countries on demand for your products, regulatory difficulty, competition, payment risk and logistics. Start with one or two, not many.",
  },
  {
    step: "02",
    title: "Understand the rules",
    description:
      "Map product registration, import licences, labelling and tender requirements with the local regulator (such as NAFDAC in Nigeria or PPB in Kenya). We work with regulatory specialists where needed.",
  },
  {
    step: "03",
    title: "Find and vet partners",
    description:
      "Shortlist distributors, check their reach, finances, reputation and team, and agree clear terms before you commit.",
  },
  {
    step: "04",
    title: "Set your route to market",
    description:
      "Decide how products reach hospitals, pharmacies and clinics: distributor, sub-distributors, direct tender sales or a mix.",
  },
  {
    step: "05",
    title: "Build the commercial plan",
    description:
      "Pricing, margins, credit terms, brand positioning, and a first-year sales target by territory.",
  },
  {
    step: "06",
    title: "Build the local team",
    description:
      "Hire, train and equip a field force or support your partner's team with training and incentives.",
  },
  {
    step: "07",
    title: "Launch and market",
    description:
      "Doctor and pharmacy engagement, local digital marketing and launch events.",
  },
  {
    step: "08",
    title: "Track and improve",
    description:
      "Monthly reviews with a simple dashboard: sales, stock, collections and team activity.",
  },
];

export const ENTER_AFRICA_AVOID = [
  "Wrong-partner mistakes",
  "Registration delays",
  "Unpaid invoices",
  "Stock that sits unsold",
  "A brand nobody trusts",
];

export const WHY_GRONX_REASONS = [
  {
    number: "01",
    title: "We have done this ourselves.",
    description:
      "Our founder has worked in African markets for 20+ years and covered 44 countries, and our 12 focus markets have grown exceptionally well with our guidance. Our advice comes from the field, not from a textbook.",
  },
  {
    number: "02",
    title: "We know both sides.",
    description:
      "Our team has deep experience in the Indian market and in international markets, so we understand manufacturers and distributors alike.",
  },
  {
    number: "03",
    title: "Healthcare only.",
    description:
      "Pharma, medical devices and medical equipment are all we do. We know the regulators, the buyers and the tender cycle.",
  },
  {
    number: "04",
    title: "Senior experts, not juniors.",
    description:
      "Our associate partners have 25–30 years in the Indian healthcare industry, as India business team owners and country sales heads.",
  },
  {
    number: "05",
    title: "Motivation plus method.",
    description:
      "Leading Indian healthcare leaders inspire your team, and our systems turn that energy into daily habits.",
  },
  {
    number: "06",
    title: "Clear pricing and milestones.",
    description:
      "You know the cost, the deliverables and the timeline before you start.",
  },
  {
    number: "07",
    title: "Ethical by contract.",
    description:
      "An anti-corruption clause is part of every agreement, and we disclose any commission we may earn from introductions.",
  },
];

export const FIVE_STAGE_ENGAGEMENT = [
  {
    step: "01",
    title: "Discovery call (free, 30 minutes)",
    description: "We listen to your goals and challenges.",
  },
  {
    step: "02",
    title: "Diagnostic (2–3 weeks)",
    description:
      "We review your business and deliver a gap report and 12-month plan.",
  },
  {
    step: "03",
    title: "Proposal",
    description:
      "A fixed scope, milestones and price for the project you choose.",
  },
  {
    step: "04",
    title: "Delivery (2–4 months for most projects)",
    description:
      "Our consultants work with your team on the ground and online.",
  },
  {
    step: "05",
    title: "Review and retainer",
    description: "Monthly reviews keep growth on track.",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Discovery Call",
    description: "Free 30-minute call to listen to your goals and challenges.",
  },
  {
    step: "02",
    title: "Diagnostic (2–3 Weeks)",
    description:
      "Review Sales, Portfolio, Team, Finances & Territories and deliver a gap report and 12-month plan.",
  },
  {
    step: "03",
    title: "Proposal & Delivery",
    description:
      "Fixed scope, milestones and price, then 2–4 months of on-ground and online execution with your team.",
  },
  {
    step: "04",
    title: "Review & Retainer",
    description:
      "Monthly performance reviews, dashboards and ongoing advice so growth sticks.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Do you guarantee sales growth?",
    answer:
      "No honest advisor can. We guarantee a clear process, senior people and monthly milestones, and we measure results together against agreed KPIs.",
  },
  {
    question: "Which African countries do you cover?",
    answer:
      "We have worked across 44 African countries. Our 12 focus markets are Kenya, Ethiopia, Nigeria, South Africa, Tanzania, Uganda, Zambia, Zimbabwe, Rwanda, Cameroon, Ghana and Angola. We work with local partners in other regions.",
  },
  {
    question: "Do you handle product registration?",
    answer:
      "We guide the process and work with regulatory specialists in each country (such as NAFDAC in Nigeria or PPB in Kenya). Registration itself is carried out with the national regulator.",
  },
  {
    question: "Can you find a distributor for us?",
    answer:
      "Yes. We shortlist, vet and introduce distributors, then help you agree terms. If we earn any commission from an introduction, we disclose it in writing.",
  },
  {
    question: "How long until we see results?",
    answer:
      "Most projects run 2–4 months, and early signs such as team activity, new accounts and pipeline are typically visible within the first quarter.",
  },
  {
    question: "How do we get started?",
    answer:
      "Book a free 30-minute discovery call. If we are a good fit, we suggest a Business Health Diagnostic as the first step.",
  },
];
