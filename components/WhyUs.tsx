import { BadgeCheck, LineChart, Target, Users } from "lucide-react";
import { whyUsSection } from "@/lib/content";

const icons = [Target, LineChart, BadgeCheck, Users] as const;

export default function WhyUs() {
  return (
    <section
      id="about"
      className="bg-background px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:gap-20 lg:items-start">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            {whyUsSection.label}
          </p>
          <h2 className="mt-4 font-display text-4xl uppercase tracking-wide text-text-primary sm:text-5xl md:text-6xl lg:text-7xl">
            {whyUsSection.heading}
          </h2>
          <p className="mt-6 max-w-md font-sans text-base leading-relaxed text-text-muted">
            {whyUsSection.subheading}
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {whyUsSection.cards.map((card, i) => {
            const Icon = icons[i];
            return (
              <article
                key={card.title}
                className="card-hover-glow flex flex-col bg-card p-6 sm:p-8"
              >
                <Icon className="h-8 w-8 text-accent" strokeWidth={1.25} aria-hidden />
                <h3 className="mt-5 font-display text-xl uppercase tracking-wide text-text-primary sm:text-2xl">
                  {card.title}
                </h3>
                <p className="mt-3 font-sans text-sm leading-relaxed text-text-muted">
                  {card.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
