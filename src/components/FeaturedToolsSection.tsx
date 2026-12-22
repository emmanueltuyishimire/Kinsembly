import { ArrowRight, Clock } from "lucide-react";
import { TOOLS_REGISTRY } from "../data/toolsRegistry";
import { Link } from "../router/Router";

export function FeaturedToolsSection() {
  const featuredTools = TOOLS_REGISTRY.filter((tool) => tool.featuredOnHome);

  return (
    <section
      id="featured-tools"
      className="border-b border-[var(--color-border-subtle)] bg-[var(--color-surface)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[var(--color-accent)] uppercase">
              FREE INTERACTIVE TOOL LIBRARY
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.85rem,3vw,2.6rem)] font-medium leading-[1.15] tracking-tight text-[var(--color-navy)]">
              Start right now with free browser-based caregiving tools.
            </h2>
            <p className="mt-4 max-w-[56ch] text-base leading-[1.68] text-[var(--color-ink-secondary)]">
              No account or signup required. Everything runs right in your
              browser so you can map your workload, compare family contributions,
              or draft clear sibling requests in minutes.
            </p>
          </div>
          <Link
            to="/tools"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 self-start rounded-md bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-accent-hover)] whitespace-nowrap shrink-0 lg:self-auto"
          >
            <span>Browse All 15 Free Tools</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredTools.map((tool) => (
            <article
              key={tool.slug}
              className="flex flex-col justify-between rounded-xl border border-[var(--color-border)] bg-[var(--color-canvas)] p-6 shadow-editorial transition-colors hover:border-[var(--color-accent)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded bg-[var(--color-accent-soft)] px-2.5 py-1 text-[11px] font-semibold text-[var(--color-accent)]">
                    {tool.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-[var(--color-ink-muted)]">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {tool.timeEstimate}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-medium leading-snug text-[var(--color-navy)]">
                  {tool.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.62] text-[var(--color-ink-secondary)]">
                  {tool.description}
                </p>
              </div>
              <div className="mt-6 border-t border-[var(--color-border-subtle)] pt-4">
                <Link
                  to={tool.route}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-accent)] transition-colors hover:text-[var(--color-accent-hover)]"
                >
                  <span>Open Tool</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
