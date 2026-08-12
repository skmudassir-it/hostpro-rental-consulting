import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { services } from "@/lib/data";
import { FadeIn } from "@/components/motion";
import { CTA } from "@/components/cta";

export const metadata: Metadata = {
  title: "Services — Listing, Pricing, Operations & More",
  description:
    "Seven proven short-term rental consulting services: listing optimization, dynamic pricing, guest experience, cleaning operations, marketing, compliance, and owner training.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 pb-8 pt-36 sm:px-6 lg:pt-44">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-primary">
            <CheckCircle2 className="size-4 text-accent" /> Seven proven systems
          </span>
          <h1 className="mt-6 font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">
            Services for every <span className="text-gradient">stage of hosting</span>
          </h1>
          <p className="mt-5 text-lg text-muted-foreground">
            Whether you&apos;re launching your first listing, fighting flat occupancy, or scaling a
            portfolio — HostPro has a system for it.
          </p>
        </FadeIn>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((s, i) => (
            <FadeIn key={s.slug} delay={(i % 2) * 0.08}>
              <Link
                href={`/services/${s.slug}`}
                className="glass group flex h-full flex-col overflow-hidden rounded-3xl transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl sm:flex-row"
              >
                <div className="relative aspect-[16/9] overflow-hidden sm:aspect-auto sm:w-2/5">
                  <Image
                    src={s.image}
                    alt={`${s.title} — ${s.tagline}`}
                    width={480}
                    height={300}
                    className="size-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-[#1a6f85] text-white shadow-md">
                    <s.icon className="size-5" />
                  </span>
                  <h2 className="mt-4 font-heading text-xl font-bold text-foreground">{s.title}</h2>
                  <p className="mt-1 text-sm font-medium text-accent">{s.tagline}</p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{s.short}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition group-hover:gap-2.5">
                    View service <ArrowRight className="size-4" />
                  </span>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </section>

      <CTA />
    </>
  );
}
