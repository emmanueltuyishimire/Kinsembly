import { useEffect, useMemo, useState } from "react";
import { ArrowRight, BookOpen, Search } from "lucide-react";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { SeoHead } from "../components/SeoHead";
import {
  BLOG_ARTICLES,
  BLOG_CATEGORIES,
  type BlogCategory,
} from "../data/blogArticles";
import { Link } from "../router/Router";
import { trackEvent } from "../utils/analytics";

export function BlogIndexPage() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | BlogCategory>("All");
  const [query, setQuery] = useState("");

  useEffect(() => {
    trackEvent("page_view", { destination: "/blog" });
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_ARTICLES.filter((article) => {
      const catOk =
        selectedCategory === "All" || article.category === selectedCategory;
      const qOk =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [selectedCategory, query]);

  return (
    <>
      <SeoHead
        title="Family Caregiving Blog & Guides | Kinsembly"
        description="Practical articles for adult children caring for aging parents: sharing sibling responsibilities, making invisible work visible, setting boundaries, and handling broken promises."
        path="/blog"
      />

      <section className="border-b border-[var(--color-border-subtle)] bg-[var(--color-surface)]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Blog" }]} />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[var(--color-accent)] uppercase">
              KINSEMBLY EDITORIAL · CAREGIVING GUIDES
            </p>
            <h1 className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.12] tracking-tight text-[var(--color-navy)]">
              Practical reading for the sibling carrying most of the care.
            </h1>
            <p className="mt-4 max-w-[60ch] text-base leading-[1.68] text-[var(--color-ink-secondary)]">
              Honest, grounded articles on unequal sibling caregiving, invisible
              coordination work, asking for concrete support, and building a
              sustainable plan when help is inconsistent.
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter articles by category">
              <button
                type="button"
                onClick={() => setSelectedCategory("All")}
                className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  selectedCategory === "All"
                    ? "bg-[var(--color-navy)] text-white"
                    : "border border-[var(--color-border)] bg-[var(--color-canvas)] text-[var(--color-ink-secondary)] hover:border-[var(--color-accent)]"
                }`}
              >
                All Articles ({BLOG_ARTICLES.length})
              </button>
              {BLOG_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    selectedCategory === category
                      ? "bg-[var(--color-navy)] text-white"
                      : "border border-[var(--color-border)] bg-[var(--color-canvas)] text-[var(--color-ink-secondary)] hover:border-[var(--color-accent)]"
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
              <label htmlFor="blog-search" className="sr-only">
                Search blog articles
              </label>
              <input
                id="blog-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles..."
                className="min-h-[40px] w-full rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] pl-9 pr-3 text-sm text-[var(--color-navy)]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-canvas)]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {filtered.map((article) => (
              <article
                key={article.slug}
                className="flex flex-col justify-between rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial transition-colors hover:border-[var(--color-accent)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[var(--color-ink-muted)]">
                    <span className="rounded bg-[var(--color-accent-soft)] px-2.5 py-1 text-[11px] font-semibold text-[var(--color-accent)]">
                      {article.category}
                    </span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      {article.readingTimeMinutes} min read
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-medium leading-snug text-[var(--color-navy)]">
                    <Link
                      to={`/blog/${article.slug}`}
                      className="hover:text-[var(--color-accent)] hover:underline underline-offset-4"
                    >
                      {article.title}
                    </Link>
                  </h2>
                  <p className="mt-3 text-sm leading-[1.68] text-[var(--color-ink-secondary)]">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[var(--color-border-subtle)] pt-4">
                  <span className="text-xs text-[var(--color-ink-muted)]">
                    {article.publishedLabel}
                  </span>
                  <Link
                    to={`/blog/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-accent)] hover:text-[var(--color-accent-hover)]"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
