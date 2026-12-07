import { createFileRoute } from "@tanstack/react-router";

import { AdminEnquiriesPage } from "@/components/samrudhi/admin-enquiries-page";

export const Route = createFileRoute("/_authenticated/admin/enquiries")({
  head: () => ({
    meta: [
      { title: "Customer Enquiries | Samrudhi Constructions" },
      { name: "description", content: "Private customer enquiry and follow-up management for Samrudhi Constructions administrators." },
      { property: "og:title", content: "Customer Enquiries | Samrudhi Constructions" },
      { property: "og:description", content: "Review customer project requirements and enquiry follow-up status." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AdminEnquiriesPage,
});