import {
  Sparkles,
  TrendingUp,
  HeartHandshake,
  SprayCan,
  Megaphone,
  ShieldCheck,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  tagline: string;
  short: string;
  description: string;
  icon: LucideIcon;
  features: string[];
  image: string;
  outcomes: string[];
};

export const services: Service[] = [
  {
    slug: "listing-optimization",
    title: "Listing Optimization",
    tagline: "Turn browsers into bookers",
    short:
      "Professional photography direction, scroll-stopping titles, and amenity-rich descriptions that make your listing impossible to ignore.",
    description:
      "Your listing is your storefront. We rebuild it from the ground up — data-driven titles and descriptions, keyword-rich amenity lists, professional photo sequencing, and calendar-mapped highlights — so your property ranks higher, earns more clicks, and converts more bookings.",
    icon: Sparkles,
    image: "/images/service-listing.jpg",
    features: [
      "Full listing audit against 40+ ranking signals",
      "Scroll-stopping headline & description rewrite",
      "Photo sequencing & staging guidance",
      "Amenity & house-rule optimization",
      "Search-ranking keyword research",
      "A/B-tested updates every quarter",
    ],
    outcomes: ["+38% average booking conversion", "Higher search placement on Airbnb & Vrbo", "A consistent, on-brand presentation"],
  },
  {
    slug: "dynamic-pricing-strategy",
    title: "Dynamic Pricing Strategy",
    tagline: "Never leave money on the table",
    short:
      "Algorithm-backed pricing that reacts to demand, seasonality, and local events so you capture maximum revenue per night.",
    description:
      "Static pricing leaks revenue every week. We pair market data, competitor benchmarking, and local demand drivers — events, holidays, seasons — to set a nightly rate that fills your calendar and maximizes yield, without the guesswork.",
    icon: TrendingUp,
    image: "/images/service-pricing.jpg",
    features: [
      "Daily rate recommendations by channel",
      "Competitor & market benchmarking",
      "Seasonality and event-calendar mapping",
      "Minimum-stay optimization",
      "Last-minute discount guardrails",
      "Monthly revenue performance reviews",
    ],
    outcomes: ["+27% average ADR growth", "Fewer vacant nights in shoulder seasons", "Clear price confidence, every day"],
  },
  {
    slug: "guest-experience-systems",
    title: "Guest Experience Systems",
    tagline: "Five-star reviews, on repeat",
    short:
      "Automated welcome flows, smart-home touches, and review-generation systems that turn every stay into a rave review.",
    description:
      "Great reviews are engineered, not hoped for. We design the full guest journey — pre-arrival guides, frictionless check-in, hospitality touches, mid-stay check-ins, and timed review requests — so five-star feedback becomes your property's default setting.",
    icon: HeartHandshake,
    image: "/images/service-guest.jpg",
    features: [
      "Automated pre-arrival & welcome messaging",
      "Digital guidebook & local recommendations",
      "Smart-lock and check-in setup",
      "Guest-feedback loops & issue resolution",
      "Review-generation sequences",
      "Guest-scoring dashboard",
    ],
    outcomes: ["4.9★ average guest rating", "Repeat-guest rate above 30%", "Review volume up 3x"],
  },
  {
    slug: "cleaning-turnover-management",
    title: "Cleaning & Turnover Management",
    tagline: "Flawless turnovers, every time",
    short:
      "Standardized cleaning checklists, vendor management, and smart scheduling that keep your property guest-ready with zero drama.",
    description:
      "Back-to-back bookings live or die on turnover. We build your cleaning playbook — vendor sourcing and vetting, itemized checklists, supply restocking schedules, and quality inspections — so every guest arrives to a flawless property.",
    icon: SprayCan,
    image: "/images/service-cleaning.jpg",
    features: [
      "Cleaning vendor sourcing & contracts",
      "60-point turnover checklist system",
      "Supply inventory & restocking plans",
      "Quality inspections & photo verification",
      "Backup-cleaner contingency network",
      "Turnover cost benchmarking",
    ],
    outcomes: ["Zero turnover-related cancellations", "Cleaning costs down 15%", "Back-to-back booking confidence"],
  },
  {
    slug: "short-term-rental-marketing",
    title: "Short-Term Rental Marketing",
    tagline: "Get found, get booked, get famous",
    short:
      "Cross-channel marketing that drives direct bookings, builds your brand, and fills gaps in your calendar.",
    description:
      "Relying on one platform caps your potential. We build your direct-booking engine — a high-converting website, paid ads, social content, email nurture, and referral incentives — so you own your audience and keep more of every dollar.",
    icon: Megaphone,
    image: "/images/service-marketing.jpg",
    features: [
      "Direct-booking website & checkout",
      "Google & Meta paid campaigns",
      "Instagram & TikTok content engine",
      "Email lists & seasonal promotions",
      "Partner & corporate stay programs",
      "Attribution & ROI reporting",
    ],
    outcomes: ["Direct bookings up to 35% of nights", "Booking-platform fees slashed", "A brand guests remember"],
  },
  {
    slug: "local-compliance-permits",
    title: "Local Compliance & Permits",
    tagline: "Stay legal, stay open",
    short:
      "Permit navigation, zoning checks, tax registration, and ordinance monitoring that keep your rental compliant in every jurisdiction.",
    description:
      "Short-term rental rules change fast, and one violation can cost you your license. We research and monitor the local landscape — permits, zoning, occupancy taxes, safety codes, and HOA rules — and keep your operation fully compliant, everywhere.",
    icon: ShieldCheck,
    image: "/images/service-compliance.jpg",
    features: [
      "Permit & license application management",
      "Zoning and HOA rule analysis",
      "Occupancy-tax registration & filings",
      "Safety-code & insurance reviews",
      "Ordinance-change monitoring",
      "Compliance audit reports",
    ],
    outcomes: ["100% permit compliance", "Zero fines or stop-work orders", "Peace of mind in every jurisdiction"],
  },
  {
    slug: "owner-training-onboarding",
    title: "Owner Training & Onboarding",
    tagline: "Run your rental like a pro",
    short:
      "Hands-on coaching and playbooks that turn new and aspiring hosts into confident, profitable operators.",
    description:
      "Whether you're onboarding a first rental or leveling up an existing portfolio, our structured training covers strategy, operations, and hospitality — with playbooks, live coaching calls, and a community of owners behind you.",
    icon: GraduationCap,
    image: "/images/service-training.jpg",
    features: [
      "Structured 6-week host onboarding program",
      "Revenue & operations playbooks",
      "1:1 coaching calls with a strategist",
      "Team training for co-hosts & staff",
      "Performance dashboards & KPIs",
      "Owner community & live Q&As",
    ],
    outcomes: ["Confident, profitable hosting in 6 weeks", "Consistent execution across your team", "Lifetime access to playbooks"],
  },
];

