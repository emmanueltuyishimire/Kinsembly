import { SOLUTION_PARTS } from "../data/landingContent";

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="border-b border-[var(--color-border-subtle)] bg-[var(--color-surface-sage)]/55"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.14em] text-[var(--color-accent)]">
            OUR APPROACH
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.85rem,3vw,2.6rem)] font-medium leading-[1.15] tracking-tight text-[var(--color-navy)]">
            Start with what you&apos;re carrying. Then decide what needs to
            change.
          </h2>
          <p className="mx-auto mt-4 max-w-[54ch] text-base leading-[1.68] text-[var(--color-ink-secondary)]">
            Four practical stages — useful even if relatives decline to join the
            conversation.
          </p>
        </div>

        {/* Horizontal 4-step process on desktop, vertical on mobile */}
        <ol className="relative mt-14 grid gap-8 md:grid-cols-4 md:gap-6">
          {/* Subtle connecting hairline rule on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-8 right-8 top-6 hidden h-px bg-[var(--color-border)] md:block"
          />
          {SOLUTION_PARTS.map((part) => (
            <li
              key={part.step}
              className="relative flex flex-row items-start gap-4 md:flex-col md:items-center md:text-center"
            >
              <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] font-display text-base font-medium text-[var(--color-navy)] shadow-sm tabular-nums">
                {part.step}
              </span>
              <div className="md:mt-2">
                <p className="text-xs font-semibold tracking-[0.12em] text-[var(--color-accent)]">
                  {part.step} — {part.keyword.toUpperCase()}
                </p>
                <h3 className="mt-2 font-display text-lg font-medium leading-snug text-[var(--color-navy)]">
                  {part.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.6] text-[var(--color-ink-secondary)]">
                  {part.description}
                </p>
              </div>
            </li>
          ))}
        </ol>

        {/* Calm differentiation note */}
        <div className="mx-auto mt-14 max-w-4xl rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8">
          <div className="grid gap-4 md:grid-cols-12 md:items-center">
            <h3 className="font-display text-lg font-medium text-[var(--color-navy)] md:col-span-4">
              Why generic planners often fall short
            </h3>
            <p className="text-sm leading-[1.68] text-[var(--color-ink-secondary)] md:col-span-8">
              Free checklists and shared apps help once every family member
              agrees to use them. Where caregivers often get stuck is earlier:
              unequal workloads, vague promises, and guilt around saying no. Our
              approach starts with the person carrying most of the load —
              helping you make the work visible, ask clearly, and plan what
              happens when others do not follow through.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
