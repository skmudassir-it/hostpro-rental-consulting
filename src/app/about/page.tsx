import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, LineChart, Users2, ShieldCheck } from "lucide-react";
import { stats } from "@/lib/data";
import { FadeIn } from "@/components/motion";
import { CTA } from "@/components/cta";

export const metadata: Metadata = {
  title: "About Us — The Team Behind HostPro",
  description:
    "HostPro Rental Consulting is a team of former property managers, revenue strategists, and hospitality veterans who have optimized 340+ short-term rentals.",
};

const values = [
  {
    icon: Compass,
    title: "Owner-first, always",
    desc: "We succeed only when your revenue grows. Every recommendation is measured against your bottom line.",
  },
  {
    icon: LineChart,
    title: "Evidence over opinion",
    desc: "Market data, platform analytics, and guest feedback drive every decision — never hunches.",
  },
  {
    icon: Users2,
    title: "Hospitality at heart",
    desc: "We started as hosts. We still think like guests, and we sweat the details that earn five stars.",
  },
  {
    icon: ShieldCheck,
    title: "Radical transparency",
    desc: "Clear pricing, honest timelines, and full access to your data. No black boxes, ever.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 pb-12 pt-36 sm:px-6 lg:pt-44">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <FadeIn>
              <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-primary">
                <Compass className="size-4 text-accent" /> Since 2014
              </span>
            </FadeIn>
            <FadeIn delay={0.08}>
              <h1 className="mt-6 font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">
                We make short-term rentals <span className="text-gradient">work harder</span>
              </h1>
            </FadeIn>
            <FadeIn delay={0.16}>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                HostPro started as two friends managing a single beach condo. Twelve years and 340+
                properties later, we&apos;re a full consulting studio — but we still run every
                engagement with the same obsession: fill the calendar, lift the rate, and make
                guests rave.
              </p>
            </FadeIn>
            <FadeIn delay={0.24}>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                Today our strategists combine hands-on hosting experience with revenue analytics,
                hospitality design, and compliance expertise — so owners get a complete growth team
                without the overhead of hiring one.
              </p>
            </FadeIn>
            <FadeIn delay={0.32}>
              <Link href="/contact" className="btn-gradient mt-8">
                Work With Us <ArrowRight className="size-4" />
              </Link>
            </FadeIn>
          </div>
          <FadeIn delay={0.2} className="relative">
            <div className="relative mx-auto max-w-xl">
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-primary/15 to-accent/25 blur-2xl"
              />
              <Image
                src="/images/about.jpg"
                alt="The HostPro consulting team collaborating in a bright modern studio"
                width={1200}
                height={750}
                priority
                className="relative aspect-[16/10] w-full rounded-3xl border border-white/70 object-cover shadow-2xl"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6" aria-label="HostPro in numbers">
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

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            What we <span className="text-gradient">believe</span>
          </h2>
        </FadeIn>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {values.map((v, i) => (
            <FadeIn key={v.title} delay={(i % 2) * 0.08}>
              <div className="glass h-full rounded-2xl p-8 transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-[#1a6f85] text-white shadow-md">
                  <v.icon className="size-6" />
                </span>
                <h3 className="mt-5 font-heading text-lg font-semibold text-foreground">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <CTA />
    </>
  );
}
