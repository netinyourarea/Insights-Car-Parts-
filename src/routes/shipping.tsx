import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { CTABand } from "@/components/CTABand";
import { PolicyPage } from "./privacy";

export const Route = createFileRoute("/shipping")({
  head: () => ({
    meta: [
      { title: "Shipping Information — Insight Car Parts" },
      {
        name: "description",
        content:
          "48-hour dispatch, LTL freight for large parts, blanket wrapping for body panels, and residential-friendly options.",
      },
    ],
  }),
  component: () => (
    <>
      <PageHero
        eyebrow="Support"
        title="Shipping Information"
        description="How we get your parts to your bay — safely and fast."
      />
      <PolicyPage>
        <h2>Dispatch times</h2>
        <p>
          In-stock items dispatch within 48 business hours of confirmed payment. Custom-sourced
          parts dispatch within 5–10 business days.
        </p>
        <h2>Carriers</h2>
        <ul>
          <li>Small parts: UPS, FedEx</li>
          <li>Engines & transmissions: LTL freight (SAIA, R+L, XPO)</li>
          <li>Body panels: blanket-wrapped LTL</li>
        </ul>
        <h2>Rates</h2>
        <p>
          Freight is calculated at quote time based on weight, dimensions, and destination. Business
          addresses get preferential LTL rates; residential delivery may add a service fee.
        </p>
        <h2>Damage in transit</h2>
        <p>
          Inspect all shipments before signing. Note any damage on the delivery receipt and notify
          us within 24 hours so we can file a freight claim on your behalf.
        </p>
      </PolicyPage>
      <CTABand />
    </>
  ),
});
