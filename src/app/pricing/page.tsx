import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Check, Sparkles } from "lucide-react";
import { plans, faqs } from "@/lib/data";
import { FadeIn } from "@/components/motion";
import { CTA } from "@/components/cta";
import { QuoteForm } from "@/components/quote-form";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Pricing & Plans",
  description:
    "Transparent, month-to-month consulting plans for short-term rental owners — Starter, Growth, and Portfolio. Free strategy call included.",
};

export default function PricingPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 pb-8 pt-36 sm:px-6 lg:pt-44">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-primary">
            <Sparkles className="size-4 text-accent" /> Simple, transparent pricing
          </span>
          <h1 className="mt-6 font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">
            Plans that <span className="text-gradient">pay for themselves</span>
          </h1>
          <p className="mt-5 text-lg text-muted-foreground">
            Most owners cover their plan in the first month&apos;s revenue lift. No setup fees, no
            long-term contracts — cancel after 90 days if you&apos;re not thrilled.
          </p>
        </FadeIn>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-3">
          {plans.map((p, i) => (
            <FadeIn key={p.name} delay={i * 0.08} className="h-full">
              <div
                className={cn(
                  "glass relative flex h-full flex-col rounded-3xl p-8 transition duration-300 hover:-translate-y-1 hover:shadow-2xl",
                  p.popular
                    ? "border-accent/60 shadow-xl shadow-accent/10"
                    : "hover:border-accent/40"
                )}
              >
                {p.popular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-accent to-[#f2c078] px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-[#241503] shadow-md">
                    Most popular
                  </span>
                )}
                <h2 className="font-heading text-xl font-bold text-foreground">{p.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{p.desc}</p>
                <p className="mt-6 flex items-baseline gap-1">
                  <span className="font-heading text-5xl font-extrabold text-primary">{p.price}</span>
                  <span className="text-sm text-muted-foreground">{p.cadence}</span>
                </p>
                <ul className="mt-8 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-foreground/85">
                      <BadgeCheck className="mt-0.5 size-4 shrink-0 text-accent" /> {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={cn(
                    "mt-8 inline-flex items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold transition",
                    p.popular
                      ? "bg-gradient-to-r from-primary to-[#1a6f85] text-white shadow-lg hover:-translate-y-0.5 hover:shadow-xl"
                      : "border border-primary/30 bg-white/60 text-primary hover:bg-white"
                  )}
                >
                  {p.cta} <ArrowRight className="size-4" />
                </Link>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <FadeIn className="text-center">
          <h2 className="font-heading text-3xl font-bold tracking-tight">
            Pricing <span className="text-gradient">questions</span>
          </h2>
        </FadeIn>
        <FadeIn delay={0.1} className="mt-10">
          <Accordion defaultValue={["faq-0"]} className="glass rounded-3xl p-6 sm:p-8">
            {faqs.slice(0, 4).map((f, i) => (
              <AccordionItem key={f.q} value={`faq-${i}`} className="px-2 py-1">
                <AccordionTrigger className="py-4 text-base font-semibold text-foreground">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </FadeIn>
      </section>

      <section id="quote" className="mx-auto max-w-3xl px-4 pb-8 sm:px-6">
        <FadeIn>
          <div className="glass rounded-3xl p-8 shadow-xl sm:p-10">
            <div className="mb-8 text-center">
              <h2 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
                Get your free quote
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Tell us about your property and we&apos;ll recommend the right plan.
              </p>
            </div>
            <QuoteForm />
          </div>
        </FadeIn>
      </section>

      <CTA />
    </>
  );
}
