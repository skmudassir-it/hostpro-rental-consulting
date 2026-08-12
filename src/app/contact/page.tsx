import type { Metadata } from "next";
import Image from "next/image";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { FadeIn } from "@/components/motion";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact Us — Free Strategy Call",
  description:
    "Talk to a HostPro strategist. Free 30-minute consultation, response within 24 hours — for owners of any size short-term rental.",
};

const channels = [
  {
    icon: Phone,
    title: "Call us",
    lines: ["+1 (555) 010-2026", "Mon–Fri, 9am–6pm ET"],
    href: "tel:+15550102026",
  },
  {
    icon: Mail,
    title: "Email us",
    lines: ["hello@hostproconsulting.com", "We reply within 24 hours"],
    href: "mailto:hello@hostproconsulting.com",
  },
  {
    icon: MapPin,
    title: "Visit us",
    lines: ["1200 Harborview Drive, Suite 300", "Charleston, SC 29401"],
    href: "https://maps.google.com/?q=Charleston+SC",
  },
  {
    icon: Clock,
    title: "Response time",
    lines: ["< 24 hours for quotes", "Same-day for active clients"],
    href: null,
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 pb-10 pt-36 sm:px-6 lg:pt-44">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <h1 className="font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">
            Let&apos;s talk about <span className="text-gradient">your property</span>
          </h1>
          <p className="mt-5 text-lg text-muted-foreground">
            Book a free 30-minute strategy call. We&apos;ll review your listing, spot the biggest
            opportunities, and map your first 90 days — no obligation.
          </p>
        </FadeIn>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {channels.map((c, i) => (
            <FadeIn key={c.title} delay={i * 0.08}>
              <div className="glass flex h-full flex-col rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl">
                <span className="flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-[#1a6f85] text-white shadow-md">
                  <c.icon className="size-5" />
                </span>
                <h2 className="mt-4 font-heading text-base font-semibold text-foreground">{c.title}</h2>
                {c.lines.map((l) => (
                  <p key={l} className="mt-1 text-sm text-muted-foreground">
                    {l}
                  </p>
                ))}
                {c.href && (
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel={c.href.startsWith("http") ? "noreferrer" : undefined}
                    className="mt-3 text-sm font-semibold text-primary transition hover:text-accent"
                  >
                    Get in touch →
                  </a>
                )}
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          <FadeIn className="relative">
            <div className="relative h-full min-h-80">
              <div
                aria-hidden="true"
                className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-tr from-primary/15 to-accent/25 blur-2xl"
              />
              <Image
                src="/images/contact.jpg"
                alt="Warm, sunlit welcome desk at the HostPro studio"
                width={1200}
                height={750}
                className="relative aspect-[16/11] w-full rounded-3xl border border-white/70 object-cover shadow-2xl"
              />
              <div className="glass-strong absolute bottom-5 left-5 max-w-xs rounded-2xl p-5 shadow-xl">
                <p className="text-sm font-semibold text-primary">Free strategy call</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Every engagement starts with a no-obligation review of your listing and a
                  revenue-growth roadmap.
                </p>
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="glass rounded-3xl p-8 shadow-xl sm:p-10">
              <h2 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
                Send us a message
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Prefer email? Write to hello@hostproconsulting.com — or use this form and we&apos;ll
                get right back to you.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
