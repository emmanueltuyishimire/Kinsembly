import { ArrowRight } from "lucide-react";
import { HOW_KINSEMBLY_HELPS_ITEMS } from "../data/landingContent";
import { Link } from "../router/Router";

export function HowKinsemblyHelpsSection() {
  return (
    <section
      id="how-kinsembly-helps"
      className="border-b border-[var(--color-border-subtle)] bg-[var(--color-canvas)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[var(--color-accent)] uppercase">
              HOW KINSEMBLY HELPS
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.85rem,3vw,2.6rem)] font-medium leading-[1.15] tracking-tight text-[var(--color-navy)]">
              Practical clarity for every part of family care coordination.
            </h2>
            <p className="mt-4 max-w-[56ch] text-base leading-[1.68] text-[var(--color-ink-secondary)]">
              Kinsembly gives primary caregivers concrete ways to turn unspoken
              pressure into clear numbers, specific requests, and realistic
              plans—without needing every sibling to agree up front.
            </p>
          </div>
          <Link
            to="/tools"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 self-start rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--color-navy)] transition-colors hover:border-[var(--color-accent)] hover:bg-[var(--color-surface-sage)] whitespace-nowrap shrink-0 lg:self-auto"
          >
            <span>Open Free Tools</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {HOW_KINSEMBLY_HELPS_ITEMS.map((item) => (
            <div
              key={item.number}
              className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-accent-soft)] text-xs font-semibold text-[var(--color-accent)] tabular-nums">
                {item.number}
              </span>
              <h3 className="mt-4 font-display text-lg font-medium leading-snug text-[var(--color-navy)]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-[1.65] text-[var(--color-ink-secondary)]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
