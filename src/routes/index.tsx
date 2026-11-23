import { createFileRoute } from "@tanstack/react-router";
import { SamrudhiHomePage } from "@/components/samrudhi/home-page";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Samrudhi Constructions | Building Dreams, Creating Value" },
      { name: "description", content: "Explore home, commercial, turnkey, and infrastructure construction services across Karnataka with Samrudhi Constructions." },
      { property: "og:title", content: "Samrudhi Constructions | Building Dreams, Creating Value" },
      { property: "og:description", content: "Construction services across Karnataka, with project enquiries and package details in one place." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SamrudhiHomePage,
});
