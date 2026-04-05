import { testimonialsSection } from "@/lib/content";

export default function Testimonials() {
  const { items, star } = testimonialsSection;

  return (
    <section
      id="work"
      className="bg-background px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
          {testimonialsSection.label}
        </p>
        <h2 className="mt-4 font-display text-4xl uppercase tracking-wide text-text-primary sm:text-5xl md:text-6xl">
          {testimonialsSection.heading}
        </h2>
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((t) => (
            <blockquote
              key={t.name}
              className="card-hover-glow flex flex-col bg-card p-6 sm:p-8"
            >
              <p className="font-sans text-lg text-accent" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 })
                  .map(() => star)
                  .join("")}
              </p>
              <p className="mt-4 font-sans text-base italic leading-relaxed text-text-primary">
                &ldquo;{t.quote}&rdquo;
              </p>
              <footer className="mt-6 border-t border-border-subtle pt-6">
                <p className="font-sans text-sm font-semibold text-text-primary">
                  {t.name}
                </p>
                <p className="mt-1 font-sans text-sm text-text-muted">
                  {t.title} @ {t.company}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
