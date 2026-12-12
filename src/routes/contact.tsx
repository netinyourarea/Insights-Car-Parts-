import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SITE } from "@/lib/site";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Insight Car Parts" },
      {
        name: "description",
        content:
          "Call, message, or visit our Detroit facility. Fastest response is by phone — we quote in minutes.",
      },
      { property: "og:title", content: "Contact — Insight Car Parts" },
      {
        property: "og:description",
        content: "Reach our parts specialists by phone, email, or WhatsApp.",
      },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message received", { description: "We'll respond within one business hour." });
    setForm({ name: "", phone: "", email: "", message: "" });
  };
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to a real specialist."
        description="Skip the wait. Our team answers the phone during business hours and quotes most parts in under 10 minutes."
      />

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-4">
            <a
              href={SITE.phoneHref}
              className="block glass-strong rounded-2xl p-6 hover:border-brand/40 transition group"
            >
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand/15 border border-brand/30 mb-4">
                <Phone className="h-5 w-5 text-brand" />
              </div>
              <div className="text-[11px] uppercase tracking-[0.2em] text-brand font-semibold">
                Call — fastest
              </div>
              <div className="mt-1 font-display text-2xl font-bold group-hover:text-brand transition-colors">
                {SITE.phone}
              </div>
              <div className="mt-1 text-xs text-muted-foreground">{SITE.hours}</div>
            </a>
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="block glass rounded-2xl p-6 hover:border-brand/40 transition"
            >
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-white/5 border border-white/10 mb-4">
                <MessageCircle className="h-5 w-5 text-brand" />
              </div>
              <div className="text-[11px] uppercase tracking-[0.2em] text-brand font-semibold">
                WhatsApp
              </div>
              <div className="mt-1 font-display text-lg font-semibold">Message us anytime</div>
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="block glass rounded-2xl p-6 hover:border-brand/40 transition"
            >
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-white/5 border border-white/10 mb-4">
                <Mail className="h-5 w-5 text-brand" />
              </div>
              <div className="text-[11px] uppercase tracking-[0.2em] text-brand font-semibold">
                Email
              </div>
              <div className="mt-1 font-display text-lg font-semibold">{SITE.email}</div>
            </a>
            <div className="glass rounded-2xl p-6">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-white/5 border border-white/10 mb-4">
                <MapPin className="h-5 w-5 text-brand" />
              </div>
              <div className="text-[11px] uppercase tracking-[0.2em] text-brand font-semibold">
                Visit
              </div>
              <div className="mt-1 font-display text-base font-semibold">{SITE.address}</div>
              <div className="mt-1 text-xs text-muted-foreground flex items-center gap-1">
                <Clock className="h-3 w-3" /> {SITE.hours}
              </div>
            </div>
          </div>

          <form onSubmit={submit} className="glass-strong rounded-3xl p-8">
            <h2 className="font-display text-2xl font-bold">Send us a message</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              We respond within one business hour. For fastest service, call {SITE.phone}.
            </p>

            <div className="mt-6 space-y-4">
              <Field
                label="Full name"
                required
                value={form.name}
                onChange={(v) => setForm({ ...form, name: v })}
              />
              <div className="grid sm:grid-cols-2 gap-4">
                <Field
                  label="Phone"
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
              </div>
              <div>
                <label className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground font-semibold mb-1.5 block">
                  Message *
                </label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-sm focus:outline-none focus:border-brand/40"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 rounded-full bg-brand text-brand-foreground py-3.5 text-sm font-bold hover:bg-brand/90 transition shadow-[0_15px_30px_-10px_var(--brand)]"
                >
                  Send Message
                </button>
                <a
                  href={SITE.phoneHref}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full glass py-3.5 text-sm font-bold hover:border-brand/40 transition"
                >
                  <Phone className="h-4 w-4" /> Call Now
                </a>
              </div>
            </div>
          </form>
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
