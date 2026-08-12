import type { Metadata } from "next";
import Image from "next/image";
import { FolderOpen } from "lucide-react";
import { projects } from "@/lib/data";
import { FadeIn } from "@/components/motion";
import { Carousel } from "@/components/embla";
import { CTA } from "@/components/cta";

export const metadata: Metadata = {
  title: "Case Studies & Results",
  description:
    "Real short-term rental transformations: occupancy, ADR, and revenue lifts from HostPro consulting engagements across the US.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 pb-8 pt-36 sm:px-6 lg:pt-44">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-primary">
            <FolderOpen className="size-4 text-accent" /> Case studies
          </span>
          <h1 className="mt-6 font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">
            Results you can <span className="text-gradient">measure</span>
          </h1>
          <p className="mt-5 text-lg text-muted-foreground">
            Every engagement is different — but the pattern isn&apos;t. Here&apos;s what happens
            when HostPro takes the wheel.
          </p>
        </FadeIn>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <FadeIn>
          <Carousel slideClass="embla__slide--single">
            {projects.map((p) => (
              <article key={p.name} className="glass overflow-hidden rounded-3xl shadow-xl">
                <div className="grid md:grid-cols-2">
                  <div className="relative aspect-[16/10] md:aspect-auto">
                    <Image
                      src={p.image}
                      alt={`${p.name} — ${p.location}`}
                      width={1200}
                      height={675}
                      className="size-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col p-8 sm:p-10">
                    <h2 className="font-heading text-2xl font-bold text-foreground">{p.name}</h2>
                    <p className="mt-1 text-sm font-medium text-accent">{p.location}</p>
                    <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground">
                      <p>
                        <span className="font-semibold text-foreground">The challenge: </span>
                        {p.challenge}
                      </p>
                      <p>
                        <span className="font-semibold text-foreground">The fix: </span>
                        {p.solution}
                      </p>
                    </div>
                    <div className="mt-8 grid grid-cols-3 gap-3">
                      {p.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-2xl border border-border/60 bg-white/60 p-4 text-center"
                        >
                          <p className="font-heading text-base font-extrabold text-primary sm:text-lg">{m.value}</p>
                          <p className="mt-1 text-[11px] text-muted-foreground sm:text-xs">{m.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </Carousel>
        </FadeIn>
      </section>

      <CTA />
    </>
  );
}