export const stats = [
  { value: "12+", label: "Years in hospitality" },
  { value: "340+", label: "Properties optimized" },
  { value: "$48M", label: "Owner revenue generated" },
  { value: "92%", label: "Average occupancy" },
];

export const features = [
  {
    icon: TrendingUp,
    title: "Revenue-first strategy",
    desc: "Every recommendation ties back to one goal: more profitable nights on your calendar.",
  },
  {
    icon: Sparkles,
    title: "Data-driven decisions",
    desc: "Market analytics, competitor benchmarks, and performance dashboards — no guesswork.",
  },
  {
    icon: HeartHandshake,
    title: "White-glove service",
    desc: "A dedicated strategist who answers fast and treats your property like their own.",
  },
  {
    icon: ShieldCheck,
    title: "Compliance coverage",
    desc: "We monitor permits, taxes, and local rules so you can host without the headache.",
  },
  {
    icon: Megaphone,
    title: "Multi-channel growth",
    desc: "Airbnb, Vrbo, direct bookings, and beyond — one strategy across every channel.",
  },
  {
    icon: GraduationCap,
    title: "You stay in control",
    desc: "Full transparency and training. You own the property, the data, and the decisions.",
  },
];

export const testimonials = [
  {
    quote:
      "HostPro rebuilt our listing and pricing in week one. Occupancy went from 58% to 91% in three months — we added $42,000 in revenue in a single season.",
    name: "Sarah Mitchell",
    role: "Owner, Coastal Haven · Myrtle Beach, SC",
  },
  {
    quote:
      "The guest-experience system they designed is unreal. We hit 4.9 stars and our first Superhost badge within two quarters.",
    name: "David & Priya Raman",
    role: "Owners, two properties · Austin, TX",
  },
  {
    quote:
      "Their cleaning and turnover playbook removed every headache from back-to-back bookings. I finally take weekends off.",
    name: "Marcus Chen",
    role: "Owner-operator · Nashville, TN",
  },
  {
    quote:
      "Compliance was a nightmare until HostPro took over permits and tax filings. Zero fines, zero stress, fully legal.",
    name: "Elena Rodriguez",
    role: "Portfolio owner (6 units) · Orlando, FL",
  },
  {
    quote:
      "The training program paid for itself in a month. As a first-time host, I felt confident from day one — my cabin is now a consistent 4.8-star earner.",
    name: "Tom Whitfield",
    role: "First-time host · Asheville, NC",
  },
  {
    quote:
      "Direct bookings went from zero to 30% of nights in one year. HostPro's marketing engine is worth every penny.",
    name: "Jessica Nguyen",
    role: "Owner, The Ivy Loft · Chicago, IL",
  },
];

