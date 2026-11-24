import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowRight,
  Building2,
  Check,
  ChevronLeft,
  ChevronRight,
  House,
  Layers,
  MapPin,
  Menu,
  MessageCircle,
  Paintbrush,
  Phone,
  Route,
  Ruler,
  Truck,
  X,
} from "lucide-react";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import villaImage from "@/assets/samrudhi-villa.webp";
import apartmentImage from "@/assets/samrudhi-apartments.webp";
import commercialImage from "@/assets/samrudhi-commercial.webp";
import excavationImage from "@/assets/samrudhi-excavation.webp";
import concreteImage from "@/assets/samrudhi-concrete.webp";
import roadworkImage from "@/assets/samrudhi-roadwork.webp";
import renovationImage from "@/assets/samrudhi-renovation.webp";
import turnkeyImage from "@/assets/samrudhi-turnkey.webp";
import {
  COMPANY,
  FAQS,
  HERO_SLIDE_INTERVAL_MS,
  PACKAGES,
  PROCESS_STEPS,
  PROJECT_CATEGORIES,
  SPECIFICATION_CATEGORIES,
  type SpecificationCategory,
} from "@/lib/samrudhi-content";

const navItems = [
  { label: "Services", href: "#services" },
  { label: "Packages", href: "#packages" },
  { label: "Projects", href: "#projects" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "FAQs", href: "#faqs" },
];

const services = [
  {
    title: "Residential House Construction",
    description: "Explore a home-building brief shaped around your plans, plot, and priorities.",
    image: villaImage,
    imageAlt: "Contemporary stone-and-timber home surrounded by a landscaped garden",
    icon: House,
  },
  {
    title: "Commercial Building Construction",
    description: "Discuss a construction scope for your planned commercial space.",
    image: commercialImage,
    imageAlt: "Modern glass and stone commercial building",
    icon: Building2,
  },
  {
    title: "Apartment Construction",
    description: "Share your apartment project needs and discuss a suitable next step.",
    image: apartmentImage,
    imageAlt: "Modern apartment building with landscaped balconies",
    icon: Building2,
  },
  {
    title: "Turnkey Construction",
    description: "Bring your home's planning and construction conversation together.",
    image: turnkeyImage,
    imageAlt: "Construction team reviewing plans outside a contemporary Indian home",
    icon: Layers,
  },
  {
    title: "JCB & Excavation",
    description: "Discuss excavation and earthwork needs for your project.",
    image: excavationImage,
    imageAlt: "Excavator preparing a residential plot",
    icon: Truck,
  },
  {
    title: "Ready Mix Concrete",
    description: "Talk through ready mix concrete requirements for your build.",
    image: concreteImage,
    imageAlt: "Concrete pump and mixer truck at a foundation pour",
    icon: Truck,
  },
  {
    title: "Road Construction",
    description: "Explore road construction requirements for your project.",
    image: roadworkImage,
    imageAlt: "Newly paved road with roadwork equipment in the distance",
    icon: Route,
  },
  {
    title: "Renovation & Remodeling",
    description: "Plan the next phase of an existing home or workspace.",
    image: renovationImage,
    imageAlt: "Bright renovated living room with natural timber finishes",
    icon: Paintbrush,
  },
] as const;

const heroSlides = [
  { image: villaImage, label: "Contemporary villa" },
  { image: apartmentImage, label: "Residential apartments" },
  { image: commercialImage, label: "Commercial building" },
  { image: excavationImage, label: "JCB and excavation work" },
  { image: concreteImage, label: "Ready mix concrete" },
  { image: roadworkImage, label: "Road construction" },
  { image: renovationImage, label: "Modern home renovation" },
] as const;

const projectPreview: Array<{
  category: (typeof PROJECT_CATEGORIES)[number];
  slug: string;
  title: string;
}> = [];

