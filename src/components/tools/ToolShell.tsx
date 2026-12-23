import { useState, type ReactNode } from "react";
import {
  ArrowRight,
  BookOpen,
  Check,
  Clock,
  Copy,
  Download,
  Info,
  Printer,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Breadcrumbs } from "../Breadcrumbs";
import { SeoHead } from "../SeoHead";
import { getArticleBySlug } from "../../data/blogArticles";
import { PRICING_TIERS } from "../../data/landingContent";
import { TOOL_GUIDES } from "../../data/toolGuides";
import { TOOLS_REGISTRY, type ToolDefinition } from "../../data/toolsRegistry";
import { Link } from "../../router/Router";
import { copyToClipboard, downloadTextFile } from "../../tools/utils/exportUtils";
import { trackEvent } from "../../utils/analytics";

interface ToolShellProps {
  tool: ToolDefinition;
  assumptions: string[];
  exportText?: string;
  exportFilename?: string;
  onReset: () => void;
  onLoadExample?: () => void;
  usesLocalStorage?: boolean;
  children: ReactNode;
}

export function ToolShell({
  tool,
  assumptions,
  exportText,
  exportFilename,
  onReset,
  onLoadExample,
  usesLocalStorage = true,
  children,
}: ToolShellProps) {
  const [copied, setCopied] = useState(false);

  const relatedTools = tool.relatedToolSlugs
    .map((slug) => TOOLS_REGISTRY.find((t) => t.slug === slug))
    .filter((t): t is ToolDefinition => Boolean(t));

  const guide = TOOL_GUIDES[tool.slug];
  const relatedArticle = getArticleBySlug(tool.relatedArticleSlug);
  const recommendedTier = PRICING_TIERS.find((t) => t.id === tool.recommendedTierId);

  const handleCopy = async () => {
    if (!exportText) return;
    const ok = await copyToClipboard(exportText);
    if (ok) {
      setCopied(true);
      trackEvent("tool_export", { label: `${tool.slug}:copy` });
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleDownload = () => {
    if (!exportText) return;
    downloadTextFile(
      exportFilename ?? `${tool.slug}-report.txt`,
      exportText
    );
    trackEvent("tool_export", { label: `${tool.slug}:download` });
  };

  const handlePrint = () => {
    trackEvent("tool_export", { label: `${tool.slug}:print` });
    window.print();
  };

  return (
    <>
      <SeoHead
        title={tool.seoTitle}
        description={tool.seoDescription}
        path={tool.route}
        structuredData={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: tool.title,
          description: tool.seoDescription,
          applicationCategory: "UtilitiesApplication",
          operatingSystem: "Any",
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
          },
        }}
      />

      <section className="border-b border-[var(--color-border-subtle)] bg-[var(--color-surface)] no-print">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", to: "/" },
              { label: "Free Tools", to: "/tools" },
              { label: tool.title },
            ]}
          />

          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded bg-[var(--color-accent-soft)] px-2.5 py-1 text-[11px] font-semibold tracking-wider text-[var(--color-accent)] uppercase">
                  Tool {tool.number} · {tool.category}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-ink-muted)]">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {tool.timeEstimate}
                </span>
              </div>
              <h1 className="mt-3 font-display text-[clamp(1.85rem,3.3vw,2.75rem)] font-medium leading-[1.13] tracking-tight text-[var(--color-navy)]">
                {tool.title}
              </h1>
              <p className="mt-3 max-w-[62ch] text-base leading-[1.68] text-[var(--color-ink-secondary)]">
                {tool.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {onLoadExample ? (
                <button
                  type="button"
                  onClick={onLoadExample}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-4 py-2 text-sm font-medium text-[var(--color-navy)] transition-colors hover:border-[var(--color-accent)] hover:bg-[var(--color-surface-sage)] cursor-pointer"
                >
                  <Sparkles className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
                  <span>Load Fictional Example</span>
                </button>
              ) : null}
              <button
                type="button"
                onClick={onReset}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-sm font-medium text-[var(--color-ink-secondary)] transition-colors hover:border-[var(--color-navy)]/40 hover:text-[var(--color-navy)] cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* Privacy & Scope Boundary Banner */}
          <div className="mt-6 flex flex-col gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-cream)]/60 p-4 text-xs leading-relaxed text-[var(--color-ink-secondary)] sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-2.5">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]"
                aria-hidden="true"
              />
              <p>
                <strong className="font-semibold text-[var(--color-navy)]">
                  Browser-only planning tool:
                </strong>{" "}
                No account needed. Never enter Social Security numbers, passwords,
                banking logins, or medical portal credentials. Outputs are informal
                planning aids—not medical, legal, or financial advice.
              </p>
            </div>
            {usesLocalStorage ? (
              <p className="shrink-0 text-[11px] text-[var(--color-ink-muted)] sm:max-w-[290px] sm:text-right">
                Auto-saves locally in this browser only (never sent to a server).
                Click <strong>Reset</strong> or clear site data to erase saved entries.
              </p>
            ) : null}
          </div>
        </div>
      </section>

      {/* Main Interactive Tool Body */}
      <section className="border-b border-[var(--color-border-subtle)] bg-[var(--color-canvas)]">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          {guide ? (
            <div className="mb-8 no-print">
              <dl className="grid gap-4 rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface)] p-5 md:grid-cols-3">
                {[
                  { label: "Who it's for", text: guide.whoFor },
                  { label: "What you'll need", text: guide.youNeed },
                  { label: "What you'll get", text: guide.youGet },
                ].map((row) => (
                  <div key={row.label}>
                    <dt className="text-xs font-semibold text-[var(--color-accent)]">{row.label}</dt>
                    <dd className="mt-1 text-sm leading-[1.6] text-[var(--color-ink-secondary)]">
                      {row.text}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-2 text-xs text-[var(--color-ink-muted)]">
                Sample entries are filled in to show how this works. Replace them with your own
                before you copy or share a result.
              </p>
            </div>
          ) : null}

          {children}

          {/* Export & Print Bar */}
          {exportText ? (
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 sm:p-5 no-print shadow-editorial">
              <div>
                <p className="text-sm font-semibold text-[var(--color-navy)]">
                  Save or share your summary
                </p>
                <p className="text-xs text-[var(--color-ink-muted)]">
                  Copy plain text to paste into an email, download a text report,
                  or print a clean worksheet.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-accent-hover)] cursor-pointer"
                >
                  {copied ? (
                    <Check className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>{copied ? "Copied!" : "Copy Summary"}</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-4 py-2 text-sm font-semibold text-[var(--color-navy)] transition-colors hover:border-[var(--color-accent)] cursor-pointer"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download .txt</span>
                </button>
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-4 py-2 text-sm font-semibold text-[var(--color-navy)] transition-colors hover:border-[var(--color-accent)] cursor-pointer"
                >
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  <span>Print</span>
                </button>
              </div>
            </div>
          ) : null}

          {guide ? (
            <div className="mt-8 grid gap-4 md:grid-cols-2 no-print">
              <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-sage)]/55 p-5">
                <h2 className="text-sm font-semibold text-[var(--color-navy)]">
                  How to use your result
                </h2>
                <p className="mt-2 text-sm leading-[1.6] text-[var(--color-ink-secondary)]">
                  {guide.useIt}
                </p>
              </div>
              <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
                <h2 className="text-sm font-semibold text-[var(--color-navy)]">
                  What this tool can&apos;t tell you
                </h2>
                <p className="mt-2 text-sm leading-[1.6] text-[var(--color-ink-secondary)]">
                  {guide.cannot}
                </p>
              </div>
            </div>
          ) : null}

          {/* Calculation Assumptions */}
          <div className="mt-8 rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface)] p-5 sm:p-6 no-print">
            <div className="flex items-center gap-2 text-sm font-semibold text-[var(--color-navy)]">
              <Info className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
              <h2>How this tool calculates &amp; planning assumptions</h2>
            </div>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-[var(--color-ink-secondary)]">
              {assumptions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Related Tools, Blog & Product Next Steps */}
      <section className="bg-[var(--color-surface-sage)]/45 no-print">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
                Recommended next tools
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {relatedTools.map((rel) => (
                  <Link
                    key={rel.slug}
                    to={rel.route}
                    className="flex flex-col justify-between rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 transition-colors hover:border-[var(--color-accent)]"
                  >
                    <div>
                      <p className="text-[11px] font-semibold text-[var(--color-accent)]">
                        {rel.category}
                      </p>
                      <p className="mt-1 font-display text-base font-medium text-[var(--color-navy)]">
                        {rel.shortTitle}
                      </p>
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-accent)]">
                      Open <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>

              {relatedArticle ? (
                <div className="mt-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[var(--color-accent)]">
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                    <span>RELATED GUIDE · {relatedArticle.readingTimeMinutes} MIN READ</span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-medium text-[var(--color-navy)]">
                    <Link
                      to={`/blog/${relatedArticle.slug}`}
                      className="hover:text-[var(--color-accent)] hover:underline underline-offset-4"
                    >
                      {relatedArticle.title}
                    </Link>
                  </h3>
                  <p className="mt-1.5 text-sm text-[var(--color-ink-secondary)]">
                    {relatedArticle.excerpt}
                  </p>
                </div>
              ) : null}
            </div>

            {recommendedTier ? (
              <div className="lg:col-span-5">
                <div className="flex h-full flex-col justify-between rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial">
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-[var(--color-accent)] uppercase">
                      {recommendedTier.isAvailableConcept
                        ? "PRINTABLE WORKSHEETS & SCRIPTS"
                        : "PLANNED, NOT YET AVAILABLE"}
                    </p>
                    <h2 className="mt-2 font-display text-xl font-medium text-[var(--color-navy)]">
                      {recommendedTier.name}
                    </h2>
                    <p className="mt-1 text-xs font-medium text-[var(--color-ink-muted)]">
                      {recommendedTier.tierLabel} · {recommendedTier.price}{" "}
                      {recommendedTier.currencyNote} · {recommendedTier.availabilityLabel}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                      {recommendedTier.description}
                    </p>
                  </div>
                  <div className="mt-5">
                    <Link
                      to={`/products/${recommendedTier.slug}`}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-4 py-2.5 text-sm font-semibold text-[var(--color-navy)] transition-colors hover:border-[var(--color-accent)] hover:bg-[var(--color-surface-sage)]"
                    >
                      <span>Explore {recommendedTier.tierLabel} Details</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </section>
    </>
  );
}
