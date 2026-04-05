import {
  Mail,
  MousePointerClick,
  PenLine,
  Search,
  Share2,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { servicesSection } from "@/lib/content";

const iconMap: Record<(typeof servicesSection.items)[number]["icon"], LucideIcon> =
  {
    search: Search,
    share: Share2,
    mousePointer: MousePointerClick,
    pen: PenLine,
    mail: Mail,
  };

function ServiceCard({ item }: { item: (typeof servicesSection.items)[number] }) {
  const Icon = iconMap[item.icon];
  return (
    <article className="card-hover-glow flex min-h-0 min-w-0 flex-col self-stretch bg-card p-6 sm:p-8">
      <Icon className="h-8 w-8 shrink-0 text-accent" strokeWidth={1.25} aria-hidden />
      <h3 className="mt-6 shrink-0 font-display text-2xl uppercase tracking-wide text-text-primary sm:text-3xl">
        {item.title}
      </h3>
      <p className="mt-3 min-h-0 flex-1 font-sans text-sm leading-relaxed text-text-muted sm:text-base">
        {item.description}
      </p>
      <Link
        href="#contact"
        className="mt-6 inline-flex shrink-0 items-center gap-1 font-sans text-sm font-medium text-accent transition-opacity hover:opacity-80"
      >
        {servicesSection.learnMore} →
      </Link>
    </article>
  );
}

export default function Services() {
  const { items } = servicesSection;

  return (
    <section
      id="services"
      className="bg-background px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
          {servicesSection.label}
        </p>
        <h2 className="mt-4 font-display text-4xl uppercase tracking-wide text-text-primary sm:text-5xl md:text-6xl">
          {servicesSection.heading}
        </h2>
        {/* Plain CSS grid only: 5 items flow as 3+2 on lg, 2+2+1 on md, no col-span hacks (those isolated the last card). */}
        <div className="mt-14 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <ServiceCard key={item.title} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
