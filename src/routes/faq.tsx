import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CTABand } from "@/components/CTABand";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Insight Car Parts" },
      {
        name: "description",
        content:
          "Answers to common questions about fitment, shipping, warranty, returns, and how our inquiry process works.",
      },
      { property: "og:title", content: "FAQ — Insight Car Parts" },
      {
        property: "og:description",
        content: "Common questions about ordering, fitment, and warranty.",
      },
    ],
  }),
  component: FAQ,
});

const CATEGORIES = ["Ordering", "Shipping", "Fitment", "Warranty & Returns", "About Us"];

const FAQS: { cat: string; q: string; a: string }[] = [
  {
    cat: "Ordering",
    q: "Why don't you show prices online?",
    a: "Pricing depends on VIN, condition tier, freight, and current availability. We quote by phone in minutes so you get a confirmed number, not an estimate.",
  },
  {
    cat: "Ordering",
    q: "How do I place an order?",
    a: "Browse the catalog, add parts to your Inquiry Cart, and submit the form. Or call us directly — most orders confirm same-day.",
  },
  {
    cat: "Ordering",
    q: "Do you accept trade accounts?",
    a: "Yes — independent shops, collision centers, and dealer groups get dedicated account managers and net terms. Ask us on your first call.",
  },
  {
    cat: "Shipping",
    q: "How fast do you ship?",
    a: "48-hour dispatch on in-stock items. LTL freight typically arrives in 3–7 business days depending on distance.",
  },
  {
    cat: "Shipping",
    q: "Do you ship internationally?",
    a: "We ship across the continental US and to most Canadian provinces. Freight quotes are provided on your call.",
  },
  {
    cat: "Fitment",
    q: "How do I confirm the part fits my vehicle?",
    a: "Have your VIN ready when you call. We cross-reference in real time against factory data.",
  },
  {
    cat: "Fitment",
    q: "What if the part doesn't fit?",
    a: "If we quoted it against your VIN and it doesn't fit, we cover the return freight and refund. See Return Policy for details.",
  },
  {
    cat: "Warranty & Returns",
    q: "What warranty comes with parts?",
    a: "Warranty varies by condition tier — from 30 days on Grade B used parts to 24 months on New OEM. Each listing shows its warranty.",
  },
  {
    cat: "Warranty & Returns",
    q: "How do returns work?",
    a: "Returns must be initiated within 14 days. Parts must be uninstalled and in original condition. See our full Return Policy.",
  },
  {
    cat: "About Us",
    q: "Where are you located?",
    a: "Our main facility is in Detroit, MI. We ship parts nationwide from that single location for consistency.",
  },
  {
    cat: "About Us",
    q: "How long have you been in business?",
    a: "Contact Insight Car Parts to learn more about our team and current inventory.",
  },
];

function FAQ() {
  const [cat, setCat] = useState<string>("Ordering");
  const [open, setOpen] = useState<number | null>(0);
  const filtered = FAQS.filter((f) => f.cat === cat);

  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Questions? We've got answers."
        description="The most common things customers ask before ordering. Still not sure? Call us — we're on the line, not on hold."
      />

      <section className="pb-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => {
                  setCat(c);
                  setOpen(0);
                }}
                className={cn(
                  "rounded-full px-4 py-2 text-xs font-semibold transition",
                  cat === c
                    ? "bg-brand text-brand-foreground shadow-[0_10px_20px_-10px_var(--brand)]"
                    : "glass hover:border-brand/40",
                )}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {filtered.map((f, i) => (
              <div key={i} className="glass rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left gap-4"
                >
                  <span className="font-display font-semibold text-sm sm:text-base">{f.q}</span>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/5 border border-white/10">
                    {open === i ? (
                      <Minus className="h-3.5 w-3.5" />
                    ) : (
                      <Plus className="h-3.5 w-3.5" />
                    )}
                  </span>
                </button>
                {open === i && (
                  <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed animate-fade-up">
                    {f.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
