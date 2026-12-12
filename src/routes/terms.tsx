import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { CTABand } from "@/components/CTABand";
import { PolicyPage } from "./privacy";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service — Insight Car Parts" },
      {
        name: "description",
        content:
          "Terms governing the use of Insight Car Parts' website, parts catalog, and phone-based inquiry process.",
      },
    ],
  }),
  component: () => (
    <>
      <PageHero eyebrow="Legal" title="Terms of Service" description="Last updated: January 2026" />
      <PolicyPage>
        <p>
          By using this website you agree to the following terms. This page is maintained by Insight
          Car Parts.
        </p>
        <h2>Ordering</h2>
        <p>
          This website is a parts catalog and inquiry system, not an online checkout. All orders are
          placed and confirmed by phone with our specialists.
        </p>
        <h2>Pricing & availability</h2>
        <p>
          Pricing, availability, and shipping estimates displayed or communicated informally are not
          final until confirmed by phone. Prices are subject to change without notice due to market
          conditions.
        </p>
        <h2>Fitment</h2>
        <p>
          Our specialists confirm fitment against VIN data before shipping. Buyer is responsible for
          verifying installation requirements and using a qualified technician.
        </p>
        <h2>Limitation of liability</h2>
        <p>
          Insight Car Parts is not liable for consequential damages arising from improper
          installation, modification, or misuse of any part. Warranty coverage is described on the
          Warranty page.
        </p>
        <h2>Governing law</h2>
        <p>These terms are governed by the laws of the State of Michigan, USA.</p>
      </PolicyPage>
      <CTABand />
    </>
  ),
});
