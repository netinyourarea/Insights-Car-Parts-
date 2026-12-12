import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { CTABand } from "@/components/CTABand";
import { PolicyPage } from "./privacy";

export const Route = createFileRoute("/warranty")({
  head: () => ({
    meta: [
      { title: "Warranty Information — Insight Car Parts" },
      {
        name: "description",
        content:
          "Warranty coverage across our OEM, refurbished, used, and aftermarket parts — up to 24 months on qualifying items.",
      },
    ],
  }),
  component: () => (
    <>
      <PageHero
        eyebrow="Support"
        title="Warranty Information"
        description="Standard warranty tiers by condition and product category."
      />
      <PolicyPage>
        <h2>Coverage tiers</h2>
        <ul>
          <li>
            <strong>New OEM parts:</strong> 24-month manufacturer warranty (some categories up to
            lifetime).
          </li>
          <li>
            <strong>Refurbished / Reman:</strong> 12-month replacement warranty.
          </li>
          <li>
            <strong>Used — Grade A:</strong> 6-month parts warranty.
          </li>
          <li>
            <strong>Used — Grade B:</strong> 30-day parts warranty.
          </li>
          <li>
            <strong>Aftermarket:</strong> Coverage per manufacturer — often lifetime.
          </li>
        </ul>
        <h2>What's covered</h2>
        <p>Manufacturer defects and premature functional failure of the component itself.</p>
        <h2>What's excluded</h2>
        <ul>
          <li>Damage from improper installation</li>
          <li>Modification or non-OEM tuning</li>
          <li>Misuse, accident, or environmental damage</li>
          <li>Labor costs and consequential damages</li>
        </ul>
        <h2>How to make a claim</h2>
        <p>
          Call our warranty desk at the number in your invoice within the warranty window. Have your
          SKU and installation records ready.
        </p>
      </PolicyPage>
      <CTABand />
    </>
  ),
});
