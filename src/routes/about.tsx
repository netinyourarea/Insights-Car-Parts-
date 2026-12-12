import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone, Users, Package, Award, TrendingUp, MapPin } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CTABand } from "@/components/CTABand";
import { SITE } from "@/lib/site";
import warehouseImg from "@/assets/warehouse.jpg";
import technicianImg from "@/assets/technician.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Insight Car Parts" },
      {
        name: "description",
        content:
          "Insight Car Parts helps drivers and repair shops source tested powertrain assemblies and core components with VIN-verified fitment.",
      },
      { property: "og:title", content: "About Insight Car Parts" },
      {
        property: "og:description",
        content: "Meet the specialist team behind our inspected parts catalog.",
      },
    ],
  }),
  component: About,
});

const STATS = [
  { icon: Package, value: "15", label: "Catalogued products" },
  { icon: Users, value: "3", label: "Focused categories" },
  { icon: Award, value: "1 year", label: "Parts & labor warranty" },
  { icon: TrendingUp, value: "Nationwide", label: "Freight availability" },
];

function About() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Two decades of parts. Zero shortcuts."
        description="Insight Car Parts connects drivers and repair shops with inspected powertrain assemblies and hard-to-find automotive components, backed by expert fitment support."
      >
        <div className="flex gap-3">
          <a
            href={SITE.phoneHref}
            className="inline-flex items-center gap-2 rounded-full bg-brand text-brand-foreground px-5 py-3 text-sm font-semibold hover:bg-brand/90 transition"
          >
            <Phone className="h-4 w-4" /> Talk to our team
          </a>
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 rounded-full glass px-5 py-3 text-sm font-semibold hover:border-brand/40 transition"
          >
            View facility
          </Link>
        </div>
      </PageHero>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 items-center">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3]">
              <img
                src={warehouseImg}
                alt="Insight Car Parts warehouse"
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/70 to-transparent" />
            </div>
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand mb-3">
                Our story
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-gradient leading-tight">
                Built on trust between mechanics and their suppliers.
              </h2>
              <div className="mt-5 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Insight Car Parts is focused on the parts that keep vehicles moving: engines,
                  transmissions, and carefully selected core components.
                </p>
                <p>
                  Our team checks condition, application details, and shipping needs before a quote
                  is confirmed. We use VIN-based fitment checks to help avoid costly mismatches.
                </p>
                <p>
                  Every inquiry is handled by a specialist who can help identify the correct part
                  and explain warranty and freight options before dispatch.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {STATS.map((s, i) => (
              <div key={i} className="glass-strong rounded-2xl p-6 text-center">
                <div className="mx-auto grid h-11 w-11 place-items-center rounded-xl bg-brand/15 border border-brand/30 mb-3">
                  <s.icon className="h-5 w-5 text-brand" />
                </div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-gradient">
                  {s.value}
                </div>
                <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-2 items-center">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand mb-3">
              Our mission
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-gradient leading-tight">
              Give every technician confidence in every quote.
            </h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              We believe pricing, availability, and fitment should be confirmed by a human — not
              guessed by a checkout page. That's why every quote comes with a phone call, every part
              comes with a warranty, and every customer knows exactly who to reach when they need
              help.
            </p>
            <div className="mt-6 space-y-3">
              {[
                "VIN-verified fitment on every quote",
                "Studio-photographed inventory",
                "In-house technicians, not resellers",
                "Warranty-backed shipments",
              ].map((v) => (
                <div key={v} className="flex items-center gap-2 text-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand" /> {v}
                </div>
              ))}
            </div>
          </div>
          <div className="relative rounded-3xl overflow-hidden aspect-[4/5] max-w-md ml-auto">
            <img
              src={technicianImg}
              alt="Technician working"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <div className="glass rounded-3xl p-10">
            <MapPin className="mx-auto h-6 w-6 text-brand mb-4" />
            <div className="font-display text-xl font-semibold">{SITE.address}</div>
            <div className="text-sm text-muted-foreground mt-2">{SITE.hours}</div>
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
