import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Star, TrendingUp, Quote as QuoteIcon } from "lucide-react";
import { services, stats, features, testimonials, faqs } from "@/lib/data";
import { FadeIn } from "@/components/motion";
import { Carousel } from "@/components/embla";
import { CTA } from "@/components/cta";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "Short-Term Rental Consulting — Maximize Occupancy & Revenue",
  description:
    "HostPro Rental Consulting helps property owners maximize occupancy, revenue, and guest experience with listing optimization, dynamic pricing, operations, marketing, and compliance.",
};

const SITE_URL = "https://hostpro-rental-consulting.amsitservices.com";

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#business`,
  name: "HostPro Rental Consulting",
  description:
    "Short-term rental consulting studio helping property owners maximize occupancy, revenue and guest experience.",
  url: SITE_URL,
  telephone: "+1-555-010-2026",
  email: "hello@hostproconsulting.com",
  image: `${SITE_URL}/images/og.jpg`,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1200 Harborview Drive, Suite 300",
    addressLocality: "Charleston",
    addressRegion: "SC",
    postalCode: "29401",
    addressCountry: "US",
  },
  geo: { "@type": "GeoCoordinates", latitude: 32.7765, longitude: -79.9311 },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "18:00",
  },
  sameAs: ["https://facebook.com", "https://instagram.com", "https://linkedin.com"],
};

export default function HomePage() {
  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 pb-16 pt-32 sm:px-6 lg:grid-cols-2 lg:pt-40">
          <div>
            <FadeIn>
              <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-primary">
                <Star className="size-4 fill-accent text-accent" /> Rated 4.9/5 by 340+ property owners
              </span>
            </FadeIn>
            <FadeIn delay={0.08}>
              <h1 className="mt-6 font-heading text-4xl font-extrabold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                Turn your rental into a <span className="text-gradient">revenue machine</span>
              </h1>
            </FadeIn>
            <FadeIn delay={0.16}>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
                HostPro Rental Consulting helps property owners maximize occupancy, revenue, and
                five-star guest experiences — from listing optimization and dynamic pricing to
                operations, marketing, and compliance.
              </p>
            </FadeIn>
            <FadeIn delay={0.24}>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/contact" className="btn-gradient">
                  Get a Free Quote <ArrowRight className="size-4" />
                </Link>
                <Link href="/services" className="btn-glass">
                  Explore Services
                </Link>
              </div>
            </FadeIn>
            <FadeIn delay={0.32}>
              <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <BadgeCheck className="size-4 text-primary" /> No long-term contracts
                </li>
                <li className="flex items-center gap-2">
                  <BadgeCheck className="size-4 text-primary" /> Results in 30 days
                </li>
                <li className="flex items-center gap-2">
                  <BadgeCheck className="size-4 text-primary" /> Dedicated strategist
                </li>
              </ul>
            </FadeIn>
          </div>

          <FadeIn delay={0.2} className="relative">
            <div className="relative mx-auto max-w-xl">
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-primary/20 to-accent/30 blur-2xl"
              />
              <Image
                src="/images/hero.jpg"
                alt="Bright modern vacation rental living room bathed in warm sunlight"
                width={1200}
                height={750}
                priority
                className="relative aspect-[16/10] w-full rounded-3xl border border-white/70 object-cover shadow-2xl"
              />
              <div className="glass-strong absolute -bottom-6 left-6 flex items-center gap-3 rounded-2xl px-5 py-4 shadow-xl">
                <span className="flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-[#1a6f85] text-white">
                  <TrendingUp className="size-5" />
                </span>
                <span>
                  <span className="block text-xs text-muted-foreground">Avg. revenue lift</span>
                  <span className="font-heading text-xl font-bold text-primary">+43%</span>
                </span>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ================= STATS STRIP ================= */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6" aria-label="HostPro results">
        <FadeIn>
          <div className="glass grid grid-cols-2 gap-8 rounded-3xl px-6 py-10 shadow-xl sm:px-10 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-heading text-4xl font-extrabold text-primary sm:text-5xl">{s.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* ================= WHY HOSTPRO (FEATURES) ================= */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            Why owners choose <span className="text-gradient">HostPro</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            A consulting studio built for modern short-term rental operators — part strategist,
            part operator, part growth team.
          </p>
        </FadeIn>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <FadeIn key={f.title} delay={i * 0.08}>
              <div className="glass group h-full rounded-2xl p-8 transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl">
                <span className="flex size-13 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-[#1a6f85] text-white shadow-md transition group-hover:scale-105">
                  <f.icon className="size-6" />
                </span>
                <h3 className="mt-5 font-heading text-lg font-semibold text-foreground">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ================= SERVICES GRID ================= */}
      <section className="bg-gradient-to-b from-transparent to-primary/[0.04]">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
          <FadeIn className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
              Services built for <span className="text-gradient">every rental</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Seven proven systems. One dedicated strategist. Your property, fully optimized.
            </p>
          </FadeIn>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <FadeIn key={s.slug} delay={(i % 3) * 0.08}>
                <Link
                  href={`/services/${s.slug}`}
                  className="glass group block h-full overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={s.image}
                      alt={`${s.title} — ${s.tagline}`}
                      width={640}
                      height={400}
                      className="size-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute bottom-3 left-3 flex size-10 items-center justify-center rounded-xl bg-white/85 text-primary shadow backdrop-blur">
                      <s.icon className="size-5" />
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading text-lg font-semibold text-foreground">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.short}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition group-hover:gap-2.5">
                      Learn more <ArrowRight className="size-4" />
                    </span>
                  </div>
                </Link>
              </FadeIn>
            ))}
            <FadeIn delay={0.16}>
              <Link
                href="/contact"
                className="flex h-full min-h-64 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-primary/25 p-8 text-center transition hover:border-accent/60 hover:bg-white/50"
              >
                <p className="font-heading text-xl font-bold text-primary">Not sure where to start?</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Book a free 30-minute strategy call and we&apos;ll map your first 90 days.
                </p>
                <span className="btn-gradient mt-6 !px-6 !py-3 text-sm">Book a free call</span>
              </Link>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            Owners who <span className="text-gradient">trust HostPro</span>
          </h2>
          <p className="mt-4 text-muted-foreground">Real results from real short-term rental owners.</p>
        </FadeIn>
        <FadeIn delay={0.1} className="mt-14">
          <Carousel>
            {testimonials.map((t) => (
              <figure key={t.name} className="glass flex h-full flex-col rounded-2xl p-8">
                <QuoteIcon className="size-8 text-accent/70" />
                <div className="mt-3 flex gap-1" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-accent text-accent" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground/85">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 border-t border-border/60 pt-4">
                  <p className="font-heading text-sm font-semibold text-primary">{t.name}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{t.role}</p>
                </figcaption>
              </figure>
            ))}
          </Carousel>
        </FadeIn>
      </section>

      {/* ================= FAQ ================= */}
      <section className="bg-gradient-to-b from-transparent to-primary/[0.04]">
        <div className="mx-auto max-w-3xl px-4 py-24 sm:px-6">
          <FadeIn className="text-center">
            <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
              Frequently asked <span className="text-gradient">questions</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.1} className="mt-10">
            <Accordion defaultValue={["faq-0"]} className="glass rounded-3xl p-6 sm:p-8">
              {faqs.map((f, i) => (
                <AccordionItem key={f.q} value={`faq-${i}`} className="px-2 py-1">
                  <AccordionTrigger className="py-4 text-base font-semibold text-foreground">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </FadeIn>
        </div>
      </section>

      <CTA />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />
    </>
  );
}
