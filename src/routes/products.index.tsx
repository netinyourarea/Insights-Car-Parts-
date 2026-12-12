import { createFileRoute, Link, getRouteApi } from "@tanstack/react-router";
import { useMemo } from "react";
import { Search, SlidersHorizontal, X, ChevronRight } from "lucide-react";
import { CATEGORIES, PRODUCTS, MAKES_LIST } from "@/lib/products";
import { ProductCard } from "@/components/products/ProductCard";
import { PageHero } from "@/components/PageHero";
import { CTABand } from "@/components/CTABand";

export const Route = createFileRoute("/products/")({
  component: ProductsIndex,
});

const CONDITIONS = [
  "Tested OEM Long Block",
  "Grade A Tested",
  "Remanufactured Complete",
  "Tested OEM Assembly",
  "New Performance",
  "New OEM",
];
const productsRoute = getRouteApi("/products");

type SearchType = {
  q: string;
  category: string;
  make: string;
  condition: string;
  sort: "relevance" | "name" | "manufacturer";
};

function ProductsIndex() {
  const search = productsRoute.useSearch() as SearchType;
  const navigate = productsRoute.useNavigate();

  const filtered = useMemo(() => {
    let list = PRODUCTS.slice();
    if (search.q) {
      const terms = search.q.toLowerCase().trim().split(/\s+/).filter(Boolean);
      list = list.filter((product) => {
        const searchable = [
          product.name,
          product.oem,
          product.sku,
          product.manufacturer,
          ...product.compatibility,
        ]
          .join(" ")
          .toLowerCase();
        return terms.every((term) => {
          if (searchable.includes(term)) return true;
          if (!/^(19|20)\d{2}$/.test(term)) return false;
          const year = Number(term);
          return product.compatibility.some((vehicle) =>
            Array.from(vehicle.matchAll(/(\d{4})-(\d{4})/g)).some(
              ([, start, end]) => year >= Number(start) && year <= Number(end),
            ),
          );
        });
      });
    }
    if (search.category) list = list.filter((p) => p.category === search.category);
    if (search.make)
      list = list.filter((p) =>
        p.compatibility.some((c) => c.toLowerCase().includes(search.make.toLowerCase())),
      );
    if (search.condition) list = list.filter((p) => p.condition === search.condition);
    if (search.sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
    if (search.sort === "manufacturer")
      list.sort((a, b) => a.manufacturer.localeCompare(b.manufacturer));
    return list;
  }, [search]);

  const activeCat = CATEGORIES.find((c) => c.slug === search.category);

  const update = (patch: Partial<SearchType>) =>
    navigate({ search: ((prev: SearchType) => ({ ...prev, ...patch })) as never });

  const activeFilters = [
    search.category && {
      label: activeCat?.name || search.category,
      clear: () => update({ category: "" }),
    },
    search.make && { label: search.make, clear: () => update({ make: "" }) },
    search.condition && { label: search.condition, clear: () => update({ condition: "" }) },
    search.q && { label: `"${search.q}"`, clear: () => update({ q: "" }) },
  ].filter(Boolean) as { label: string; clear: () => void }[];

  return (
    <>
      <PageHero
        eyebrow="Inventory catalog"
        title={activeCat ? activeCat.name : "Full inventory catalog"}
        description={
          activeCat?.blurb ||
          "Explore 15 inspected engines, transmissions, and core parts. Search by vehicle, part number, category, or condition, then call to confirm fitment."
        }
      >
        <nav className="flex items-center gap-2 text-xs text-muted-foreground">
          <Link to="/" className="hover:text-foreground">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" />
          <Link to="/products" className="hover:text-foreground">
            Products
          </Link>
          {activeCat && (
            <>
              <ChevronRight className="h-3 w-3" />
              <span className="text-foreground">{activeCat.name}</span>
            </>
          )}
        </nav>
      </PageHero>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Search + sort bar */}
          <div className="glass-strong rounded-2xl p-3 mb-8 flex flex-col md:flex-row gap-3">
            <div className="flex-1 flex items-center gap-3 px-3">
              <Search className="h-4 w-4 text-muted-foreground shrink-0" />
              <input
                value={search.q}
                onChange={(e) => update({ q: e.target.value })}
                placeholder="Search by name, OEM #, SKU, make, model…"
                className="flex-1 bg-transparent py-2.5 text-sm placeholder:text-muted-foreground focus:outline-none min-w-0"
              />
            </div>
            <div className="flex items-center gap-2">
              <select
                value={search.sort}
                onChange={(e) => update({ sort: e.target.value as never })}
                className="rounded-lg bg-white/5 border border-white/10 text-xs px-3 py-2.5 focus:outline-none focus:border-brand/40"
              >
                <option value="relevance">Relevance</option>
                <option value="name">Name (A–Z)</option>
                <option value="manufacturer">Manufacturer</option>
              </select>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
            {/* Filters */}
            <aside className="space-y-5">
              <div className="glass rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-4">
                  <SlidersHorizontal className="h-4 w-4 text-brand" />
                  <div className="font-display font-semibold text-sm">Filters</div>
                </div>

                {activeFilters.length > 0 && (
                  <div className="mb-4 flex flex-wrap gap-1.5 pb-4 border-b border-white/5">
                    {activeFilters.map((f, i) => (
                      <button
                        key={i}
                        onClick={f.clear}
                        className="inline-flex items-center gap-1 rounded-full bg-brand/15 border border-brand/30 px-2 py-1 text-[10px] font-semibold text-brand hover:bg-brand/25 transition"
                      >
                        {f.label} <X className="h-3 w-3" />
                      </button>
                    ))}
                  </div>
                )}

                <FilterGroup title="Category">
                  <div className="max-h-64 overflow-y-auto space-y-0.5 pr-1">
                    {CATEGORIES.map((c) => (
                      <button
                        key={c.slug}
                        onClick={() =>
                          update({ category: search.category === c.slug ? "" : c.slug })
                        }
                        className={
                          "w-full text-left rounded-md px-2.5 py-1.5 text-xs transition " +
                          (search.category === c.slug
                            ? "bg-brand/15 text-brand font-semibold"
                            : "text-muted-foreground hover:text-foreground hover:bg-white/5")
                        }
                      >
                        {c.name}
                      </button>
                    ))}
                  </div>
                </FilterGroup>

                <FilterGroup title="Vehicle Make">
                  <div className="flex flex-wrap gap-1.5">
                    {MAKES_LIST.map((m) => (
                      <button
                        key={m}
                        onClick={() => update({ make: search.make === m ? "" : m })}
                        className={
                          "rounded-full px-2.5 py-1 text-[11px] transition " +
                          (search.make === m
                            ? "bg-brand text-brand-foreground font-semibold"
                            : "bg-white/5 hover:bg-white/10 text-muted-foreground")
                        }
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </FilterGroup>

                <FilterGroup title="Condition">
                  <div className="space-y-0.5">
                    {CONDITIONS.map((c) => (
                      <button
                        key={c}
                        onClick={() => update({ condition: search.condition === c ? "" : c })}
                        className={
                          "w-full text-left rounded-md px-2.5 py-1.5 text-xs transition " +
                          (search.condition === c
                            ? "bg-brand/15 text-brand font-semibold"
                            : "text-muted-foreground hover:text-foreground hover:bg-white/5")
                        }
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </FilterGroup>

                <div className="pt-4 border-t border-white/5">
                  <button
                    onClick={() =>
                      navigate({
                        search: {
                          q: "",
                          category: "",
                          make: "",
                          condition: "",
                          sort: "relevance",
                        } as never,
                      })
                    }
                    className="w-full rounded-full glass px-3 py-2 text-xs font-semibold hover:border-brand/40 transition"
                  >
                    Reset all filters
                  </button>
                </div>
              </div>
            </aside>

            {/* Results */}
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="text-sm text-muted-foreground">
                  Showing <span className="text-foreground font-semibold">{filtered.length}</span>{" "}
                  results
                </div>
              </div>

              {filtered.length === 0 ? (
                <div className="glass rounded-2xl p-12 text-center">
                  <div className="text-4xl mb-3">🔍</div>
                  <h3 className="font-display text-lg font-semibold mb-2">No matches found</h3>
                  <p className="text-sm text-muted-foreground mb-6">
                    Try adjusting filters, or call our specialists — we source hard-to-find parts
                    daily.
                  </p>
                  <Link
                    to="/inventory-request"
                    className="inline-flex items-center gap-2 rounded-full bg-brand text-brand-foreground px-5 py-2.5 text-sm font-semibold hover:bg-brand/90 transition"
                  >
                    Request a part
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {filtered.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-5">
      <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground mb-2">
        {title}
      </div>
      {children}
    </div>
  );
}
