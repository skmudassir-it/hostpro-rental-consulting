"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { House, Menu, ArrowRight } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4 sm:px-6">
      <div
        className={cn(
          "mx-auto flex max-w-5xl items-center justify-between rounded-full py-3 pl-5 pr-3 transition-all duration-300",
          scrolled ? "glass-strong shadow-lg shadow-primary/10" : "glass"
        )}
      >
        <Link href="/" className="flex items-center gap-2.5" aria-label="HostPro Rental Consulting — home">
          <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-[#1a6f85] text-white shadow-md">
            <House className="size-5" />
          </span>
          <span className="font-heading text-lg font-bold tracking-tight text-primary">
            HostPro<span className="text-accent">.</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full px-4 py-2.5 text-sm font-medium text-foreground/80 transition hover:bg-white/60 hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-primary to-[#1a6f85] px-6 py-2.5 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg md:inline-flex"
          >
            Get a Quote <ArrowRight className="size-4" />
          </Link>

          <Sheet open={open} onOpenChange={(o) => setOpen(Boolean(o))}>
            <SheetTrigger
              aria-label="Open menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border/60 bg-white/60 text-primary transition hover:bg-white md:hidden"
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="w-72 rounded-l-3xl border-l border-border/60 bg-white/90 backdrop-blur-xl">
              <SheetHeader>
                <SheetTitle className="font-heading text-lg text-primary">
                  HostPro<span className="text-accent">.</span>
                </SheetTitle>
              </SheetHeader>
              <nav className="mt-2 flex flex-col gap-1 px-2" aria-label="Mobile">
                {LINKS.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-4 py-3.5 text-base font-medium text-foreground/85 transition hover:bg-primary/5 hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {l.label}
                  </Link>
                ))}
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-[#1a6f85] px-6 py-3.5 text-base font-semibold text-white shadow-md"
                >
                  Get a Free Quote <ArrowRight className="size-4" />
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
