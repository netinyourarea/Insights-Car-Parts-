import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { CTABand } from "@/components/CTABand";

export const Route = createFileRoute("/brands")({
  head: () => ({
    meta: [
      { title: "Brands We Stock — Insight Car Parts" },
      {
        name: "description",
        content:
          "OEM and premium aftermarket brands including Bosch, Denso, Brembo, Bilstein, Michelin, K&N, Borla, ZF, BorgWarner, and more.",
      },
      { property: "og:title", content: "Brands We Stock — Insight Car Parts" },
      { property: "og:description", content: "40+ trusted OEM and aftermarket brands." },
    ],
  }),
  component: Brands,
});

const BRANDS = [
  "Bosch",
  "Denso",
  "Brembo",
  "Bilstein",
  "Michelin",
  "K&N",
  "Borla",
  "ZF",
  "BorgWarner",
  "Sanden",
  "Nissens",
  "Valeo",
  "Hella",
  "Mishimoto",
  "TRW",
  "Odyssey",
  "Mann",
  "NTK",
  "Thule",
  "DualLiner",
  "BBS",
  "OEM Toyota",
  "OEM Honda",
  "OEM Ford",
  "OEM Chevrolet",
  "OEM BMW",
  "OEM Mercedes",
  "OEM Audi",
  "OEM Nissan",
  "OEM Hyundai",
  "OEM Jeep",
  "OEM RAM",
  "OEM Subaru",
  "OEM VW",
  "OEM Dodge",
  "OEM Kia",
];

const TIERS = [
  {
    title: "OEM Sourced",
    desc: "Genuine parts pulled from dealer-network channels and factory-verified surplus.",
  },
  {
    title: "Premium Aftermarket",
    desc: "Performance and value brands trusted by pro builders and body shops.",
  },
  {
    title: "Refurbished by Us",
    desc: "In-house rebuilds — dyno-tested transmissions, balanced turbos, and more.",
  },
];

function Brands() {
  return (
    <>
      <PageHero
        eyebrow="Brands"
        title="Only the brands we'd install ourselves."
        description="We stock parts from 40+ trusted OEM and aftermarket manufacturers — no white-label filler, no unknown suppliers."
      />

      <section className="pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 md:grid-cols-3 mb-12">
            {TIERS.map((t, i) => (
              <div key={i} className="glass-strong rounded-2xl p-6">
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                  Tier {i + 1}
                </div>
                <h3 className="mt-2 font-display text-lg font-semibold">{t.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{t.desc}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {BRANDS.map((b) => (
              <div
                key={b}
                className="glass rounded-xl aspect-[3/2] grid place-items-center hover:border-brand/40 hover-lift"
              >
                <span className="font-display font-semibold text-sm text-center px-2 text-foreground/80">
                  {b}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
