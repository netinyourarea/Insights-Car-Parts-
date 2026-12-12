import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { PageHero } from "@/components/PageHero";
import { CTABand } from "@/components/CTABand";

export function PolicyPage({ children }: { children: ReactNode }) {
  return (
    <section className="pb-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="glass rounded-3xl p-8 sm:p-10 prose prose-invert prose-sm max-w-none prose-headings:font-display prose-headings:text-foreground prose-p:text-muted-foreground prose-li:text-muted-foreground prose-strong:text-foreground prose-a:text-brand">
          {children}
        </div>
      </div>
    </section>
  );
}

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Insight Car Parts" },
      {
        name: "description",
        content:
          "How we collect, use, and protect information from customers and website visitors.",
      },
    ],
  }),
  component: () => (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" description="Last updated: January 2026" />
      <PolicyPage>
        <p>
          This page is maintained by Insight Car Parts to describe how we handle information about
          customers and website visitors. It is not legal advice or an independent certification.
        </p>
        <h2>Information we collect</h2>
        <p>
          We collect information you share when you submit an inquiry, request a quote, or contact
          us — including name, phone number, email, and vehicle details.
        </p>
        <h2>How we use information</h2>
        <ul>
          <li>Respond to inquiries and provide parts quotes</li>
          <li>Verify vehicle fitment against VIN data</li>
          <li>Arrange freight and delivery</li>
          <li>Follow up on warranty questions</li>
        </ul>
        <h2>Sharing</h2>
        <p>
          We do not sell customer information. We share limited information with freight carriers
          and payment processors only as needed to fulfill your request.
        </p>
        <h2>Retention</h2>
        <p>
          We retain inquiry and order records for as long as required to support warranty claims and
          comply with tax and business regulations.
        </p>
        <h2>Your choices</h2>
        <p>
          You may request access to, correction of, or deletion of your personal information by
          contacting our team by phone or email.
        </p>
        <h2>Contact</h2>
        <p>
          Questions about privacy? Call us or email{" "}
          <a href="mailto:parts@axleprime.example">parts@axleprime.example</a>.
        </p>
      </PolicyPage>
      <CTABand />
    </>
  ),
});
