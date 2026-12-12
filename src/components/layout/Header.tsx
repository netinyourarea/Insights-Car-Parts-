import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Phone, ShoppingCart, Menu, X, ChevronDown } from "lucide-react";
import { SITE } from "@/lib/site";
import { CATEGORIES } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/layout/Logo";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Inventory" },
  { to: "/products", label: "Categories" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });
  const { count } = useCart();

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
  }, [path]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-neutral-800 bg-neutral-950/95 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.7)] backdrop-blur-md">
      <div className="border-b border-neutral-800/80 bg-neutral-950 px-4 py-2 text-center text-[11px] font-medium text-neutral-300 sm:text-xs">
        Speak with an Engine & Transmission Specialist:{" "}
        <a href={SITE.phoneHref} className="font-bold text-white hover:text-brand">
          {SITE.phone}
        </a>
        <span className="hidden sm:inline"> | Free VIN Compatibility Check</span>
      </div>
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Logo />

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1 ml-4">
          {NAV.map((n) =>
            n.label === "Categories" ? (
              <div
                key={n.label}
                className="relative"
                onMouseEnter={() => setMegaOpen(true)}
                onMouseLeave={() => setMegaOpen(false)}
              >
                <Link
                  to={n.to}
                  className={cn(
                    "flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors",
                    path.startsWith("/products")
                      ? "text-foreground bg-white/5"
                      : "text-muted-foreground hover:text-foreground hover:bg-white/5",
                  )}
                >
                  {n.label}
                  <ChevronDown className="h-3.5 w-3.5" />
                </Link>
                {megaOpen && <MegaMenu />}
              </div>
            ) : (
              <Link
                key={n.label}
                to={n.to}
                activeOptions={{ exact: n.to === "/" }}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  "text-muted-foreground hover:text-foreground hover:bg-white/5",
                )}
                activeProps={{ className: "text-foreground bg-white/5" }}
              >
                {n.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex-1" />

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Link
            to="/cart"
            aria-label="Inquiry cart"
            className="relative grid h-10 w-10 place-items-center rounded-full text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors"
          >
            <ShoppingCart className="h-4 w-4" />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1 text-[10px] font-bold text-brand-foreground shadow-[0_0_10px_var(--brand)]">
                {count}
              </span>
            )}
          </Link>

          <Button
            asChild
            size="sm"
            className="hidden sm:inline-flex bg-brand text-brand-foreground hover:bg-brand/90 rounded-full pl-3 pr-4 h-10 font-semibold shadow-[0_10px_30px_-10px_var(--brand)] animate-glow-pulse"
          >
            <a href={SITE.phoneHref}>
              <Phone className="mr-1.5 h-3.5 w-3.5" />
              Call Now: {SITE.phone}
            </a>
          </Button>

          <button
            aria-label="Menu"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden grid h-10 w-10 place-items-center rounded-full text-foreground hover:bg-white/5"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-background/95 backdrop-blur-xl">
          <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="rounded-lg px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-white/5"
                activeProps={{ className: "text-foreground bg-white/5" }}
                activeOptions={{ exact: n.to === "/" }}
              >
                {n.label}
              </Link>
            ))}
            <div className="border-t border-white/10 px-4 pt-3">
              <div className="mb-1 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                Categories
              </div>
              {CATEGORIES.map((category) => (
                <Link
                  key={category.slug}
                  to="/products"
                  search={{ category: category.slug } as never}
                  className="block rounded-lg py-2 text-sm text-muted-foreground hover:text-foreground"
                >
                  {category.name}
                </Link>
              ))}
            </div>
            <a
              href={SITE.phoneHref}
              className="mt-2 flex items-center justify-center gap-2 rounded-full bg-brand text-brand-foreground py-3 font-semibold"
            >
              <Phone className="h-4 w-4" /> Call Now: {SITE.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function MegaMenu() {
  return (
    <div className="absolute left-1/2 top-full w-72 -translate-x-1/2 pt-3 animate-fade-up">
      <div className="rounded-2xl border border-neutral-800 bg-neutral-950 p-3 shadow-2xl">
        {CATEGORIES.map((category) => (
          <Link
            key={category.slug}
            to="/products"
            search={{ category: category.slug } as never}
            className="block rounded-xl p-3 hover:bg-white/5"
          >
            <span className="block text-sm font-semibold text-foreground">{category.name}</span>
            <span className="mt-1 block text-xs text-muted-foreground">{category.blurb}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
