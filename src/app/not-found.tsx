import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-dvh items-center justify-center px-4 pt-20">
      <div className="glass max-w-lg rounded-3xl p-10 text-center shadow-2xl sm:p-14">
        <span className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-[#1a6f85] text-white shadow-lg">
          <Compass className="size-8" />
        </span>
        <p className="mt-8 font-heading text-7xl font-extrabold text-gradient">404</p>
        <h1 className="mt-3 font-heading text-2xl font-bold text-foreground">
          This page checked out early
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s get you back
          to a place with five-star reviews.
        </p>
        <Link href="/" className="btn-gradient mt-8">
          Back to Home <ArrowRight className="size-4" />
        </Link>
      </div>
    </section>
  );
}
