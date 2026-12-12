import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { SITE } from "@/lib/site";
import { Logo } from "@/components/layout/Logo";

const cols = [
  {
    title: "Shop",
    links: [
      { to: "/products", label: "All Products" },
      { to: "/products", label: "Engines", category: "engines" },
      { to: "/products", label: "Transmissions", category: "transmissions" },
      { to: "/products", label: "Other Parts", category: "other-parts" },
      { to: "/brands", label: "Brands" },
    ],
  },
  {
    title: "Company",
    links: [
      { to: "/about", label: "About Us" },
      { to: "/services", label: "Services" },
      { to: "/gallery", label: "Gallery" },
      { to: "/faq", label: "FAQ" },
      { to: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Support",
    links: [
      { to: "/warranty", label: "Warranty" },
      { to: "/shipping", label: "Shipping Info" },
      { to: "/returns", label: "Return Policy" },
      { to: "/inventory-request", label: "Request Inventory" },
      { to: "/privacy", label: "Privacy Policy" },
      { to: "/terms", label: "Terms of Service" },
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[oklch(0.11_0.005_260)]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/60 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground max-w-sm">
              Insight Car Parts supplies carefully inspected engines, transmissions, and automotive
              components nationwide. Call our specialists to verify fitment, availability, and
              freight before ordering.
            </p>

            <div className="mt-6 space-y-3 text-sm">
              <a
                href={SITE.phoneHref}
                className="flex items-center gap-3 text-foreground hover:text-brand transition-colors"
              >
                <Phone className="h-4 w-4 text-brand" />
                <span className="font-semibold">{SITE.phone}</span>
              </a>
              <a
                href={`mailto:${SITE.email}`}
                className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Mail className="h-4 w-4" />
                {SITE.email}
              </a>
              <div className="flex items-center gap-3 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                {SITE.address}
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                <Clock className="h-4 w-4" />
                {SITE.hours}
              </div>
            </div>

            <div className="mt-6 flex gap-2">
              <a
                href={SITE.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-brand-foreground shadow-[0_10px_30px_-10px_var(--brand)] hover:bg-brand/90 transition"
              >
                <Phone className="h-3.5 w-3.5" /> Call Now
              </a>
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm font-medium hover:border-brand/40"
              >
                <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
              </a>
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <div className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-foreground">
                {c.title}
              </div>
              <ul className="space-y-2.5">
                {c.links.map((l, i) => (
                  <li key={i}>
                    <Link
                      to={l.to}
                      search={("category" in l ? { category: l.category } : undefined) as never}
                      className="text-sm text-muted-foreground hover:text-brand transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} {SITE.name}. All rights reserved. Prices, availability, and
            fitment subject to confirmation by phone.
          </p>
          <p className="text-xs text-muted-foreground">
            Not affiliated with any vehicle manufacturer. All trademarks are property of their
            respective owners.
          </p>
        </div>
      </div>
    </footer>
  );
}
