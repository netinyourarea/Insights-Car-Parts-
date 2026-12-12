import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import {
  Phone,
  MessageCircle,
  ShoppingCart,
  ShieldCheck,
  Truck,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";
import { getProduct, PRODUCTS } from "@/lib/products";
import { SITE } from "@/lib/site";
import { useCart } from "@/lib/cart";
import { toast } from "sonner";
import { ProductCard } from "@/components/products/ProductCard";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.product.name} — Insight Car Parts` },
          {
            name: "description",
            content: `${loaderData.product.name} by ${loaderData.product.manufacturer}. ${loaderData.product.shortSpec}. Call to confirm fitment and pricing.`,
          },
          { property: "og:title", content: loaderData.product.name },
          { property: "og:description", content: loaderData.product.shortSpec },
        ]
      : [{ title: "Product not found" }, { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: () => (
    <div className="pt-40 pb-24 text-center">
      <h1 className="font-display text-3xl font-bold">Part not found</h1>
      <Link to="/products" className="mt-4 inline-block text-brand hover:underline">
        Back to catalog
      </Link>
    </div>
  ),
  component: ProductDetail,
});

const TABS = ["Description", "Specifications", "Compatibility", "Warranty", "FAQs"] as const;

function ProductDetail() {
  const { product } = Route.useLoaderData() as { product: import("@/lib/products").Product };
  const { add } = useCart();
  const [tab, setTab] = useState<(typeof TABS)[number]>("Description");

  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id,
  ).slice(0, 4);

  const addToCart = () => {
    add({
      slug: product.slug,
      name: product.name,
      sku: product.sku,
      manufacturer: product.manufacturer,
    });
    toast.success("Added to inquiry cart", { description: product.name });
  };

  return (
    <>
      <div className="pt-28 pb-6 border-b border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs text-muted-foreground">
            <Link to="/" className="hover:text-foreground">
              Home
            </Link>
            <ChevronRight className="h-3 w-3" />
            <Link to="/products" className="hover:text-foreground">
              Products
            </Link>
            <ChevronRight className="h-3 w-3" />
            <Link
              to="/products"
              search={{ category: product.category } as never}
              className="hover:text-foreground capitalize"
            >
              {product.category}
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground truncate">{product.name}</span>
          </nav>
        </div>
      </div>

      <section className="py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr_320px]">
            {/* Primary image */}
            <div>
              <div className="relative glass rounded-2xl overflow-hidden aspect-square">
                <img
                  src={product.image}
                  alt={product.imageAlt ?? product.name}
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-4 left-4 rounded-full glass-strong px-3 py-1 text-[10px] font-semibold uppercase tracking-wider">
                  {product.condition}
                </span>
              </div>
              {product.imageCredit && (
                <p className="mt-2 text-xs text-muted-foreground">
                  Photo:{" "}
                  <a
                    href={product.imageCredit.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-2"
                  >
                    {product.imageCredit.creator}
                  </a>
                  {product.imageCredit.changes && ` (${product.imageCredit.changes})`}
                  {" · "}
                  <a
                    href={product.imageCredit.licenseUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-2"
                  >
                    {product.imageCredit.license}
                  </a>
                </p>
              )}
            </div>

            {/* Info */}
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand">
                {product.manufacturer}
              </div>
              <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-gradient leading-[1.1]">
                {product.name}
              </h1>

              <div className="mt-4 flex flex-wrap gap-3">
                <Badge>{product.condition}</Badge>
                <Badge tone="success">{product.stock}</Badge>
                <Badge>SKU {product.sku}</Badge>
              </div>

              <p className="mt-6 text-sm text-muted-foreground leading-relaxed">
                {product.shortSpec}. Inspected in our Detroit facility, catalogued with
                factory-cross-referenced part numbers, and ready to ship within 48 hours of a
                confirmed order.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <Spec label="OEM #" value={product.oem} mono />
                <Spec label="Part #" value={product.sku} mono />
                <Spec label="Warranty" value={product.warranty} />
                <Spec label="Shipping" value="48h dispatch" />
              </div>

              <div className="mt-6 rounded-2xl glass p-5">
                <div className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground mb-3">
                  Fits these vehicles
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {product.compatibility.map((c) => (
                    <span
                      key={c}
                      className="rounded-full bg-white/5 border border-white/10 px-3 py-1 text-xs"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              {/* Tabs */}
              <div className="mt-10">
                <div className="flex flex-wrap gap-1 border-b border-white/10 mb-6">
                  {TABS.map((t) => (
                    <button
                      key={t}
                      onClick={() => setTab(t)}
                      className={cn(
                        "px-4 py-2.5 text-sm font-medium transition-colors border-b-2 -mb-px",
                        tab === t
                          ? "border-brand text-foreground"
                          : "border-transparent text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {t}
                    </button>
                  ))}
                </div>
                <div className="text-sm text-muted-foreground leading-relaxed min-h-[140px]">
                  {tab === "Description" && (
                    <p>
                      This {product.name.toLowerCase()} from {product.manufacturer} has been
                      inspected and verified by our in-house technicians. Every unit passes a
                      multi-point quality check before being catalogued. Please call to confirm
                      compatibility with your specific VIN and trim.
                    </p>
                  )}
                  {tab === "Specifications" && (
                    <dl className="grid grid-cols-2 gap-y-3 gap-x-6">
                      {Object.entries(product.specs).map(([k, v]) => (
                        <div key={k} className="border-b border-white/5 pb-2">
                          <dt className="text-[11px] uppercase tracking-wider text-muted-foreground">
                            {k}
                          </dt>
                          <dd className="text-sm text-foreground">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  {tab === "Compatibility" && (
                    <ul className="space-y-2">
                      {product.compatibility.map((c) => (
                        <li key={c} className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-brand shrink-0" /> {c}
                        </li>
                      ))}
                      <li className="pt-3 text-xs">
                        Vehicle not listed?{" "}
                        <a href={SITE.phoneHref} className="text-brand font-semibold">
                          Call {SITE.phone}
                        </a>{" "}
                        for VIN verification.
                      </li>
                    </ul>
                  )}
                  {tab === "Warranty" && (
                    <div className="space-y-3">
                      <p>
                        <strong className="text-foreground">{product.warranty}</strong> — from date
                        of installation.
                      </p>
                      <p>
                        Covers manufacturer defects and premature failure. Excludes damage from
                        improper installation, modification, or misuse.
                      </p>
                      <Link to="/warranty" className="text-brand hover:underline">
                        Read full warranty terms →
                      </Link>
                    </div>
                  )}
                  {tab === "FAQs" && (
                    <div className="space-y-4">
                      {[
                        {
                          q: "How do I confirm this fits my vehicle?",
                          a: `Call ${SITE.phone} with your VIN — we'll cross-reference in real time.`,
                        },
                        {
                          q: "How is shipping calculated?",
                          a: "Freight is calculated by weight, dimensions, and destination. Get a quote by phone.",
                        },
                        {
                          q: "Can I return this part?",
                          a: "See our Return Policy for full details. Special-order items may be non-returnable.",
                        },
                      ].map((f, i) => (
                        <div key={i}>
                          <div className="font-semibold text-foreground text-sm">{f.q}</div>
                          <div className="text-sm mt-1">{f.a}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Sticky sidebar */}
            <aside className="lg:sticky lg:top-28 self-start">
              <div className="glass-strong rounded-2xl p-6 space-y-3">
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                  Call for Price
                </div>
                <div className="font-display text-2xl font-bold">Get a confirmed quote</div>
                <p className="text-xs text-muted-foreground">
                  Pricing depends on fitment, shipping, and condition tier. Our specialists quote in
                  minutes — no online checkout.
                </p>

                <a
                  href={SITE.phoneHref}
                  className="mt-2 flex items-center justify-center gap-2 rounded-full bg-brand text-brand-foreground py-3.5 text-sm font-bold shadow-[0_15px_30px_-10px_var(--brand)] hover:bg-brand/90 transition"
                >
                  <Phone className="h-4 w-4" /> Call {SITE.phone}
                </a>
                <Link
                  to="/inventory-request"
                  className="flex items-center justify-center gap-2 rounded-full glass py-3 text-sm font-semibold hover:border-brand/40 transition"
                >
                  Request Quote
                </Link>
                <a
                  href={SITE.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-white/5 hover:bg-white/10 py-3 text-sm font-semibold transition"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
                <button
                  onClick={addToCart}
                  className="w-full flex items-center justify-center gap-2 rounded-full bg-white/5 hover:bg-white/10 py-3 text-sm font-semibold transition"
                >
                  <ShoppingCart className="h-4 w-4" /> Add to Inquiry List
                </button>
                <a
                  href={SITE.phoneHref}
                  className="flex items-center justify-center gap-2 rounded-full bg-white/5 hover:bg-white/10 py-3 text-sm font-semibold transition"
                >
                  <CheckCircle2 className="h-4 w-4 text-brand" /> Check Availability
                </a>

                <div className="pt-4 mt-4 border-t border-white/10 space-y-3 text-xs">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <ShieldCheck className="h-4 w-4 text-brand" /> {product.warranty}
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Truck className="h-4 w-4 text-brand" /> Ships in 48 hours
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="py-16 border-t border-white/5">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-gradient mb-8">
              Related products
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

function Badge({
  children,
  tone = "default",
}: {
  children: React.ReactNode;
  tone?: "default" | "success";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-wider",
        tone === "success"
          ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-400"
          : "border-white/10 bg-white/5 text-foreground",
      )}
    >
      {children}
    </span>
  );
}

function Spec({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="glass rounded-xl p-3">
      <div className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground">{label}</div>
      <div
        className={cn("mt-1 text-sm font-semibold text-foreground truncate", mono && "font-mono")}
      >
        {value}
      </div>
    </div>
  );
}
