import {
  ArrowRight,
  Building2,
  House,
  Layers,
  Map,
  MessageCircle,
  Paintbrush,
  Truck,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import apartmentImage from "@/assets/samrudhi-apartments.webp";
import commercialImage from "@/assets/samrudhi-commercial.webp";
import concreteImage from "@/assets/samrudhi-concrete.webp";
import excavationImage from "@/assets/samrudhi-excavation.webp";
import layoutImage from "@/assets/samrudhi-layout-development.jpg";
import renovationImage from "@/assets/samrudhi-renovation.webp";
import turnkeyImage from "@/assets/samrudhi-turnkey.webp";
import villaImage from "@/assets/samrudhi-villa.webp";
import { COMPANY, SERVICE_CATALOG, type ServiceSlug } from "@/lib/samrudhi-content";

const serviceVisuals: Record<ServiceSlug, { image: string; imageAlt: string; icon: LucideIcon }> = {
  "residential-house-construction": {
    image: villaImage,
    imageAlt: "Contemporary home surrounded by a landscaped garden",
    icon: House,
  },
  "commercial-building-construction": {
    image: commercialImage,
    imageAlt: "Modern glass and stone commercial building",
    icon: Building2,
  },
  "apartment-construction": {
    image: apartmentImage,
    imageAlt: "Modern apartment building with landscaped balconies",
    icon: Building2,
  },
  "turnkey-construction": {
    image: turnkeyImage,
    imageAlt: "Construction team reviewing plans outside a contemporary home",
    icon: Layers,
  },
  "jcb-excavation": {
    image: excavationImage,
    imageAlt: "Excavator preparing a residential plot",
    icon: Truck,
  },
  "ready-mix-concrete": {
    image: concreteImage,
    imageAlt: "Concrete pump and mixer truck at a foundation pour",
    icon: Truck,
  },
  "layout-development": {
    image: layoutImage,
    imageAlt: "Aerial view of a residential plotted layout",
    icon: Map,
  },
  "renovation-remodeling": {
    image: renovationImage,
    imageAlt: "Bright renovated living room with natural timber finishes",
    icon: Paintbrush,
  },
};

const layoutWhatsApp = `${COMPANY.whatsappUrl}?text=${encodeURIComponent("Hello Samrudhi Constructions, I would like to enquire about Layout Development.")}`;

export function ServiceCardGrid() {
  return (
    <div className="grid grid-cols-1 gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
      {SERVICE_CATALOG.map((service, index) => {
        const visual = serviceVisuals[service.slug];
        const isLayoutDevelopment = service.slug === "layout-development";
        const Icon = visual.icon;

        return (
          <article className="service-card group min-w-0" key={service.slug}>
            <div className="service-image">
              <img alt={visual.imageAlt} decoding="async" loading="lazy" src={visual.image} />
            </div>
            <div className="relative -mt-5 ml-auto grid size-10 place-items-center border border-secondary/60 bg-background text-primary">
              <Icon aria-hidden="true" className="size-5" />
            </div>
            <div className="mt-1 border-b border-border pb-5">
              <p className="text-xs font-semibold text-brand-gold">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 text-lg font-semibold leading-snug text-foreground">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.description}</p>
              <Button asChild className="mt-4 w-full" size="sm" variant="outline">
                <a aria-label={`Explore more about ${service.title}`} href={isLayoutDevelopment ? "/services/layout-development" : "/#quote"}>
                  Explore More <ArrowRight aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
              {isLayoutDevelopment ? (
                <>
                  <Button asChild className="mt-2 w-full" size="sm">
                    <a href="/services/layout-development#enquiry">Get Free Quote <ArrowRight aria-hidden="true" /></a>
                  </Button>
                  <Button asChild className="mt-2 w-full" size="sm" variant="outline">
                    <a href={layoutWhatsApp} rel="noreferrer" target="_blank">
                      <MessageCircle aria-hidden="true" /> WhatsApp Enquiry
                    </a>
                  </Button>
                </>
              ) : null}
            </div>
          </article>
        );
      })}
    </div>
  );
}