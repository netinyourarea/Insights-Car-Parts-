import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { CTABand } from "@/components/CTABand";
import warehouseImg from "@/assets/warehouse.jpg";
import technicianImg from "@/assets/technician.jpg";
import salvageImg from "@/assets/salvage-yard.jpg";
import heroImg from "@/assets/hero-engine.jpg";
import placeholderImg from "@/assets/part-placeholder.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Facility Gallery — Insight Car Parts" },
      {
        name: "description",
        content:
          "Inside our Detroit dismantling and warehousing facility — technicians, engines, transmissions, salvage yards, and parts inventory.",
      },
      { property: "og:title", content: "Facility Gallery — Insight Car Parts" },
      {
        property: "og:description",
        content: "See where and how we prepare every part before it ships.",
      },
    ],
  }),
  component: Gallery,
});

const IMAGES = [
  { src: warehouseImg, caption: "Main warehouse — 120,000 sq ft" },
  { src: technicianImg, caption: "In-house diagnostics" },
  { src: heroImg, caption: "Engine bay inspection" },
  { src: salvageImg, caption: "Dismantling yard" },
  { src: warehouseImg, caption: "Transmission staging" },
  { src: placeholderImg, caption: "Studio photography station" },
  { src: technicianImg, caption: "Master technician on shift" },
  { src: salvageImg, caption: "Nightly intake" },
  { src: heroImg, caption: "Performance parts room" },
];

function Gallery() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Inside our facility."
        description="120,000 square feet of dismantling bays, warehouse racks, technician stations, and studio photography rigs."
      />

      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[280px]">
            {IMAGES.map((im, i) => (
              <figure
                key={i}
                className={
                  "group relative glass rounded-2xl overflow-hidden hover-lift " +
                  (i % 5 === 0 ? "sm:row-span-2 sm:aspect-auto" : "")
                }
              >
                <img
                  src={im.src}
                  alt={im.caption}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <figcaption className="absolute bottom-4 left-4 right-4">
                  <div className="text-[10px] uppercase tracking-[0.2em] text-brand font-semibold">
                    Insight Car Parts
                  </div>
                  <div className="mt-1 font-display font-semibold text-sm">{im.caption}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
