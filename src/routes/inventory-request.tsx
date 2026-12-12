import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/inventory-request")({
  head: () => ({
    meta: [
      { title: "Request Inventory — Insight Car Parts" },
      {
        name: "description",
        content:
          "Can't find the part you need? Submit a request and our sourcing team will locate it nationwide.",
      },
    ],
  }),
  component: Request,
});

function Request() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    vin: "",
    part: "",
    notes: "",
  });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Request submitted", {
      description: "Our sourcing team will call you back within one business day.",
    });
    setForm({ name: "", phone: "", email: "", vin: "", part: "", notes: "" });
  };

  return (
    <>
      <PageHero
        eyebrow="Inventory request"
        title="Can't find it? We'll source it."
        description="Tell us what you need. Our sourcing team taps into a nationwide network of dismantlers, OEM channels, and reman shops — typically within 48 hours."
      />

      <section className="pb-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <form onSubmit={submit} className="glass-strong rounded-3xl p-8 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <F
                label="Full name"
                required
                value={form.name}
                onChange={(v) => setForm({ ...form, name: v })}
              />
              <F
                label="Phone"
                type="tel"
                required
                value={form.phone}
                onChange={(v) => setForm({ ...form, phone: v })}
              />
            </div>
            <F
              label="Email"
              type="email"
              required
              value={form.email}
              onChange={(v) => setForm({ ...form, email: v })}
            />
            <F
              label="Vehicle VIN or Year/Make/Model"
              required
              value={form.vin}
              onChange={(v) => setForm({ ...form, vin: v })}
            />
            <F
              label="Part(s) needed"
              required
              value={form.part}
              onChange={(v) => setForm({ ...form, part: v })}
            />
            <div>
              <label className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground font-semibold mb-1.5 block">
                Additional notes
              </label>
              <textarea
                rows={4}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className="w-full rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-sm focus:outline-none focus:border-brand/40"
              />
            </div>
            <div className="flex gap-3">
              <button
                type="submit"
                className="flex-1 rounded-full bg-brand text-brand-foreground py-3.5 text-sm font-bold hover:bg-brand/90 transition shadow-[0_15px_30px_-10px_var(--brand)]"
              >
                Submit Request
              </button>
              <a
                href={SITE.phoneHref}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full glass py-3.5 text-sm font-bold hover:border-brand/40 transition"
              >
                <Phone className="h-4 w-4" /> Call Instead
              </a>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}

function F({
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
  return (
    <div>
      <label className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground font-semibold mb-1.5 block">
        {label} {required && <span className="text-brand">*</span>}
      </label>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-sm focus:outline-none focus:border-brand/40"
      />
    </div>
  );
}
