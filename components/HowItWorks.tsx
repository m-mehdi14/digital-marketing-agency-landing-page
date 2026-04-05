import { howItWorksSection } from "@/lib/content";

/** Oversized numeral block; line sits at vertical center (half this value). */
const NUMBER_BAND_H = "h-[5.5rem]";
const LINE_OFFSET = "top-[2.75rem]";

type Step = (typeof howItWorksSection.steps)[number];

function StepBody({ step }: { step: Step }) {
  return (
    <div className="relative w-full lg:max-w-sm">
      <div className={`relative ${NUMBER_BAND_H} shrink-0`}>
        <span
          className="pointer-events-none absolute left-0 top-0 z-[2] select-none font-display text-[4.5rem] leading-[0.82] text-accent/35 sm:text-[5rem] lg:text-[5.25rem]"
          aria-hidden
        >
          {step.number}
        </span>
      </div>
      <h3 className="relative z-[2] font-display text-2xl uppercase tracking-wide text-text-primary sm:text-3xl">
        {step.title}
      </h3>
      <p className="relative z-[2] mt-3 max-w-xs font-sans text-sm leading-relaxed text-text-muted sm:text-base">
        {step.description}
      </p>
    </div>
  );
}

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
          className="absolute left-[2.25rem] top-[6.25rem] h-[calc(100%+2.5rem)] w-0 border-l border-dashed border-accent/45"
          aria-hidden
        />
      )}
      <StepBody step={step} />
    </li>
  );
}

function DesktopStep({ step }: { step: Step }) {
  return (
    <div role="listitem" className="relative min-w-0">
      <StepBody step={step} />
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

          {/* One continuous dashed line at the numeral band midline — no split segments, no phase jump */}
          <div
            className="relative hidden lg:grid lg:grid-cols-3 lg:gap-x-10 lg:gap-y-0"
            role="list"
            aria-label="Process steps"
          >
            <div
              className={`pointer-events-none absolute left-[6%] right-[6%] z-[1] ${LINE_OFFSET} h-0 border-0 border-t border-dashed border-accent/45`}
              aria-hidden
            />
            <DesktopStep step={steps[0]} />
            <DesktopStep step={steps[1]} />
            <DesktopStep step={steps[2]} />
          </div>
        </div>
      </div>
    </section>
  );
}
