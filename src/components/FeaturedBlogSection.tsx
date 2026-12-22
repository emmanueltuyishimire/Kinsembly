import { ArrowRight, BookOpen } from "lucide-react";
import { BLOG_ARTICLES } from "../data/blogArticles";
import { Link } from "../router/Router";

export function FeaturedBlogSection() {
  const featuredArticles = BLOG_ARTICLES.slice(0, 3);

  return (
    <section
      id="featured-blog"
      className="border-b border-[var(--color-border-subtle)] bg-[var(--color-surface)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[var(--color-accent)] uppercase">
              HELPFUL BLOG ARTICLES
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.85rem,3vw,2.6rem)] font-medium leading-[1.15] tracking-tight text-[var(--color-navy)]">
              Thoughtful guides for real family caregiving situations.
            </h2>
            <p className="mt-4 max-w-[56ch] text-base leading-[1.68] text-[var(--color-ink-secondary)]">
              Practical articles on unequal sibling responsibility, hidden
              caregiving admin, setting calm limits, and coordinating help from
              a distance.
            </p>
          </div>
          <Link
            to="/blog"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 self-start rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-5 py-2.5 text-sm font-semibold text-[var(--color-navy)] transition-colors hover:border-[var(--color-accent)] hover:bg-[var(--color-surface-sage)] whitespace-nowrap shrink-0 lg:self-auto"
          >
            <span>Read All Articles</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {featuredArticles.map((article) => (
            <article
              key={article.slug}
              className="flex flex-col justify-between rounded-xl border border-[var(--color-border)] bg-[var(--color-canvas)] p-6 shadow-editorial"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[var(--color-ink-muted)]">
                  <span className="font-semibold text-[var(--color-accent)]">
                    {article.category}
                  </span>
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    {article.readingTimeMinutes} min read
                  </span>
                </div>
                <h3 className="mt-3.5 font-display text-xl font-medium leading-snug text-[var(--color-navy)]">
                  <Link
                    to={`/blog/${article.slug}`}
                    className="hover:text-[var(--color-accent)] hover:underline underline-offset-4"
                  >
                    {article.title}
                  </Link>
                </h3>
                <p className="mt-2.5 text-sm leading-[1.65] text-[var(--color-ink-secondary)]">
                  {article.excerpt}
                </p>
              </div>
              <div className="mt-6 border-t border-[var(--color-border-subtle)] pt-4">
                <Link
                  to={`/blog/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-navy)] transition-colors hover:text-[var(--color-accent)]"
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
  );
}
