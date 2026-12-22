import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Clock, Search, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { SeoHead } from "../components/SeoHead";
import {
  TOOL_CATEGORIES,
  TOOLS_REGISTRY,
  type ToolCategory,
} from "../data/toolsRegistry";
import { Link } from "../router/Router";
import { trackEvent } from "../utils/analytics";

export function ToolsDirectoryPage() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ToolCategory>("All");
  const [query, setQuery] = useState("");

  useEffect(() => {
    trackEvent("page_view", { destination: "/tools" });
  }, []);

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOOLS_REGISTRY.filter((tool) => {
      const categoryMatch =
        selectedCategory === "All" || tool.category === selectedCategory;
      const queryMatch =
        !q ||
        tool.title.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.category.toLowerCase().includes(q);
      return categoryMatch && queryMatch;
    });
  }, [selectedCategory, query]);

  return (
    <>
      <SeoHead
        title="Free Family Caregiving Tools | 15 Interactive Calculators & Planners | Kinsembly"
        description="15 free browser-based caregiving tools: workload calculator, sibling comparison, ask-for-help message generator, boundary builder, respite planner, and more."
        path="/tools"
      />

      <section className="border-b border-[var(--color-border-subtle)] bg-[var(--color-surface)]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Free Tools" }]} />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[var(--color-accent)] uppercase">
              FREE INTERACTIVE TOOL LIBRARY · 15 TOOLS
            </p>
            <h1 className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.12] tracking-tight text-[var(--color-navy)]">
              Practical caregiving tools that work right in your browser.
            </h1>
            <p className="mt-4 max-w-[62ch] text-base leading-[1.68] text-[var(--color-ink-secondary)]">
              Map your hidden caregiving workload, compare family contributions,
              draft calm sibling requests, plan respite coverage, and organize
              schedules—without creating an account or sharing personal data.
            </p>
          </div>

          <div className="mt-6 flex items-start gap-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-cream)]/60 p-4 text-xs leading-relaxed text-[var(--color-ink-secondary)]">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
            <p>
              All calculations run locally in your browser. These tools are for
              family organization and educational planning only—not medical, legal,
              or financial advice.
            </p>
          </div>

          {/* Search and Category Filters */}
          <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter tools by category">
              <button
                type="button"
                onClick={() => setSelectedCategory("All")}
                className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  selectedCategory === "All"
                    ? "bg-[var(--color-navy)] text-white"
                    : "border border-[var(--color-border)] bg-[var(--color-canvas)] text-[var(--color-ink-secondary)] hover:border-[var(--color-accent)] hover:text-[var(--color-navy)]"
                }`}
              >
                All Tools ({TOOLS_REGISTRY.length})
              </button>
              {TOOL_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    selectedCategory === category
                      ? "bg-[var(--color-navy)] text-white"
                      : "border border-[var(--color-border)] bg-[var(--color-canvas)] text-[var(--color-ink-secondary)] hover:border-[var(--color-accent)] hover:text-[var(--color-navy)]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-ink-muted)]"
                aria-hidden="true"
              />
              <label htmlFor="tool-search" className="sr-only">
                Search caregiving tools
              </label>
              <input
                id="tool-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search tools..."
                className="min-h-[40px] w-full rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] pl-9 pr-3 text-sm text-[var(--color-navy)] placeholder:text-[var(--color-ink-muted)] focus:border-[var(--color-accent)] focus:bg-white"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-canvas)]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          {filteredTools.length === 0 ? (
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8 text-center">
              <p className="font-display text-xl text-[var(--color-navy)]">
                No matching tools found
              </p>
              <p className="mt-2 text-sm text-[var(--color-ink-secondary)]">
                Try clearing your search or switching back to all categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setSelectedCategory("All");
                }}
                className="mt-4 inline-flex min-h-[40px] items-center rounded-md bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-white cursor-pointer"
              >
                Show All 15 Tools
              </button>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredTools.map((tool) => (
                <article
                  key={tool.slug}
                  className="flex flex-col justify-between rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial transition-colors hover:border-[var(--color-accent)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded bg-[var(--color-accent-soft)] px-2.5 py-1 text-[11px] font-semibold text-[var(--color-accent)]">
                        {tool.number} · {tool.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-[var(--color-ink-muted)]">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {tool.timeEstimate}
                      </span>
                    </div>
                    <h2 className="mt-4 font-display text-xl font-medium leading-snug text-[var(--color-navy)]">
                      <Link
                        to={tool.route}
                        className="hover:text-[var(--color-accent)] hover:underline underline-offset-4"
                      >
                        {tool.title}
                      </Link>
                    </h2>
                    <p className="mt-2.5 text-sm leading-[1.65] text-[var(--color-ink-secondary)]">
                      {tool.description}
                    </p>
                  </div>
                  <div className="mt-6 border-t border-[var(--color-border-subtle)] pt-4">
                    <Link
                      to={tool.route}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-accent)] hover:text-[var(--color-accent-hover)]"
                    >
                      <span>Open Interactive Tool</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
