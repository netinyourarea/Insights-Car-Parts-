import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { CTABand } from "@/components/CTABand";
import { PolicyPage } from "./privacy";

export const Route = createFileRoute("/returns")({
  head: () => ({
    meta: [
      { title: "Return Policy — Insight Car Parts" },
      {
        name: "description",
        content:
          "14-day return window on eligible parts. Uninstalled, original condition required. Fitment-guaranteed items covered by our fit-or-return commitment.",
      },
    ],
  }),
  component: () => (
    <>
      <PageHero
        eyebrow="Support"
        title="Return Policy"
        description="Clear, fair, and written down."
      />
      <PolicyPage>
        <h2>Return window</h2>
        <p>
          Returns must be initiated within 14 days of delivery. Contact us by phone to open a
          return.
        </p>
        <h2>Condition requirements</h2>
        <ul>
          <li>Uninstalled and in original packaging</li>
          <li>All original tags, labels, and cores intact</li>
          <li>No paint, drilling, or modification</li>
        </ul>
        <h2>Fitment guarantee</h2>
        <p>
          If we quoted a part against your VIN and it doesn't fit, we cover return freight and issue
          a full refund.
        </p>
        <h2>Restocking fees</h2>
        <p>
          Non-fitment returns may be subject to a 15% restocking fee. Special-order and
          custom-sourced parts are non-returnable unless defective.
        </p>
        <h2>Refunds</h2>
        <p>
          Refunds are issued to the original payment method within 5–7 business days of receiving
          the returned part in acceptable condition.
        </p>
      </PolicyPage>
      <CTABand />
    </>
  ),
});