function BrandMark() {
  return (
    <a aria-label={`${COMPANY.name} home`} className="flex min-w-0 items-center gap-3" href="#top">
      <span className="grid size-10 shrink-0 place-items-center border border-secondary/70 bg-accent text-primary">
        <House aria-hidden="true" className="size-5" strokeWidth={1.8} />
      </span>
      <span className="grid min-w-0 leading-tight">
        <span className="truncate text-xs font-bold tracking-normal text-foreground sm:text-sm">SAMRUDHI</span>
        <span className="truncate text-[0.625rem] font-semibold tracking-normal text-muted-foreground sm:text-xs">CONSTRUCTIONS</span>
      </span>
    </a>
  );
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/95 backdrop-blur-md">
      <div className="site-container grid h-[4.25rem] grid-cols-[minmax(0,1fr)_auto] items-center gap-4 lg:flex lg:justify-between">
        <BrandMark />
        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <a className="site-link text-sm font-medium text-foreground" href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild className="hidden lg:inline-flex" size="default">
            <a href="#quote">Get a quotation <ArrowRight aria-hidden="true" /></a>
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
            {navItems.map((item) => (
              <a
                className="site-link py-3 text-sm font-medium text-foreground"
                href={item.href}
                key={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a className="col-span-2 mt-1 border-t border-border py-3 text-sm font-semibold text-primary" href="#quote" onClick={() => setMenuOpen(false)}>
              Start a quotation <ArrowRight aria-hidden="true" className="ml-1 inline size-4" />
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}

function QuoteField({ children, className = "", label, name, ...props }: React.ComponentProps<typeof Input> & { label: string }) {
  return (
    <label className={`hero-field ${className}`}>
      <span className="field-label">{label}</span>
      <Input aria-label={label} name={name} {...props} />
      {children}
    </label>
  );
}

function QuoteForm() {
  const [status, setStatus] = useState<"idle" | "not-connected">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("not-connected");
  }

  return (
    <form className="hero-quote rounded-lg p-4 sm:p-5" id="quote" onSubmit={handleSubmit}>
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="section-kicker">Your project starts here</p>
          <h2 className="mt-1 font-display text-2xl font-semibold leading-tight text-primary sm:text-3xl">Get an instant quotation</h2>
        </div>
        <span className="mt-1 grid size-9 shrink-0 place-items-center border border-secondary/70 bg-accent text-primary">
          <Ruler aria-hidden="true" className="size-4" />
        </span>
      </div>
      <p className="mb-4 text-xs leading-relaxed text-muted-foreground">
        Share a few project details. Final pricing and scope will be confirmed by the Samrudhi team.
      </p>
      <div className="grid grid-cols-2 gap-x-3 gap-y-2.5">
        <QuoteField autoComplete="name" label="Name" maxLength={100} name="name" placeholder="Your name" required />
        <QuoteField autoComplete="tel" label="Contact number" maxLength={20} name="phone" placeholder="10-digit number" required type="tel" />
        <QuoteField autoComplete="email" className="col-span-2 sm:col-span-1" label="Email" maxLength={255} name="email" placeholder="you@example.com" required type="email" />
        <QuoteField autoComplete="address-level2" className="col-span-2 sm:col-span-1" label="Project location" maxLength={120} name="location" placeholder="Town or district" required />
        <QuoteField label="Plot size" maxLength={80} name="plot_size" placeholder="e.g. 30 × 40 ft" required />
        <label className="hero-field">
          <span className="field-label">Construction type</span>
          <Select name="construction_type" required>
            <SelectTrigger aria-label="Construction type" className="bg-background">
              <SelectValue placeholder="Select a type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="residential">Residential house</SelectItem>
              <SelectItem value="rental">Rental house</SelectItem>
              <SelectItem value="commercial">Commercial</SelectItem>
              <SelectItem value="turnkey">Complete turnkey</SelectItem>
              <SelectItem value="renovation">Renovation</SelectItem>
              <SelectItem value="other">Other service</SelectItem>
            </SelectContent>
          </Select>
        </label>
        <label className="hero-field">
          <span className="field-label">Number of floors</span>
          <Select name="floors" required>
            <SelectTrigger aria-label="Number of floors" className="bg-background">
              <SelectValue placeholder="Choose floors" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">1 floor</SelectItem>
              <SelectItem value="2">2 floors</SelectItem>
              <SelectItem value="3">3 floors</SelectItem>
              <SelectItem value="4">4 floors</SelectItem>
              <SelectItem value="5+">5 or more floors</SelectItem>
              <SelectItem value="undecided">Not decided</SelectItem>
            </SelectContent>
          </Select>
        </label>
        <QuoteField label="Estimated budget (₹)" max="1000000000" min="0" name="budget" placeholder="Optional" step="1000" type="number" />
      </div>
      <Button className="mt-4 w-full" size="lg" type="submit">
        Get instant quotation <ArrowRight aria-hidden="true" />
      </Button>
      {status === "not-connected" ? (
        <p className="mt-3 text-xs leading-relaxed text-destructive" role="status">
          Online enquiries are being connected. Please call or WhatsApp {COMPANY.contactName} at {COMPANY.phone} for now.
        </p>
      ) : null}
    </form>
  );
}

function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const currentSlide = heroSlides[activeSlide] ?? heroSlides[0];

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, HERO_SLIDE_INTERVAL_MS);

    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    const nextImage = heroSlides[(activeSlide + 1) % heroSlides.length];
    if (!nextImage) return;

    const nextSlide = new window.Image();
    nextSlide.src = nextImage.image;
  }, [activeSlide]);

  function showPreviousSlide() {
    setActiveSlide((current) => (current - 1 + heroSlides.length) % heroSlides.length);
  }

  function showNextSlide() {
    setActiveSlide((current) => (current + 1) % heroSlides.length);
  }

  return (
    <section aria-label="Samrudhi Constructions image slideshow" aria-roledescription="carousel" className="hero-section" id="top">
      <div aria-hidden="true" className="hero-photo">
        <img
          alt=""
          className="hero-slide-image"
          decoding="async"
          fetchPriority={activeSlide === 0 ? "high" : "auto"}
          key={currentSlide.image}
          src={currentSlide.image}
        />
      </div>
      <div aria-hidden="true" className="hero-wash" />
      <div className="site-container hero-inner">
        <div className="hero-copy">
          <p className="section-kicker text-secondary">{COMPANY.coverage}</p>
          <h1 className="hero-title mt-3 text-primary-foreground">Building Dreams, Creating Value</h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-primary-foreground/90 sm:text-base">
            From dream homes to commercial developments, Samrudhi Constructions delivers quality construction solutions across Karnataka.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <Button asChild className="bg-secondary text-secondary-foreground hover:bg-secondary/90" size="lg">
              <a href="#quote">Get instant quotation <ArrowRight aria-hidden="true" /></a>
            </Button>
            <Button asChild className="border-primary-foreground/60 bg-primary/30 text-primary-foreground hover:bg-primary/70 hover:text-primary-foreground" size="lg" variant="outline">
              <a href="#services">Explore our construction <ArrowRight aria-hidden="true" /></a>
            </Button>
            <Button asChild className="border-primary-foreground/60 bg-primary/30 text-primary-foreground hover:bg-primary/70 hover:text-primary-foreground" size="lg" variant="outline">
              <a href={COMPANY.whatsappUrl} rel="noreferrer" target="_blank"><MessageCircle aria-hidden="true" /> WhatsApp us</a>
            </Button>
          </div>
          <div aria-label="Slideshow controls" className="mt-4 flex items-center gap-2" role="group">
            <Button aria-label="Previous hero image" className="border-primary-foreground/60 bg-primary/30 text-primary-foreground hover:bg-primary/70 hover:text-primary-foreground" onClick={showPreviousSlide} size="icon" title="Previous image" variant="outline">
              <ChevronLeft aria-hidden="true" />
            </Button>
            <div aria-label="Choose a hero image" className="flex items-center" role="group">
              {heroSlides.map((slide, index) => (
                <Button
                  aria-label={`Show slide ${index + 1}: ${slide.label}`}
                  aria-pressed={activeSlide === index}
                  className="size-8 min-h-8 min-w-8 p-0 text-primary-foreground hover:bg-primary/50"
                  key={slide.label}
                  onClick={() => setActiveSlide(index)}
                  size="icon"
                  title={slide.label}
                  variant="ghost"
                >
                  <span className={`block h-1.5 rounded-full transition-all ${activeSlide === index ? "w-5 bg-secondary" : "w-1.5 bg-primary-foreground/70"}`} />
                </Button>
              ))}
            </div>
            <Button aria-label="Next hero image" className="border-primary-foreground/60 bg-primary/30 text-primary-foreground hover:bg-primary/70 hover:text-primary-foreground" onClick={showNextSlide} size="icon" title="Next image" variant="outline">
              <ChevronRight aria-hidden="true" />
            </Button>
          </div>
        </div>
        <QuoteForm />
      </div>
    </section>
  );
}

