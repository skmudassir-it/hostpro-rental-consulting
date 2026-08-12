import Link from "next/link";
import { House, MapPin, Phone, Mail } from "lucide-react";
import { services } from "@/lib/data";

const companyLinks = [
  { href: "/about", label: "About us" },
  { href: "/projects", label: "Case studies" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
];

const socials = [
  { href: "https://facebook.com", label: "HostPro on Facebook", icon: "fa-brands fa-facebook-f" },
  { href: "https://instagram.com", label: "HostPro on Instagram", icon: "fa-brands fa-instagram" },
  { href: "https://linkedin.com", label: "HostPro on LinkedIn", icon: "fa-brands fa-linkedin-in" },
  { href: "https://x.com", label: "HostPro on X", icon: "fa-brands fa-x-twitter" },
];

export function Footer() {
  return (
    <footer className="glass-strong mt-8 rounded-t-[2rem] border-t border-border/60">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2.5" aria-label="HostPro Rental Consulting — home">
              <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-[#1a6f85] text-white shadow-md">
                <House className="size-5" />
              </span>
              <span className="font-heading text-lg font-bold tracking-tight text-primary">
                HostPro<span className="text-accent">.</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              The short-term rental consulting studio helping property owners maximize occupancy,
              revenue, and guest experience — with data, systems, and white-glove service.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="glass flex size-11 items-center justify-center rounded-full text-primary transition hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent"
                >
                  <i className={s.icon} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-primary">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-sm text-muted-foreground transition hover:text-primary"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-primary">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5">
              {companyLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-muted-foreground transition hover:text-primary">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-primary">
              Contact
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-muted-foreground">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-accent" />
                <span>1200 Harborview Drive, Suite 300<br />Charleston, SC 29401</span>
              </li>
              <li>
                <a href="tel:+15550102026" className="flex items-center gap-3 transition hover:text-primary">
                  <Phone className="size-4 shrink-0 text-accent" /> +1 (555) 010-2026
                </a>
              </li>
              <li>
                <a href="mailto:hello@hostproconsulting.com" className="flex items-center gap-3 transition hover:text-primary">
                  <Mail className="size-4 shrink-0 text-accent" /> hello@hostproconsulting.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} HostPro Rental Consulting. All rights reserved.</p>
          <p>
            Max occupancy. Max revenue. Max guest delight. <span className="text-accent">★</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
