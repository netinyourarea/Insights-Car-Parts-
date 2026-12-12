import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Phone,
  MessageCircle,
  Trash2,
  Minus,
  Plus,
  ShoppingCart,
  ShieldAlert,
  CheckCircle2,
} from "lucide-react";
import { useCart } from "@/lib/cart";
import { SITE } from "@/lib/site";
import { toast } from "sonner";
import { PageHero } from "@/components/PageHero";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Quote Cart — Insight Car Parts" },
      {
        name: "description",
        content:
          "Review the parts in your inquiry list and call our specialists for a confirmed quote.",
      },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { items, setQty, remove, clear } = useCart();
  const [submitted, setSubmitted] = useState(false);
  const [quoteId, setQuoteId] = useState("");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    vin: "",
    year: "",
    make: "",
    model: "",
    notes: "",
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setQuoteId(`ICP-${Date.now().toString(36).toUpperCase()}`);
    setSubmitted(true);
    toast.success("Inquiry received", {
      description: "Our team will call you within 1 business hour.",
    });
  };

  if (submitted) {
    return <FinalReview clear={clear} quoteId={quoteId} />;
  }

  if (items.length === 0) {
    return (
      <>
        <PageHero eyebrow="Inquiry cart" title="Your inquiry cart is empty" />
        <section className="pb-24">
          <div className="mx-auto max-w-2xl px-4 text-center glass rounded-3xl p-12">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-brand/10 border border-brand/20 mb-5">
              <ShoppingCart className="h-6 w-6 text-brand" />
            </div>
            <h2 className="font-display text-2xl font-bold mb-2">Nothing here yet</h2>
            <p className="text-sm text-muted-foreground mb-6">
              Add parts from the catalog, then submit an inquiry to get a confirmed quote by phone.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-full bg-brand text-brand-foreground px-5 py-3 text-sm font-semibold hover:bg-brand/90 transition"
              >
                Browse Inventory
              </Link>
              <a
                href={SITE.phoneHref}
                className="inline-flex items-center gap-2 rounded-full glass px-5 py-3 text-sm font-semibold hover:border-brand/40 transition"
              >
                <Phone className="h-4 w-4" /> Or call {SITE.phone}
              </a>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero
        eyebrow="Inquiry cart"
        title="Request a quote"
        description="Review your list, share your details, and our parts specialists will call you back with confirmed pricing, availability, and fitment."
      />

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-start gap-3 glass rounded-2xl p-4 border-brand/30 border">
            <ShieldAlert className="h-5 w-5 text-brand shrink-0 mt-0.5" />
            <div className="text-sm text-muted-foreground">
              <strong className="text-foreground">This is an inquiry cart, not a checkout.</strong>{" "}
              No online payment. After submitting, our specialists will call you to confirm
              compatibility, pricing, and availability.
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
            <div className="space-y-3">
              {items.map((it) => (
                <div key={it.slug} className="glass rounded-2xl p-5 flex gap-4 items-center">
                  <div className="flex-1 min-w-0">
                    <div className="text-[10px] uppercase tracking-[0.2em] text-brand font-semibold">
                      {it.manufacturer}
                    </div>
                    <Link
                      to="/products/$slug"
                      params={{ slug: it.slug }}
                      className="mt-1 block font-display font-semibold text-sm hover:text-brand transition-colors line-clamp-2"
                    >
                      {it.name}
                    </Link>
                    <div className="mt-1 text-xs text-muted-foreground font-mono">{it.sku}</div>
                  </div>
                  <div className="flex items-center gap-1 rounded-full bg-white/5 p-1">
                    <button
                      onClick={() => setQty(it.slug, it.qty - 1)}
                      className="grid h-7 w-7 place-items-center rounded-full hover:bg-white/10"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-8 text-center text-sm font-semibold">{it.qty}</span>
                    <button
                      onClick={() => setQty(it.slug, it.qty + 1)}
                      className="grid h-7 w-7 place-items-center rounded-full hover:bg-white/10"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                  <button
                    onClick={() => remove(it.slug)}
                    aria-label="Remove"
                    className="grid h-9 w-9 place-items-center rounded-full text-muted-foreground hover:text-brand hover:bg-white/5"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}

              <button
                onClick={clear}
                className="text-xs text-muted-foreground hover:text-foreground"
              >
                Clear all
              </button>
            </div>

            <aside className="lg:sticky lg:top-28 self-start">
              <form onSubmit={submit} className="glass-strong rounded-2xl p-6 space-y-4">
                <h2 className="font-display text-lg font-bold">Your details</h2>
                <Field
                  label="Full name"
                  required
                  value={form.name}
                  onChange={(v) => setForm({ ...form, name: v })}
                />
                <Field
                  label="Phone number"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(v) => setForm({ ...form, phone: v })}
                />
                <Field
                  label="Email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(v) => setForm({ ...form, email: v })}
                />
                <Field
                  label="Vehicle VIN"
                  value={form.vin}
                  onChange={(v) => setForm({ ...form, vin: v })}
                />
                <div className="grid grid-cols-3 gap-2">
                  <Field
                    label="Year"
                    value={form.year}
                    onChange={(v) => setForm({ ...form, year: v })}
                  />
                  <Field
                    label="Make"
                    value={form.make}
                    onChange={(v) => setForm({ ...form, make: v })}
                  />
                  <Field
                    label="Model"
                    value={form.model}
                    onChange={(v) => setForm({ ...form, model: v })}
                  />
                </div>
                <div>
                  <label
                    htmlFor="quote-notes"
                    className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground font-semibold mb-1.5 block"
                  >
                    Additional notes
                  </label>
                  <textarea
                    id="quote-notes"
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    rows={3}
                    className="w-full rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-sm focus:outline-none focus:border-brand/40"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-brand text-brand-foreground py-3.5 text-sm font-bold hover:bg-brand/90 transition shadow-[0_15px_30px_-10px_var(--brand)]"
                >
                  Submit Inquiry
                </button>
                <a
                  href={SITE.phoneHref}
                  className="w-full flex items-center justify-center gap-2 rounded-full glass py-3 text-sm font-semibold hover:border-brand/40 transition"
                >
                  <Phone className="h-4 w-4" /> Or call {SITE.phone}
                </a>
              </form>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
}) {
  const inputId = `quote-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <div>
      <label
        htmlFor={inputId}
        className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground font-semibold mb-1.5 block"
      >
        {label} {required && <span className="text-brand">*</span>}
      </label>
      <input
        id={inputId}
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-sm focus:outline-none focus:border-brand/40"
      />
    </div>
  );
}

function FinalReview({ clear, quoteId }: { clear: () => void; quoteId: string }) {
  return (
    <>
      <section className="pt-40 pb-24">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-emerald-400/15 border border-emerald-400/30 mb-6">
            <CheckCircle2 className="h-7 w-7 text-emerald-400" />
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-gradient leading-tight">
            Inquiry received.
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">
            Please call our parts specialists at {SITE.phone} with Reference #{quoteId} to confirm
            vehicle fitment, current availability, and freight rates.
          </p>

          <div className="mt-10 glass-strong rounded-3xl p-8 sm:p-10">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-3">
              Reference #{quoteId} · Call now to confirm
            </div>
            <a
              href={SITE.phoneHref}
              className="inline-flex flex-wrap items-center justify-center gap-3 font-display text-3xl sm:text-5xl font-bold text-gradient-brand hover:opacity-90 transition"
            >
              <Phone className="h-8 w-8" /> {SITE.phone}
            </a>
            <div className="mt-3 text-sm text-muted-foreground">{SITE.hours}</div>

            <div className="mt-8 flex flex-wrap gap-3 justify-center">
              <a
                href={SITE.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-brand text-brand-foreground px-6 py-3.5 text-sm font-bold hover:bg-brand/90 transition"
              >
                <Phone className="h-4 w-4" /> Call Now
              </a>
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full glass px-6 py-3.5 text-sm font-bold hover:border-brand/40 transition"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </div>

          <div className="mt-8">
            <Link
              to="/products"
              onClick={() => clear()}
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              ← Continue browsing
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
