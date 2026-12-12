import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  ClipboardCheck,
  Gauge,
  PackageCheck,
  Phone,
  Search,
  ShieldCheck,
  Truck,
  Warehouse,
} from "lucide-react";
import heroImage from "@/assets/hero-engine-bay.jpg";
import engineCategoryImage from "@/assets/category-engines.jpg";
import transmissionCategoryImage from "@/assets/category-transmissions.jpg";
import otherPartsCategoryImage from "@/assets/category-other-parts.jpg";
import inspectionImage from "@/assets/two-mechanics-garage.jpg";
import warehouseImage from "@/assets/warehouse-racking.jpg";
import fitmentImage from "@/assets/technician.jpg";
import { CATEGORIES, PRODUCTS } from "@/lib/products";
import { SITE } from "@/lib/site";
import { ProductCard } from "@/components/products/ProductCard";

export const Route = createFileRoute("/")({ component: Index });

function Index() {
  return (
    <>
      <Hero />
      <Categories />
      <ProductCatalog />
      <Standards />
      <Process />
      <CallBanner />
    </>
  );
}

function Hero() {
  const navigate = useNavigate();
  const [category, setCategory] = useState("");
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [partNumber, setPartNumber] = useState("");

  const search = (event: React.FormEvent) => {
    event.preventDefault();
    const q = [make, model, year, partNumber].filter(Boolean).join(" ");
    navigate({ to: "/products", search: { category, q } as never });
  };

  return (
    <section className="relative flex min-h-[760px] items-center overflow-hidden bg-[#06080b] pt-36 pb-14 sm:min-h-[820px]">
      <img
        src={heroImage}
        alt="Automotive engine in a specialist workshop"
        className="absolute inset-0 h-full w-full object-cover opacity-45"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#06080b] via-[#06080b]/90 to-[#06080b]/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0d1117] via-transparent to-[#06080b]/30" />
      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-neutral-200">
            <Gauge className="h-4 w-4 text-brand" /> Tested powertrain & core parts
          </div>
          <h1 className="mt-6 max-w-3xl font-display text-4xl font-bold leading-[1.05] text-white sm:text-6xl">
            Precision Tested OEM Engines, Transmissions & Core Automotive Parts
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg">
            Nationwide inventory of certified, inspected powertrain assemblies and hard-to-find
            components. Every part backed by warranty and verified by VIN.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3.5 text-sm font-bold text-white transition hover:bg-brand/90"
            >
              <Phone className="h-4 w-4" /> Call Specialist: {SITE.phone}
            </a>
            <a
              href="#categories"
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Browse 3 Core Categories <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-neutral-300">
            {["VIN-verified fitment", "Warranty-backed parts", "Nationwide freight"].map((item) => (
              <span key={item} className="inline-flex items-center gap-2">
                <Check className="h-4 w-4 text-brand" />
                {item}
              </span>
            ))}
          </div>
        </div>

        <form
          onSubmit={search}
          className="mt-12 max-w-5xl rounded-2xl border border-white/15 bg-neutral-950/85 p-4 shadow-2xl backdrop-blur-xl"
        >
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
            <Search className="h-4 w-4 text-brand" /> Find a part by vehicle or part number
          </div>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-6">
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              aria-label="Category"
              className="rounded-lg border border-white/10 bg-neutral-900 px-3 py-3 text-sm text-white"
            >
              <option value="">All categories</option>
              {CATEGORIES.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.name}
                </option>
              ))}
            </select>
            <input
              value={make}
              onChange={(event) => setMake(event.target.value)}
              placeholder="Vehicle make"
              className="rounded-lg border border-white/10 bg-neutral-900 px-3 py-3 text-sm text-white placeholder:text-neutral-500"
            />
            <input
              value={model}
              onChange={(event) => setModel(event.target.value)}
              placeholder="Model"
              className="rounded-lg border border-white/10 bg-neutral-900 px-3 py-3 text-sm text-white placeholder:text-neutral-500"
            />
            <input
              value={year}
              onChange={(event) => setYear(event.target.value)}
              placeholder="Year"
              inputMode="numeric"
              className="rounded-lg border border-white/10 bg-neutral-900 px-3 py-3 text-sm text-white placeholder:text-neutral-500"
            />
            <input
              value={partNumber}
              onChange={(event) => setPartNumber(event.target.value)}
              placeholder="Part #"
              className="rounded-lg border border-white/10 bg-neutral-900 px-3 py-3 text-sm text-white placeholder:text-neutral-500"
            />
            <button
              type="submit"
              className="rounded-lg bg-brand px-4 py-3 text-sm font-bold text-white transition hover:bg-brand/90"
            >
              Check Availability
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

