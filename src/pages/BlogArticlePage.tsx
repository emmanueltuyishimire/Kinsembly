import { useEffect } from "react";
import { ArrowLeft, ArrowRight, BookOpen, ExternalLink } from "lucide-react";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { SeoHead } from "../components/SeoHead";
import { getArticleBySlug, type BlogArticle } from "../data/blogArticles";
import { BRAND_CONFIG, PREVIEW_IMAGES } from "../config/siteConfig";
import { PRICING_TIERS } from "../data/landingContent";
import { TOOLS_REGISTRY, type ToolDefinition } from "../data/toolsRegistry";
import { Link } from "../router/Router";
import { trackEvent } from "../utils/analytics";

export function BlogArticlePage({ slug }: { slug: string }) {
  const article = getArticleBySlug(slug);

  useEffect(() => {
    if (article) {
      trackEvent("blog_read", { label: article.slug, destination: `/blog/${article.slug}` });
    }
  }, [article]);

  if (!article) {
    return (
      <>
        <SeoHead
          title="Article Not Found | Kinsembly"
          description="The requested caregiving article could not be found."
          path={`/blog/${slug}`}
          noIndex
        />
        <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-medium text-[var(--color-navy)]">
          Article not found
        </h1>
        <p className="mt-3 text-base text-[var(--color-ink-secondary)]">
          We could not find that caregiving guide.
        </p>
        <Link
          to="/blog"
          className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to All Articles</span>
        </Link>
      </section>
      </>
    );
  }

  const relatedTools = article.relatedToolSlugs
    .map((s) => TOOLS_REGISTRY.find((t) => t.slug === s))
    .filter((t): t is ToolDefinition => Boolean(t));

  const relatedArticles = article.relatedArticleSlugs
    .map((s) => getArticleBySlug(s))
    .filter((a): a is BlogArticle => Boolean(a));

  const recommendedTier = PRICING_TIERS.find(
    (t) => t.id === article.recommendedTierId
  );

  const domain =
    BRAND_CONFIG.domain && BRAND_CONFIG.domain !== "ADD_YOUR_DOMAIN_HERE"
      ? `https://${BRAND_CONFIG.domain.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`
      : typeof window !== "undefined"
        ? window.location.origin
        : "https://ADD_YOUR_DOMAIN_HERE";

  return (
    <>
      <SeoHead
        title={article.seoTitle}
        description={article.seoDescription}
        path={`/blog/${article.slug}`}
        type="article"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.excerpt,
          image: `${domain}${PREVIEW_IMAGES.heroLifestyle}`,
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": `${domain}/blog/${article.slug}`,
          },
          author: { "@type": "Organization", name: article.author },
          publisher: { "@type": "Organization", name: "Kinsembly" },
        }}
      />

      <article className="bg-[var(--color-canvas)]">
        <header className="border-b border-[var(--color-border-subtle)] bg-[var(--color-surface)]">
          <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
            <Breadcrumbs
              items={[
                { label: "Home", to: "/" },
                { label: "Blog", to: "/blog" },
                { label: article.title },
              ]}
            />
            <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--color-ink-muted)]">
              <span className="rounded bg-[var(--color-accent-soft)] px-2.5 py-1 text-[11px] font-semibold text-[var(--color-accent)]">
                {article.category}
              </span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                {article.readingTimeMinutes} min read
              </span>
              <span>By {article.author}</span>
            </div>
            <h1 className="mt-4 font-display text-[clamp(2rem,3.6vw,2.9rem)] font-medium leading-[1.13] tracking-tight text-[var(--color-navy)]">
              {article.title}
            </h1>
            <p className="mt-4 text-lg leading-[1.68] text-[var(--color-ink-secondary)]">
              {article.excerpt}
            </p>
          </div>
        </header>

        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="space-y-10">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-2xl font-medium text-[var(--color-navy)]">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-4 text-base leading-[1.75] text-[var(--color-ink-secondary)]">
                  {section.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                {section.bullets ? (
                  <ul className="mt-4 list-disc space-y-2.5 pl-6 text-base leading-[1.7] text-[var(--color-ink-secondary)]">
                    {section.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                ) : null}
                {section.calloutTitle && section.calloutText ? (
                  <aside className="mt-5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-cream)]/60 p-5">
                    <p className="text-xs font-semibold tracking-wider text-[var(--color-accent)] uppercase">
                      {section.calloutTitle}
                    </p>
                    <p className="mt-1.5 text-sm leading-[1.68] text-[var(--color-navy)]">
                      {section.calloutText}
                    </p>
                  </aside>
                ) : null}
              </section>
            ))}

            {/* Educational Scope & Credible Sources */}
            <section className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
              <h2 className="font-display text-lg font-medium text-[var(--color-navy)]">
                Credible sources &amp; further reading
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm">
                {article.sources.map((src) => (
                  <li key={src.url} className="text-[var(--color-ink-secondary)]">
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[var(--color-accent)] hover:underline underline-offset-2"
                    >
                      <span>
                        {src.organization} — {src.title}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                    <p className="text-xs text-[var(--color-ink-muted)]">{src.note}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-t border-[var(--color-border-subtle)] pt-3 text-xs text-[var(--color-ink-muted)]">
                Educational resource only — does not provide medical, legal,
                financial, or tax advice.
              </p>
            </section>
          </div>
        </div>
      </article>

      {/* Connected Interactive Tools & Product */}
      <section className="border-t border-[var(--color-border-subtle)] bg-[var(--color-surface-sage)]/45">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
                Try these free interactive tools next
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {relatedTools.map((tool) => (
                  <Link
                    key={tool.slug}
                    to={tool.route}
                    className="flex flex-col justify-between rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 transition-colors hover:border-[var(--color-accent)]"
                  >
                    <div>
                      <p className="text-[11px] font-semibold text-[var(--color-accent)]">
                        {tool.category}
                      </p>
                      <p className="mt-1 font-display text-base font-medium text-[var(--color-navy)]">
                        {tool.shortTitle}
                      </p>
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-accent)]">
                      Open Tool <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {recommendedTier ? (
              <div className="lg:col-span-5">
                <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial">
                  <p className="text-xs font-semibold text-[var(--color-accent)] uppercase">
                    RECOMMENDED WORKBOOK RESOURCE
                  </p>
                  <h2 className="mt-1.5 font-display text-xl font-medium text-[var(--color-navy)]">
                    {recommendedTier.name}
                  </h2>
                  <p className="mt-1 text-xs text-[var(--color-ink-muted)]">
                    {recommendedTier.tierLabel} · {recommendedTier.price} ·{" "}
                    {recommendedTier.availabilityLabel}
                  </p>
                  <p className="mt-2.5 text-sm text-[var(--color-ink-secondary)]">
                    {recommendedTier.description}
                  </p>
                  <Link
                    to={`/products/${recommendedTier.slug}`}
                    className="mt-4 inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-4 py-2 text-sm font-semibold text-[var(--color-navy)] hover:border-[var(--color-accent)]"
                  >
                    <span>Explore {recommendedTier.tierLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ) : null}
          </div>

          {/* Related Articles */}
          {relatedArticles.length > 0 ? (
            <div className="mt-10 border-t border-[var(--color-border)] pt-8">
              <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
                Related caregiving articles
              </h2>
              <div className="mt-4 grid gap-4 md:grid-cols-3">
                {relatedArticles.map((rel) => (
                  <Link
                    key={rel.slug}
                    to={`/blog/${rel.slug}`}
                    className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 transition-colors hover:border-[var(--color-accent)]"
                  >
                    <p className="text-xs font-semibold text-[var(--color-accent)]">
                      {rel.category} · {rel.readingTimeMinutes} min
                    </p>
                    <p className="mt-1.5 font-display text-lg font-medium text-[var(--color-navy)]">
                      {rel.title}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}
