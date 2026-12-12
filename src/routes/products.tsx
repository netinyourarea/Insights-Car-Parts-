import { createFileRoute, Outlet } from "@tanstack/react-router";
import { z } from "zod";
import { zodValidator, fallback } from "@tanstack/zod-adapter";

const productsSearchSchema = z.object({
  q: fallback(z.string(), "").default(""),
  category: fallback(z.string(), "").default(""),
  make: fallback(z.string(), "").default(""),
  condition: fallback(z.string(), "").default(""),
  sort: fallback(z.enum(["relevance", "name", "manufacturer"]), "relevance").default("relevance"),
});

export const Route = createFileRoute("/products")({
  validateSearch: zodValidator(productsSearchSchema),
  head: () => ({
    meta: [
      { title: "Inventory — Insight Car Parts" },
      {
        name: "description",
        content:
          "Browse inspected engines, transmissions, and automotive parts. Call our specialists to confirm VIN fitment, availability, and freight.",
      },
      { property: "og:title", content: "Inventory — Insight Car Parts" },
      {
        property: "og:description",
        content: "Explore 15 inspected automotive components across three core categories.",
      },
    ],
  }),
  component: () => <Outlet />,
});