export const projects = [
  {
    name: "Coastal Haven",
    location: "Myrtle Beach, SC",
    image: "/images/project-coastal.jpg",
    challenge: "A beautiful 4-bed beach house stuck at 55% occupancy with flat pricing and an outdated listing.",
    solution: "Full listing rebuild, dynamic pricing rollout, and a new guest-experience flow.",
    metrics: [
      { label: "Occupancy", value: "55% → 93%" },
      { label: "ADR growth", value: "+31%" },
      { label: "Annual revenue", value: "+$58,400" },
    ],
  },
  {
    name: "Alpine Retreat",
    location: "Asheville, NC",
    image: "/images/project-cabin.jpg",
    challenge: "A mountain cabin with strong summer demand but dead shoulder seasons and weak reviews.",
    solution: "Seasonal pricing strategy, marketing engine, and a review-generation system.",
    metrics: [
      { label: "Shoulder-season nights", value: "+64%" },
      { label: "Rating", value: "4.4 → 4.9" },
      { label: "Annual revenue", value: "+$36,100" },
    ],
  },
  {
    name: "The Downtown Loft",
    location: "Nashville, TN",
    image: "/images/project-loft.jpg",
    challenge: "A downtown loft competing against 400+ listings with no brand and heavy platform dependence.",
    solution: "Direct-booking site, paid ads, corporate-stay program, and compliance setup.",
    metrics: [
      { label: "Direct bookings", value: "0 → 32% of nights" },
      { label: "Revenue per night", value: "+26%" },
      { label: "Fees saved", value: "$11,200/yr" },
    ],
  },
];

export const faqs = [
  {
    q: "How quickly will I see results?",
    a: "Most owners see measurable movement in 30 days — typically faster for listing optimization and pricing. Full revenue transformation usually compounds over the first 60–90 days as reviews and rankings build.",
  },
  {
    q: "Do you manage the property or consult?",
    a: "We're a consulting studio, not a property manager. We build the strategy, systems, and playbooks — and we can optionally plug into your existing manager, cleaners, or co-host so you stay in control of operations.",
  },
  {
    q: "What does a typical engagement cost?",
    a: "Engagements start at $499/month for a single property. Most owners see the fee covered by the first month's revenue lift. See our pricing page for plans, and every plan starts with a free strategy call.",
  },
  {
    q: "Do you work with properties outside the US?",
    a: "Yes — most of our systems are platform-agnostic and work anywhere. Compliance services are tailored to your local jurisdiction, wherever that is.",
  },
  {
    q: "What platforms do you support?",
    a: "Airbnb, Vrbo, Booking.com, direct booking via your own site, and any channel manager in between. We optimize at the strategy level, not just per-listing.",
  },
  {
    q: "Is there a long-term contract?",
    a: "No. All plans are month-to-month after an initial 90-day onboarding period. We keep clients with results, not contracts.",
  },
];

export const plans = [
  {
    name: "Starter",
    price: "$499",
    cadence: "/month",
    desc: "For owners of 1–2 properties ready to optimize.",
    popular: false,
    features: [
      "Listing optimization audit",
      "Dynamic pricing setup",
      "Guest experience templates",
      "Monthly performance review",
      "Email & chat support",
    ],
    cta: "Start with Starter",
  },
  {
    name: "Growth",
    price: "$999",
    cadence: "/month",
    desc: "For owners serious about revenue growth.",
    popular: true,
    features: [
      "Everything in Starter",
      "Full marketing engine (paid + organic)",
      "Cleaning & turnover playbook",
      "Review-generation system",
      "Bi-weekly strategy calls",
      "Priority support",
    ],
    cta: "Start with Growth",
  },
  {
    name: "Portfolio",
    price: "$1,999",
    cadence: "/month",
    desc: "For owners and operators with 5+ properties.",
    popular: false,
    features: [
      "Everything in Growth",
      "Portfolio-wide pricing intelligence",
      "Compliance & permits management",
      "Team & owner training program",
      "Dedicated strategist",
      "Quarterly on-site visits",
    ],
    cta: "Start with Portfolio",
  },
];
