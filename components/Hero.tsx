import Link from "next/link";
import { hero } from "@/lib/content";

export default function Hero() {
  const placeholders = Array.from({ length: hero.logoPlaceholderCount });

  return (
    <section
      id="top"
      className="grain-overlay relative flex min-h-screen flex-col justify-between overflow-hidden bg-background px-4 pb-10 pt-28 sm:px-6 sm:pt-32 lg:px-8"
    >
      <div className="hero-blob bottom-0 right-0 translate-x-1/4 translate-y-1/4" aria-hidden />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center">
        <h1 className="font-display text-display-xl uppercase tracking-[0.02em] text-text-primary">
          <span className="block">{hero.headlineLine1}</span>
          <span className="hero-outline block">{hero.headlineLine2}</span>
        </h1>
        <p className="mt-8 max-w-readable font-sans text-base leading-relaxed text-text-muted sm:text-lg">
          {hero.subheadline}
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <Link
            href="#contact"
            className="inline-flex items-center justify-center bg-accent px-8 py-3 font-sans text-sm font-semibold uppercase tracking-wide text-accent-fg transition-opacity hover:opacity-90"
          >
            {hero.primaryCta} →
          </Link>
          <Link
            href="#services"
            className="inline-flex items-center justify-center border border-text-primary bg-transparent px-8 py-3 font-sans text-sm font-semibold uppercase tracking-wide text-text-primary transition-colors hover:border-accent hover:text-accent"
          >
            {hero.secondaryCta}
          </Link>
        </div>
      </div>

      <div className="relative z-10 mx-auto mt-16 flex w-full max-w-7xl flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-text-muted">
            {hero.socialProof}
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            {placeholders.map((_, i) => (
              <div
                key={i}
                className="h-8 w-16 bg-text-muted/20 sm:h-9 sm:w-20"
                aria-hidden
              />
            ))}
          </div>
        </div>
        <div className="self-start lg:self-end">
          <span className="inline-block border border-border-subtle bg-card px-4 py-2 font-mono text-xs uppercase tracking-wider text-accent">
            {hero.roiBadge}
          </span>
        </div>
      </div>
    </section>
  );
}
