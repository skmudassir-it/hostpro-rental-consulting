import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/motion";

export function CTA() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <FadeIn>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary via-[#145f72] to-[#0b3a47] px-6 py-16 text-center text-white shadow-2xl sm:px-12">
          <div aria-hidden="true" className="blob -top-24 -right-16 size-72 bg-accent/30" />
          <div aria-hidden="true" className="blob -bottom-28 -left-16 size-80 bg-white/10" />
          <h2 className="relative font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to unlock your property&apos;s full potential?
          </h2>
          <p className="relative mx-auto mt-4 max-w-2xl text-white/80">
            Join 340+ property owners who trust HostPro to fill their calendars, lift their rates, and
            earn five-star reviews — every single month.
          </p>
          <div className="relative mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-8 py-4 font-semibold text-[#241503] shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
            >
              Get a Free Quote <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-8 py-4 font-semibold text-white backdrop-blur transition hover:bg-white/10"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