function Categories() {
  const categoryImages: Record<string, string> = {
    engines: engineCategoryImage,
    transmissions: transmissionCategoryImage,
    "other-parts": otherPartsCategoryImage,
  };
  const highlights = [
    { promise: "Compression & leak-down tested", icon: Gauge },
    { promise: "VIN fitment before freight", icon: BadgeCheck },
    { promise: "Warranty-backed components", icon: ShieldCheck },
  ];

  return (
    <section id="categories" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">The catalog</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-5xl">
            Three focused categories. One expert team.
          </h2>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {CATEGORIES.map((category) => {
            const count = PRODUCTS.filter((product) => product.category === category.slug).length;
            return (
              <Link
                key={category.slug}
                to="/products"
                search={{ category: category.slug } as never}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-neutral-950 transition hover:-translate-y-1 hover:border-brand/50"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={categoryImages[category.slug]}
                    alt={`${category.name} inventory`}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/15 to-transparent" />
                  <span className="absolute bottom-4 left-5 grid h-11 w-11 place-items-center rounded-xl border border-white/20 bg-black/50 text-brand backdrop-blur">
                    <PackageCheck className="h-5 w-5" />
                  </span>
                  <span className="absolute right-4 top-4 rounded-full border border-white/15 bg-black/50 px-3 py-1 text-xs text-white backdrop-blur">
                    {count} products
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl font-bold text-white">{category.name}</h3>
                  <p className="mt-2 text-sm text-neutral-400">{category.blurb}</p>
                  <ul className="mt-5 space-y-2">
                    {highlights.map(({ promise, icon: Icon }) => (
                      <li
                        key={promise}
                        className="flex items-center gap-2 text-xs text-neutral-300"
                      >
                        <Icon className="h-4 w-4 text-brand" />
                        {promise}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand">
                    Explore {category.name}
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProductCatalog() {
  const featuredProducts = CATEGORIES.flatMap((category) =>
    PRODUCTS.filter((product) => product.category === category.slug).slice(0, 2),
  );

  return (
    <section className="border-y border-white/5 bg-[#090c11] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">
              Featured inventory
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-5xl">
              Browse tested parts before you call.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-400">
              Explore representative items from each category. Call to confirm VIN fitment, current
              availability, and freight pricing.
            </p>
          </div>
          <Link
            to="/products"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-brand hover:gap-3"
          >
            View full 15-part catalog <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Standards() {
  const items = [
    {
      eyebrow: "Quality assurance",
      title: "Multi-Point Inspection & Testing",
      image: inspectionImage,
      icon: ClipboardCheck,
      details: [
        "Compression and cylinder leak-down verification",
        "Fluid and visual condition analysis",
        "Clean, secured crate packaging",
      ],
    },
    {
      eyebrow: "Nationwide logistics",
      title: "Warehouse & Fast Freight Delivery",
      image: warehouseImage,
      icon: Warehouse,
      details: [
        "40,000+ sq. ft. of secured indoor storage",
        "Palletized commercial freight delivery",
        "Direct dispatch to your shop or garage",
      ],
    },
    {
      eyebrow: "Expert support",
      title: "Expert VIN-Matched Consultation",
      image: fitmentImage,
      icon: BadgeCheck,
      details: [
        "ASE-trained parts specialists",
        "Confirm ratios, sensors, and ECU compatibility",
        "Never order the wrong part",
      ],
    },
  ];

  return (
    <section className="border-y border-white/5 bg-[#090c11] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">
            Confidence before shipping
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-5xl">
            Tested parts. Expert-checked fitment.
          </h2>
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {items.map(({ eyebrow, title, image, icon: Icon, details }) => (
            <article
              key={title}
              className="overflow-hidden rounded-2xl border border-white/10 bg-neutral-950"
            >
              <img src={image} alt={title} loading="lazy" className="h-52 w-full object-cover" />
              <div className="p-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand">
                  {eyebrow}
                </p>
                <h3 className="mt-2 flex items-center gap-2 font-display text-xl font-bold text-white">
                  <Icon className="h-5 w-5 text-brand" />
                  {title}
                </h3>
                <ul className="mt-4 space-y-2 text-sm text-neutral-400">
                  {details.map((detail) => (
                    <li key={detail} className="flex gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    ["01", "Browse or call", "Share your VIN, vehicle details, or the part number you need."],
    [
      "02",
      "Get a verified quote",
      "A specialist checks fitment, availability, and freight pricing.",
    ],
    [
      "03",
      "Bench test & crate",
      "Your selected component is checked, protected, and prepared for freight.",
    ],
    ["04", "Freight delivered", "Choose delivery to your garage or directly to your repair shop."],
  ];

  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">
            Simple, call-first process
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-5xl">
            How quote-to-delivery works
          </h2>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([number, title, description]) => (
            <div key={number} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <span className="font-display text-3xl font-bold text-brand">{number}</span>
              <h3 className="mt-5 font-display text-lg font-bold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-400">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CallBanner() {
  return (
    <section className="pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 rounded-3xl border border-neutral-700 bg-gradient-to-r from-neutral-900 via-neutral-800 to-[#241416] p-8 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">
              Need a part right now?
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
              Call our specialists for an instant inventory check and wholesale pricing.
            </h2>
            <p className="mt-3 text-neutral-300">
              Tell us what you drive and we’ll help confirm the right part before it ships.
            </p>
          </div>
          <a
            href={SITE.phoneHref}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-brand px-6 py-4 font-bold text-white hover:bg-brand/90"
          >
            <Phone className="h-5 w-5" /> {SITE.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