function Highlights() {
  const highlights = [
    { label: "Service coverage", value: COMPANY.coverage, icon: MapPin },
    { label: "Your point of contact", value: COMPANY.contactName, icon: Phone },
    { label: "From first request to", value: "Final handover", icon: Check },
  ];

  return (
    <section aria-label="Company highlights" className="border-b border-border bg-background py-7 sm:py-9">
      <div className="site-container grid grid-cols-1 divide-y divide-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {highlights.map(({ icon: Icon, label, value }) => (
          <div className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-center gap-3 py-3 sm:px-5 sm:py-1 first:sm:pl-0 last:sm:pr-0" key={label}>
            <span className="grid size-9 place-items-center border border-secondary/60 bg-accent text-primary">
              <Icon aria-hidden="true" className="size-4" />
            </span>
            <span className="min-w-0">
              <span className="block text-xs text-muted-foreground">{label}</span>
              <span className="mt-0.5 block truncate text-sm font-semibold text-foreground">{value}</span>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

function SectionIntro({ eyebrow, title, text, light = false }: { eyebrow: string; title: string; text: string; light?: boolean }) {
  return (
    <div className={`mb-9 max-w-2xl ${light ? "text-primary-foreground" : ""}`}>
      <p className={`section-kicker ${light ? "text-secondary" : ""}`}>{eyebrow}</p>
      <h2 className={`section-heading mt-3 ${light ? "text-primary-foreground" : ""}`}>{title}</h2>
      <p className={`mt-4 max-w-xl text-sm leading-relaxed sm:text-base ${light ? "text-primary-foreground/80" : "text-muted-foreground"}`}>{text}</p>
    </div>
  );
}

function ServicesSection() {
  return (
    <section className="bg-muted py-16 sm:py-20" id="services">
      <div className="site-container">
        <SectionIntro
          eyebrow="Our Construction"
          title="Our Construction"
          text="Building Excellence Through Quality, Trust & Innovation."
        />
        <div className="grid grid-cols-1 gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ description, icon: Icon, image, imageAlt, title }, index) => (
            <article className="service-card group min-w-0" key={title}>
              <div className="service-image">
                <img alt={imageAlt} decoding="async" loading="lazy" src={image} />
              </div>
              <div className="relative -mt-5 ml-auto grid size-10 place-items-center border border-secondary/60 bg-background text-primary">
                <Icon aria-hidden="true" className="size-5" />
              </div>
              <div className="mt-1 border-b border-border pb-5">
                <p className="text-xs font-semibold text-brand-gold">0{index + 1}</p>
                <h3 className="mt-2 text-lg font-semibold leading-snug text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
                <Button asChild className="mt-4 w-full" size="sm" variant="outline">
                  <a aria-label={`Explore more about ${title}`} href="#quote">
                    Explore More <ChevronRight aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                  </a>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function SpecificationTable({ category }: { category: SpecificationCategory }) {
  return (
    <div className="overflow-x-auto border border-border">
      <table className="w-full min-w-[22rem] border-collapse text-left text-xs sm:text-sm">
        <thead className="bg-muted text-foreground">
          <tr>
            <th className="w-1/3 border-b border-border px-3 py-2.5 font-semibold" scope="col">Category</th>
            <th className="border-b border-border px-3 py-2.5 font-semibold" scope="col">Specification details</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th className="border-b border-border px-3 py-3 font-medium text-muted-foreground" scope="row">{category}</th>
            <td className="border-b border-border px-3 py-3 leading-relaxed text-muted-foreground">
              Awaiting confirmation from Samrudhi Constructions.
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

function PackageCard({ packageInfo }: { packageInfo: (typeof PACKAGES)[number] }) {
  return (
    <article className="min-w-0 border border-border bg-card p-4 shadow-elegant sm:p-5">
      <div className="flex min-h-28 flex-col justify-between gap-3 border-b border-border pb-4">
        <div>
          <p className="section-kicker">Construction package</p>
          <h3 className="mt-1 font-display text-3xl font-semibold text-primary">{packageInfo.name}</h3>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Price per square foot</p>
          <p className="mt-1 text-sm font-semibold text-foreground">To be confirmed</p>
        </div>
      </div>
      <p className="min-h-16 py-4 text-sm leading-relaxed text-muted-foreground">{packageInfo.description}</p>
      <Button asChild className="w-full" size="sm" variant="outline">
        <a href="#quote">Enquire about {packageInfo.name} <ArrowRight aria-hidden="true" /></a>
      </Button>
      <div className="mt-4 border-t border-border pt-2">
        <p className="mb-2 text-xs font-semibold text-primary">Specifications</p>
        <Accordion collapsible type="single">
          {SPECIFICATION_CATEGORIES.map((category) => (
            <AccordionItem className="border-b-border/80" key={category} value={`${packageInfo.id}-${category}`}>
              <AccordionTrigger className="py-3 text-left text-xs font-medium text-foreground hover:no-underline sm:text-sm">
                {category}
              </AccordionTrigger>
              <AccordionContent>
                <SpecificationTable category={category} />
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </article>
  );
}

function PackagesSection() {
  const [selectedPackage, setSelectedPackage] = useState<(typeof PACKAGES)[number]["id"]>("basic");
  const activePackage = PACKAGES.find((item) => item.id === selectedPackage) ?? PACKAGES[0];

  return (
    <section className="bg-background py-16 sm:py-20" id="packages">
      <div className="site-container">
        <SectionIntro
          eyebrow="Turnkey construction packages"
          title="Compare the scope. Confirm every detail."
          text="Choose a starting package and open any category to review its specification table. Rates, brands, and material details remain unconfirmed until Samrudhi provides them."
        />
        <div className="hidden gap-4 lg:grid lg:grid-cols-4">
          {PACKAGES.map((packageInfo) => <PackageCard key={packageInfo.id} packageInfo={packageInfo} />)}
        </div>
        <div className="lg:hidden">
          <div aria-label="Choose a construction package" className="mb-4 grid grid-cols-4 gap-1 border border-border bg-muted p-1" role="group">
            {PACKAGES.map((packageInfo) => (
              <Button
                aria-pressed={selectedPackage === packageInfo.id}
                className="min-w-0 px-1 text-xs sm:text-sm"
                key={packageInfo.id}
                onClick={() => setSelectedPackage(packageInfo.id)}
                size="sm"
                variant={selectedPackage === packageInfo.id ? "default" : "ghost"}
              >
                {packageInfo.name}
              </Button>
            ))}
          </div>
          <PackageCard packageInfo={activePackage} />
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="bg-primary py-16 sm:py-20" id="testimonials">
      <div className="site-container grid gap-8 lg:grid-cols-[0.75fr_1fr] lg:items-center">
        <SectionIntro
          eyebrow="Customer stories"
          title="The best story is the one you can verify."
          text="We’ll share genuine Samrudhi customer experiences here once the company provides them."
          light
        />
        <div className="border-l-2 border-secondary py-4 pl-5 sm:py-7 sm:pl-8">
          <p className="display-font max-w-xl text-3xl font-medium leading-tight text-primary-foreground sm:text-4xl">
            No customer reviews have been added yet.
          </p>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-primary-foreground/75">
            Only approved, real customer feedback will appear in this space.
          </p>
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<(typeof PROJECT_CATEGORIES)[number] | "All">("All");
  const visibleProjects = projectPreview.filter((project) => activeCategory === "All" || project.category === activeCategory);

  return (
    <section className="bg-muted py-16 sm:py-20" id="projects">
      <div className="site-container">
        <SectionIntro
          eyebrow="Our completed projects"
          title="Real work. Shared with care."
          text="The gallery will feature verified Samrudhi projects only. Filter by the kind of work you want to explore."
        />
        <div aria-label="Filter projects by category" className="mb-6 flex flex-wrap gap-2" role="group">
          {["All", ...PROJECT_CATEGORIES].map((category) => (
            <Button
              aria-pressed={activeCategory === category}
              key={category}
              onClick={() => setActiveCategory(category as typeof activeCategory)}
              size="sm"
              variant={activeCategory === category ? "default" : "outline"}
            >
              {category}
            </Button>
          ))}
        </div>
        {visibleProjects.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project) => <article key={project.slug}>{project.title}</article>)}
          </div>
        ) : (
          <div className="grid min-h-52 place-items-center border border-dashed border-border bg-background px-5 py-10 text-center">
            <div className="max-w-md">
              <span className="project-empty-mark mx-auto grid size-12 place-items-center text-primary">
                <House aria-hidden="true" className="size-5" />
              </span>
              <h3 className="mt-4 font-display text-2xl font-semibold text-foreground">Verified projects coming soon</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                No completed Samrudhi projects have been supplied for this gallery yet. No reference or generated imagery is presented as company work.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function ProcessSection() {
  return (
    <section className="bg-background py-16 sm:py-20" id="process">
      <div className="site-container">
        <SectionIntro
          eyebrow="Our process"
          title="A clear path, one step at a time."
          text="A six-step outline to help you understand how a project conversation can move from request to handover."
        />
        <ol className="grid grid-cols-1 gap-0 sm:grid-cols-2 lg:grid-cols-6">
          {PROCESS_STEPS.map((step, index) => (
            <li className="relative grid min-h-32 grid-cols-[3rem_minmax(0,1fr)] items-start gap-3 border-l border-border pb-6 pl-4 sm:border-l-0 sm:border-t sm:pt-5 lg:grid-cols-1 lg:border-t" key={step}>
              <span className="grid size-10 place-items-center border border-secondary bg-accent font-display text-xl font-semibold text-primary lg:-mt-10">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0 pt-1 lg:pt-5">
                <p className="text-xs font-semibold text-brand-gold">STEP {index + 1}</p>
                <h3 className="mt-1 max-w-40 text-base font-semibold leading-snug text-foreground">{step}</h3>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-5 border-t border-border pt-6">
          <Button asChild>
            <a href="#quote">Start with a free consultation <ArrowRight aria-hidden="true" /></a>
          </Button>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="bg-accent py-16 sm:py-20" id="about">
      <div className="site-container grid gap-9 lg:grid-cols-[minmax(0,1.1fr)_minmax(20rem,0.9fr)] lg:items-center">
        <div className="relative min-h-72 overflow-hidden sm:min-h-96">
          <img alt="Contemporary home design in a landscaped setting" className="absolute inset-0 size-full object-cover" loading="lazy" src={villaImage} />
          <div className="absolute bottom-4 left-4 border-l-2 border-secondary bg-background/95 px-4 py-3 shadow-elegant sm:bottom-6 sm:left-6">
            <p className="text-xs font-semibold text-muted-foreground">SAMRUDHI CONSTRUCTIONS</p>
            <p className="mt-1 font-display text-xl font-semibold text-primary">Building Dreams • Creating Value</p>
          </div>
        </div>
        <div className="max-w-xl">
          <p className="section-kicker">About Samrudhi</p>
          <h2 className="section-heading mt-3">A construction partner for your next chapter.</h2>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Samrudhi Constructions brings residential and rental house construction, commercial work, turnkey services, excavation, ready mix concrete, road construction, and renovation into one place for projects across Karnataka.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Start with your project details and speak with {COMPANY.contactName} about the right next step. Package rates and material specifications will be added after company confirmation.
          </p>
          <Button asChild className="mt-6">
            <a href="#quote">Talk about your project <ArrowRight aria-hidden="true" /></a>
          </Button>
        </div>
      </div>
    </section>
  );
}

function WhyChooseSection() {
  const reasons = [
    { title: "One conversation, many services", text: "Discuss home, commercial, turnkey, excavation, concrete, road, and renovation needs in one place.", icon: Layers },
    { title: "Your details shape the discussion", text: "Location, plot size, building type, floors, and budget help frame your first project conversation.", icon: Ruler },
    { title: "A process you can follow", text: "See the six steps from raising a request through final handover before you begin.", icon: Check },
    { title: "Across Karnataka", text: "Share your project location so the team can respond with relevant next steps.", icon: MapPin },
  ];

  return (
    <section className="bg-background py-16 sm:py-20" id="why-samrudhi">
      <div className="site-container">
        <SectionIntro
          eyebrow="Why Samrudhi Constructions"
          title="Start with clear information and a real conversation."
          text="The right first step is understanding what you want to build and what the work will include."
        />
        <div className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(({ icon: Icon, text, title }, index) => (
            <article className="border-t border-border py-5" key={title}>
              <div className="flex items-center justify-between gap-3">
                <span className="grid size-10 shrink-0 place-items-center bg-primary text-primary-foreground">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <span className="font-display text-2xl font-semibold text-brand-gold">0{index + 1}</span>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ConsultationSection() {
  return (
    <section className="bg-primary py-14 sm:py-16" id="consultation">
      <div className="site-container grid gap-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
        <div className="min-w-0">
          <p className="section-kicker text-secondary">Free consultation</p>
          <h2 className="display-font mt-2 text-3xl font-semibold leading-tight text-primary-foreground sm:text-4xl">Let’s talk about what you want to build.</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-primary-foreground/80">Share your project details or connect directly with {COMPANY.contactName}.</p>
        </div>
        <Button asChild className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 sm:w-auto" size="lg">
          <a href="#quote">Book free consultation <ArrowRight aria-hidden="true" /></a>
        </Button>
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section className="bg-muted py-16 sm:py-20" id="faqs">
      <div className="site-container grid gap-8 lg:grid-cols-[minmax(14rem,0.75fr)_minmax(0,1.25fr)]">
        <SectionIntro
          eyebrow="Frequently asked questions"
          title="A few useful answers before you begin."
          text="For project-specific information, share your details and speak with the Samrudhi team."
        />
        <Accordion className="border-t border-border" collapsible type="single">
          {FAQS.map(({ answer, question }, index) => (
            <AccordionItem className="border-b-border" key={question} value={`faq-${index}`}>
              <AccordionTrigger className="gap-4 py-5 text-left text-sm font-semibold text-foreground hover:no-underline sm:text-base">
                <span className="min-w-0">{question}</span>
              </AccordionTrigger>
              <AccordionContent className="max-w-2xl text-sm leading-relaxed text-muted-foreground">{answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="bg-primary pb-24 pt-12 text-primary-foreground lg:pb-0" id="contact">
      <div className="site-container grid gap-9 pb-9 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.7fr_0.95fr]">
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
            Residential, commercial, turnkey, and infrastructure services across Karnataka.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-primary-foreground">Explore</h2>
          <ul className="mt-3 grid gap-2.5 text-sm text-primary-foreground/75">
            {navItems.map((item) => <li key={item.href}><a className="site-link" href={item.href}>{item.label}</a></li>)}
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

function ContactShortcuts() {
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
          <a href="#quote"><Ruler aria-hidden="true" /> Get a quote</a>
        </Button>
      </nav>
    </>
  );
}

export function SamrudhiHomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Highlights />
        <ServicesSection />
        <PackagesSection />
        <TestimonialsSection />
        <ProjectsSection />
        <ProcessSection />
        <AboutSection />
        <WhyChooseSection />
        <ConsultationSection />
        <FaqSection />
      </main>
      <SiteFooter />
      <ContactShortcuts />
    </>
  );
}