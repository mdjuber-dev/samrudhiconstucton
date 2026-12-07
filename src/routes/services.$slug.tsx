import { createFileRoute, notFound } from "@tanstack/react-router";

import { ServiceDetailPage } from "@/components/samrudhi/service-detail-page";
import { SERVICE_CATALOG } from "@/lib/samrudhi-content";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = SERVICE_CATALOG.find((item) => item.slug === params.slug);
    if (!service) throw notFound();
    return { slug: service.slug, title: service.title, description: service.description };
  },
  head: ({ loaderData }) => {
    const title = `${loaderData?.title ?? "Construction Service"} | Samrudhi Constructions`;
    const description = loaderData?.description ?? "Explore Samrudhi Constructions services across Karnataka.";
    const pageUrl = `https://samrudhiconstucton.lovable.app/services/${loaderData?.slug ?? ""}`;

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: pageUrl },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: pageUrl }],
    };
  },
  component: ServiceDetailRoute,
});

function ServiceDetailRoute() {
  const { slug } = Route.useLoaderData();
  return <ServiceDetailPage slug={slug} />;
}