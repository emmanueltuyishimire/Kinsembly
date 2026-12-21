import { ArrowDown, Check } from "lucide-react";
import { DELIVERABLE_FORMATS, INCLUDED_GROUPS } from "../data/landingContent";

export function IncludedSection() {
  return (
    <section
      id="included"
      className="border-b border-[var(--color-border-subtle)] bg-[var(--color-surface)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.12em] text-[var(--color-accent)]">
              INSIDE TIER 1 · CAREGIVER RELIEF STARTER KIT
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.45rem)] font-medium leading-[1.15] tracking-tight text-[var(--color-navy)]">
              16 practical tools across two simple formats.
            </h2>
          </div>
          <a
            href="#preview"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 self-start rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-5 py-2.5 text-sm font-semibold text-[var(--color-navy)] transition-colors hover:border-[var(--color-accent)] hover:bg-[var(--color-surface-sage)] whitespace-nowrap shrink-0 lg:self-auto"
          >
            <span>Preview the Workbook</span>
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Exact two deliverable formats */}
        <div className="mt-9 grid gap-5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-cream)]/55 p-6 md:grid-cols-2 md:gap-10">
          {DELIVERABLE_FORMATS.map((item) => (
            <div key={item.format}>
              <p className="text-xs font-semibold tracking-wide text-[var(--color-accent)] tabular-nums">
                {item.format}
              </p>
              <h3 className="mt-1.5 font-display text-lg font-medium text-[var(--color-navy)] sm:text-xl">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-[1.6] text-[var(--color-ink-secondary)]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* All 16 exact components cleanly organized */}
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {INCLUDED_GROUPS.map((group) => (
            <div key={group.phase}>
              <p className="text-xs font-semibold tracking-wide text-[var(--color-ink-muted)]">
                {group.phase}
              </p>
              <h3 className="mt-1 font-display text-xl font-medium text-[var(--color-navy)]">
                {group.title}
              </h3>
              <ul className="mt-4 divide-y divide-[var(--color-border-subtle)] border-t border-[var(--color-border-subtle)]">
                {group.items.map((component) => (
                  <li key={component.name} className="flex gap-3 py-3.5">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[var(--color-accent)]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[var(--color-navy)] sm:text-base">
                        {component.name}
                      </p>
                      <p className="mt-0.5 text-sm leading-[1.55] text-[var(--color-ink-secondary)]">
                        {component.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
