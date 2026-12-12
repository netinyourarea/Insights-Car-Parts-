import { createFileRoute } from "@tanstack/react-router";
import { Wrench, Truck, Search, ClipboardCheck, Recycle, Users, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CTABand } from "@/components/CTABand";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Insight Car Parts" },
      {
        name: "description",
        content:
          "Fitment verification, nationwide sourcing, vehicle dismantling, warranty support, and expert consultation for shops and DIY builders.",
      },
      { property: "og:title", content: "Services — Insight Car Parts" },
      {
        property: "og:description",
        content: "Beyond parts: sourcing, dismantling, and expert consultation.",
      },
    ],
  }),
  component: Services,
});

const SERVICES = [
  {
    icon: Search,
    title: "Nationwide Parts Sourcing",
    desc: "Can't find it in our catalog? Our sourcing team taps into a nationwide network of trusted dismantlers and OEM channels to locate rare, discontinued, and hard-to-find parts — usually within 48 hours.",
  },
  {
    icon: ClipboardCheck,
    title: "VIN Fitment Verification",
    desc: "Every quote is cross-referenced against factory VIN data before it ships. No guessing, no surprises — the part fits or we take it back.",
  },
  {
    icon: Recycle,
    title: "Full-Vehicle Dismantling",
    desc: "We dismantle 40+ vehicles per week in-house. Every component is inspected, catalogued, tagged, and photographed under studio lighting before entering inventory.",
  },
  {
    icon: Truck,
    title: "Freight & Logistics",
    desc: "48-hour dispatch on in-stock items. LTL freight for engines and transmissions, blanket-wrapped for body panels, and residential-friendly options for DIY builders.",
  },
  {
    icon: Wrench,
    title: "Technical Consultation",
    desc: "Talk to a real technician about installation, compatibility across trim levels, and OEM interchange numbers. No call trees, no upsells.",
  },
  {
    icon: Users,
    title: "Trade Accounts for Shops",
    desc: "Priority phone support, dedicated account managers, extended net terms, and volume pricing for independent shops, collision centers, and dealer groups.",
  },
];

function Services() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Everything around the part."
        description="Sourcing, dismantling, freight, and expert consultation — all handled in-house by people who understand what's on your lift."
      />

      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <div key={i} className="glass rounded-2xl p-7 hover-lift">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-brand/20 to-transparent border border-brand/20 mb-5">
                  <s.icon className="h-5 w-5 text-brand" />
                </div>
                <h3 className="font-display text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                <a
                  href={SITE.phoneHref}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:gap-2 transition-all"
                >
                  <Phone className="h-3.5 w-3.5" /> Talk to a specialist
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
