import { howItWorksSection } from "@/lib/content";

const NUMBER_BAND_H = "h-[5.5rem]";

type Step = (typeof howItWorksSection.steps)[number];

function MobileStep({
  step,
  index,
  total,
}: {
  step: Step;
  index: number;
  total: number;
}) {
  return (
    <li className="relative list-none">
      {index < total - 1 && (
        <div
          className="absolute left-[2.25rem] top-[6.25rem] h-[calc(100%+2.5rem)] w-0 border-l border-dashed border-accent/50"
          aria-hidden
        />
      )}
      <div className="relative w-full">
        <div className={`relative ${NUMBER_BAND_H} shrink-0`}>
          <span
            className="pointer-events-none absolute left-0 top-0 select-none font-display text-[4.5rem] leading-[0.82] text-accent/35 sm:text-[5rem]"
            aria-hidden
          >
            {step.number}
          </span>
        </div>
        <h3 className="font-display text-2xl uppercase tracking-wide text-text-primary sm:text-3xl">
          {step.title}
        </h3>
        <p className="mt-3 max-w-xs font-sans text-sm leading-relaxed text-text-muted sm:text-base">
          {step.description}
        </p>
      </div>
    </li>
  );
}

function DesktopNumeral({ step }: { step: Step }) {
  return (
    <div className={`relative min-w-0 ${NUMBER_BAND_H}`} aria-hidden>
      <span className="pointer-events-none absolute left-0 top-0 select-none font-display text-[5.25rem] leading-[0.82] text-accent/35">
        {step.number}
      </span>
    </div>
  );
}

function DesktopCopy({ step }: { step: Step }) {
  return (
    <div className="min-w-0 lg:max-w-sm">
      <h3 className="font-display text-2xl uppercase tracking-wide text-text-primary sm:text-3xl">
        {step.title}
      </h3>
      <p className="mt-3 max-w-xs font-sans text-sm leading-relaxed text-text-muted sm:text-base">
        {step.description}
      </p>
    </div>
  );
}

export default function HowItWorks() {
  const { steps } = howItWorksSection;

  return (
    <section
      id="process"
      className="bg-background px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
          {howItWorksSection.label}
        </p>
        <h2 className="mt-4 font-display text-4xl uppercase tracking-wide text-text-primary sm:text-5xl md:text-6xl">
          {howItWorksSection.heading}
        </h2>

        <div className="mt-16 lg:mt-20">
          <ol className="flex list-none flex-col gap-16 pl-0 lg:hidden">
            {steps.map((step, index) => (
              <MobileStep
                key={step.number}
                step={step}
                index={index}
                total={steps.length}
              />
            ))}
          </ol>

          {/* Desktop: numerals row → dashed rule (never through glyphs) → copy row */}
          <div className="hidden lg:grid lg:grid-cols-3 lg:gap-x-10">
            <DesktopNumeral step={steps[0]} />
            <DesktopNumeral step={steps[1]} />
            <DesktopNumeral step={steps[2]} />

            <div className="col-span-3 py-4" aria-hidden>
              <div className="h-px w-full border-0 border-t border-dashed border-accent/55" />
            </div>

            <DesktopCopy step={steps[0]} />
            <DesktopCopy step={steps[1]} />
            <DesktopCopy step={steps[2]} />
          </div>
        </div>
      </div>
    </section>
  );
}
