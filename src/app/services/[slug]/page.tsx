import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, TrendingUp } from "lucide-react";
import { services } from "@/lib/data";
import { FadeIn } from "@/components/motion";
import { CTA } from "@/components/cta";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return { title: "Service not found" };
  return {
    title: service.title,
    description: service.short,
    openGraph: {
      title: `${service.title} — HostPro Rental Consulting`,
      description: service.short,
      images: [{ url: service.image, width: 1200, height: 675 }],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <>
      <section className="mx-auto max-w-7xl px-4 pb-12 pt-32 sm:px-6 lg:pt-40">
        <FadeIn>
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted-foreground">
            <Link href="/services" className="transition hover:text-primary">
              Services
            </Link>
            <span className="mx-2 text-accent">/</span>
            <span className="text-foreground/70">{service.title}</span>
          </nav>
        </FadeIn>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <FadeIn>
              <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-primary">
                <service.icon className="size-4 text-accent" /> {service.tagline}
              </span>
            </FadeIn>
            <FadeIn delay={0.08}>
              <h1 className="mt-6 font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">
                {service.title}
              </h1>
            </FadeIn>
            <FadeIn delay={0.16}>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
                {service.description}
              </p>
            </FadeIn>
            <FadeIn delay={0.24}>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/contact" className="btn-gradient">
                  Get a Free Quote <ArrowRight className="size-4" />
                </Link>
                <Link href="/pricing" className="btn-glass">
                  View Pricing
                </Link>
              </div>
            </FadeIn>
          </div>
          <FadeIn delay={0.2} className="relative">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-tr from-primary/15 to-accent/25 blur-2xl"
              />
              <Image
                src={service.image}
                alt={`${service.title} — ${service.tagline}`}
                width={1200}
                height={675}
                priority
                className="relative aspect-[16/10] w-full rounded-3xl border border-white/70 object-cover shadow-2xl"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-bold tracking-tight">
            What&apos;s included
          </h2>
        </FadeIn>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {service.features.map((f, i) => (
            <FadeIn key={f} delay={(i % 3) * 0.08}>
              <div className="glass flex h-full items-start gap-3 rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-lg">
                <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                  <Check className="size-4" />
                </span>
                <p className="text-sm font-medium leading-relaxed text-foreground/85">{f}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6">
        <FadeIn>
          <div className="glass relative overflow-hidden rounded-3xl p-10 shadow-xl">
            <div aria-hidden="true" className="blob -top-20 -right-16 size-64 bg-accent/20" />
            <h2 className="relative font-heading text-2xl font-bold tracking-tight">
              Outcomes you can expect
            </h2>
            <ul className="relative mt-6 grid gap-4 sm:grid-cols-3">
              {service.outcomes.map((o) => (
                <li
                  key={o}
                  className="flex items-center gap-3 rounded-2xl border border-border/60 bg-white/50 p-4 text-sm font-semibold text-primary"
                >
                  <TrendingUp className="size-5 shrink-0 text-accent" /> {o}
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>
      </section>

      <CTA />
    </>
  );
}
