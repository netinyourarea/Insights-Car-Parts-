import { Link } from "@tanstack/react-router";
import { Phone, Eye, ShoppingCart, CheckCircle2, AlertCircle } from "lucide-react";
import type { Product } from "@/lib/products";
import { SITE } from "@/lib/site";
import { useCart } from "@/lib/cart";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();

  const stockClass =
    product.stock === "In Stock"
      ? "text-emerald-400 border-emerald-400/30 bg-emerald-400/10"
      : product.stock === "Low Stock"
        ? "text-amber-400 border-amber-400/30 bg-amber-400/10"
        : "text-muted-foreground border-white/10 bg-white/5";

  return (
    <article className="group glass rounded-2xl overflow-hidden hover-lift flex flex-col">
      <Link
        to="/products/$slug"
        params={{ slug: product.slug }}
        className="relative aspect-[4/3] block overflow-hidden bg-[oklch(0.16_0.005_260)]"
      >
        <img
          src={product.image}
          alt={product.imageAlt ?? product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="rounded-full glass-strong px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider">
            {product.condition}
          </span>
        </div>
        <div
          className={cn(
            "absolute top-3 right-3 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider border",
            stockClass,
          )}
        >
          {product.stock === "In Stock" ? (
            <CheckCircle2 className="inline h-3 w-3 mr-1 -mt-0.5" />
          ) : (
            <AlertCircle className="inline h-3 w-3 mr-1 -mt-0.5" />
          )}
          {product.stock}
        </div>
      </Link>

      {product.imageCredit && (
        <p className="px-5 pt-2 text-[10px] text-muted-foreground">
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

      <div className="flex flex-1 flex-col p-5">
        <div className="text-[10px] uppercase tracking-[0.2em] text-brand font-semibold">
          {product.manufacturer}
        </div>
        <Link
          to="/products/$slug"
          params={{ slug: product.slug }}
          className="mt-1.5 font-display text-base font-semibold text-foreground leading-snug line-clamp-2 hover:text-brand transition-colors"
        >
          {product.name}
        </Link>

        <div className="mt-2 text-xs text-muted-foreground line-clamp-1">
          Fits: {product.compatibility[0]}
        </div>

        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted-foreground">
          <span>
            SKU · <span className="text-foreground/80 font-mono">{product.sku}</span>
          </span>
          <span>{product.warranty}</span>
        </div>

        <div className="mt-4 text-xs text-muted-foreground line-clamp-1">{product.shortSpec}</div>

        <div className="mt-5 flex-1" />

        <div className="grid grid-cols-[1fr_1fr_auto] gap-2">
          <Link
            to="/products/$slug"
            params={{ slug: product.slug }}
            className="inline-flex items-center justify-center gap-1.5 rounded-full glass px-3 py-2 text-xs font-semibold hover:border-brand/40 transition"
          >
            <Eye className="h-3.5 w-3.5" /> View
          </Link>
          <button
            onClick={() => {
              add({
                slug: product.slug,
                name: product.name,
                sku: product.sku,
                manufacturer: product.manufacturer,
              });
              toast.success("Added to inquiry cart", { description: product.name });
            }}
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white/10 hover:bg-white/15 px-3 py-2 text-xs font-semibold transition"
          >
            <ShoppingCart className="h-3.5 w-3.5" /> Add
          </button>
          <a
            href={SITE.phoneHref}
            aria-label="Call for price"
            className="inline-flex items-center justify-center rounded-full bg-brand text-brand-foreground px-3 py-2 hover:bg-brand/90 transition shadow-[0_10px_20px_-10px_var(--brand)]"
          >
            <Phone className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </article>
  );
}
