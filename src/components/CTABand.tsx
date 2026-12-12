import { Phone, MessageCircle } from "lucide-react";
import { SITE } from "@/lib/site";

export function CTABand() {
  return (
    <section className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl glass-strong p-8 sm:p-14">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_right,oklch(0.62_0.22_25/0.25),transparent_60%)]" />
          <div className="relative grid gap-8 lg:grid-cols-[1.5fr_auto] lg:items-center">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                Speak to a parts specialist
              </div>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-gradient">
                Not sure which part fits your vehicle?
              </h2>
              <p className="mt-3 text-muted-foreground max-w-xl">
                Our team verifies fitment, availability, and pricing before every order. Call now
                and get a confirmed quote in minutes — never guess on compatibility again.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={SITE.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-4 text-sm font-semibold text-brand-foreground shadow-[0_20px_40px_-15px_var(--brand)] hover:bg-brand/90 transition"
              >
                <Phone className="h-4 w-4" />
                Call {SITE.phone}
              </a>
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full glass px-6 py-4 text-sm font-semibold hover:border-brand/40 transition"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
