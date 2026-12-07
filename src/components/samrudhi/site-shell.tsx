import { useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { ArrowRight, House, MapPin, Menu, MessageCircle, Phone, Ruler, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { COMPANY, SERVICE_CATALOG } from "@/lib/samrudhi-content";

type NavigationItem = { label: string; href: string } | { label: string; section: string };

const navigationItems: NavigationItem[] = [
  { label: "Services", href: "/services" },
  { label: "Packages", section: "packages" },
  { label: "Projects", section: "projects" },
  { label: "Process", section: "process" },
  { label: "About", section: "about" },
  { label: "FAQs", section: "faqs" },
];

function navigationHref(item: NavigationItem, pathname: string) {
  if ("href" in item) return item.href;
  return pathname === "/" ? `#${item.section}` : `/#${item.section}`;
}

function BrandMark({ href }: { href: string }) {
  return (
    <a aria-label={`${COMPANY.name} home`} className="flex min-w-0 items-center gap-3" href={href}>
      <span className="grid size-10 shrink-0 place-items-center border border-secondary/70 bg-accent text-primary">
        <House aria-hidden="true" className="size-5" strokeWidth={1.8} />
      </span>
      <span className="grid min-w-0 leading-tight">
        <span className="truncate text-xs font-bold text-foreground sm:text-sm">SAMRUDHI</span>
        <span className="truncate text-[0.625rem] font-semibold text-muted-foreground sm:text-xs">CONSTRUCTIONS</span>
      </span>
    </a>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const homeHref = pathname === "/" ? "#top" : "/";

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/95 backdrop-blur-md">
      <div className="site-container grid h-[4.25rem] grid-cols-[minmax(0,1fr)_auto] items-center gap-4 lg:flex lg:justify-between">
        <BrandMark href={homeHref} />
        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
          {navigationItems.map((item) => (
            <a className="site-link text-sm font-medium text-foreground" href={navigationHref(item, pathname)} key={item.label}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild className="hidden lg:inline-flex" size="default">
            <a href={pathname === "/" ? "#quote" : "/#quote"}>Get a quotation <ArrowRight aria-hidden="true" /></a>
          </Button>
          <Button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden"
            onClick={() => setMenuOpen((current) => !current)}
            size="icon"
            variant="outline"
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>
      {menuOpen ? (
        <nav aria-label="Mobile navigation" className="border-t border-border bg-background px-4 py-3 lg:hidden">
          <div className="site-container grid grid-cols-2 gap-x-4 gap-y-1">
            {navigationItems.map((item) => (
              <a
                className="site-link py-3 text-sm font-medium text-foreground"
                href={navigationHref(item, pathname)}
                key={item.label}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a className="col-span-2 mt-1 border-t border-border py-3 text-sm font-semibold text-primary" href={pathname === "/" ? "#quote" : "/#quote"} onClick={() => setMenuOpen(false)}>
              Start a quotation <ArrowRight aria-hidden="true" className="ml-1 inline size-4" />
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}

export function SiteFooter() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  return (
    <footer className="bg-primary pb-24 pt-12 text-primary-foreground lg:pb-0" id="contact">
      <div className="site-container grid gap-9 pb-9 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.7fr_1.2fr_0.9fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center border border-secondary/70 bg-primary-foreground text-primary">
              <House aria-hidden="true" className="size-5" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold">SAMRUDHI CONSTRUCTIONS</p>
              <p className="mt-0.5 text-xs text-primary-foreground/70">{COMPANY.tagline}</p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-primary-foreground/75">
            Residential, commercial, turnkey, and layout development services across Karnataka.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-primary-foreground">Explore</h2>
          <ul className="mt-3 grid gap-2.5 text-sm text-primary-foreground/75">
            {navigationItems.map((item) => (
              <li key={item.label}><a className="site-link" href={navigationHref(item, pathname)}>{item.label}</a></li>
            ))}
            <li><a className="site-link" href="/auth">Admin sign-in</a></li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-primary-foreground">Services</h2>
          <ul className="mt-3 grid gap-2.5 text-sm text-primary-foreground/75">
            {SERVICE_CATALOG.map((service) => (
              <li key={service.slug}>
                <a className="site-link" href={service.slug === "layout-development" ? "/services/layout-development" : "/#quote"}>
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-primary-foreground">Contact</h2>
          <p className="mt-3 text-sm text-primary-foreground/75">{COMPANY.contactName}</p>
          <a className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-primary-foreground" href={`tel:${COMPANY.phoneInternational}`}>
            <Phone aria-hidden="true" className="size-4 text-secondary" /> {COMPANY.phone}
          </a>
          <p className="mt-3 flex items-center gap-2 text-sm text-primary-foreground/75">
            <MapPin aria-hidden="true" className="size-4 text-secondary" /> {COMPANY.coverage}
          </p>
          <Button asChild className="mt-4 bg-secondary text-secondary-foreground hover:bg-secondary/90" size="sm">
            <a href={COMPANY.whatsappUrl} rel="noreferrer" target="_blank">
              <MessageCircle aria-hidden="true" /> WhatsApp us
            </a>
          </Button>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className="site-container flex flex-col gap-2 py-4 text-xs text-primary-foreground/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Samrudhi Constructions.</p>
          <p>Building Dreams • Creating Value</p>
        </div>
      </div>
    </footer>
  );
}

export function ContactShortcuts() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const quoteHref = pathname === "/" ? "#quote" : pathname === "/services/layout-development" ? "#enquiry" : "/#quote";

  return (
    <>
      <a
        aria-label="Chat with Samrudhi Constructions on WhatsApp"
        className="fixed bottom-24 right-4 z-30 grid size-12 place-items-center border border-secondary bg-background text-primary shadow-elegant transition-transform hover:scale-105 lg:bottom-6 lg:right-6"
        href={COMPANY.whatsappUrl}
        rel="noreferrer"
        target="_blank"
        title="Chat on WhatsApp"
      >
        <MessageCircle aria-hidden="true" className="size-5" />
      </a>
      <nav aria-label="Quick contact" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-border bg-background p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] lg:hidden">
        <Button asChild size="sm" variant="outline">
          <a href={`tel:${COMPANY.phoneInternational}`}><Phone aria-hidden="true" /> Call</a>
        </Button>
        <Button asChild size="sm">
          <a href={quoteHref}><Ruler aria-hidden="true" /> Get a quote</a>
        </Button>
      </nav>
    </>
  );
}