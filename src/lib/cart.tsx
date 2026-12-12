import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type CartItem = {
  slug: string;
  name: string;
  sku: string;
  manufacturer: string;
  qty: number;
};

type CartCtx = {
  items: CartItem[];
  count: number;
  add: (item: Omit<CartItem, "qty">, qty?: number) => void;
  remove: (slug: string) => void;
  setQty: (slug: string, qty: number) => void;
  clear: () => void;
};

const Ctx = createContext<CartCtx | null>(null);
const KEY = "insight-car-parts-inquiry";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = typeof window !== "undefined" ? window.localStorage.getItem(KEY) : null;
      if (raw) setItems(JSON.parse(raw));
    } catch (error) {
      console.error("Unable to restore the saved inquiry list.", error);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(KEY, JSON.stringify(items));
    } catch (error) {
      console.error("Unable to save the inquiry list.", error);
    }
  }, [items, hydrated]);

  const value: CartCtx = {
    items,
    count: items.reduce((n, i) => n + i.qty, 0),
    add: (item, qty = 1) =>
      setItems((prev) => {
        const existing = prev.find((p) => p.slug === item.slug);
        if (existing)
          return prev.map((p) => (p.slug === item.slug ? { ...p, qty: p.qty + qty } : p));
        return [...prev, { ...item, qty }];
      }),
    remove: (slug) => setItems((prev) => prev.filter((p) => p.slug !== slug)),
    setQty: (slug, qty) =>
      setItems((prev) =>
        qty <= 0
          ? prev.filter((p) => p.slug !== slug)
          : prev.map((p) => (p.slug === slug ? { ...p, qty } : p)),
      ),
    clear: () => setItems([]),
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
