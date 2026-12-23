import { useEffect } from "react";
import { ArrowRight, BookOpen, ExternalLink, Wrench } from "lucide-react";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { SeoHead } from "../components/SeoHead";
import { BLOG_ARTICLES } from "../data/blogArticles";
import { PRICING_TIERS } from "../data/landingContent";
import { TOOLS_REGISTRY } from "../data/toolsRegistry";
import { Link } from "../router/Router";
import { trackEvent } from "../utils/analytics";

const START_HERE = [
  { need: "I am doing almost everything", tool: "caregiver-workload-calculator", article: "when-one-sibling-does-almost-everything-for-aging-parents" },
  { need: "I need to ask a sibling for help", tool: "ask-sibling-for-help", article: "how-to-ask-your-siblings-for-specific-help" },
  { need: "A sibling keeps breaking promises", tool: "family-commitment-tracker", article: "what-to-do-when-a-sibling-repeatedly-breaks-promises" },
  { need: "I cannot keep going at this pace", tool: "caregiver-boundary-builder", article: "setting-boundaries-while-caring-for-an-aging-parent" },
  { need: "A sibling lives far away", tool: "sibling-contribution-comparison", article: "how-long-distance-siblings-can-contribute-meaningfully" },
  { need: "We are ready to divide the work", tool: "caregiving-task-assignment", article: "how-to-divide-caregiving-responsibilities-among-siblings" },
];

const EXTERNAL_RESOURCES = [
  {
    name: "National Institute on Aging — Caregiving",
    url: "https://www.nia.nih.gov/health/caregiving",
    description: "Evidence-based public guides on aging-parent care, long-distance caregiving, and safety.",
  },
  {
    name: "Family Caregiver Alliance",
    url: "https://www.caregiver.org/",
    description: "Educational fact sheets on caregiver wellbeing, family meetings, and respite options.",
  },
  {
    name: "AARP Caregiving Resource Center",
    url: "https://www.aarp.org/caregiving/",
    description: "Practical articles and research on balancing work, siblings, and elder care.",
  },
  {
    name: "CDC Caregiving Overview",
    url: "https://www.cdc.gov/caregiving/index.html",
    description: "Public health information on family caregiver health and support planning.",
  },
];

export function ResourcesPage() {
  useEffect(() => {
    trackEvent("page_view", { destination: "/resources" });
  }, []);

  return (
    <>
      <SeoHead
        title="Caregiving Resources Hub | Tools, Guides & Public Support | Kinsembly"
        description="Browse all Kinsembly caregiving resources in one place: 15 free interactive tools, educational blog guides, printable workbooks, and trusted public organizations."
        path="/resources"
      />

      <section className="border-b border-[var(--color-border-subtle)] bg-[var(--color-surface)]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <Breadcrumbs
            items={[{ label: "Home", to: "/" }, { label: "Resources" }]}
          />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[var(--color-accent)] uppercase">
              CAREGIVING RESOURCES HUB
            </p>
            <h1 className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.12] tracking-tight text-[var(--color-navy)]">
              Start with what is happening today.
            </h1>
            <p className="mt-4 max-w-[60ch] text-base leading-[1.68] text-[var(--color-ink-secondary)]">
              Find the situation closest to yours. Each one links to a free tool
              and a short guide. You do not need to do them all.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-canvas)]">
        <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {START_HERE.map((item) => {
              const tool = TOOLS_REGISTRY.find((t) => t.slug === item.tool);
              const article = BLOG_ARTICLES.find((a) => a.slug === item.article);
              if (!tool || !article) return null;
              return (
                <li
                  key={item.need}
                  className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-editorial"
                >
                  <h2 className="font-display text-lg font-medium text-[var(--color-navy)]">
                    {item.need}
                  </h2>
                  <Link
                    to={tool.route}
                    className="mt-3 flex items-center gap-1.5 text-sm font-semibold text-[var(--color-accent)]"
                  >
                    <span>Use the {tool.shortTitle}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                  <Link
                    to={`/blog/${article.slug}`}
                    className="mt-2 block text-sm text-[var(--color-ink-secondary)] underline underline-offset-2 hover:text-[var(--color-navy)]"
                  >
                    Read: {article.title}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial">
              <Wrench className="h-6 w-6 text-[var(--color-accent)]" aria-hidden="true" />
              <h2 className="mt-3 font-display text-xl font-medium text-[var(--color-navy)]">
                15 Free Interactive Tools
              </h2>
              <p className="mt-2 text-sm text-[var(--color-ink-secondary)]">
                Calculate weekly hours, compare sibling loads, draft clear
                requests, and build backup schedules right in your browser.
              </p>
              <Link
                to="/tools"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-accent)]"
              >
                <span>Open Tool Library ({TOOLS_REGISTRY.length})</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial">
              <BookOpen className="h-6 w-6 text-[var(--color-accent)]" aria-hidden="true" />
              <h2 className="mt-3 font-display text-xl font-medium text-[var(--color-navy)]">
                Caregiving Guides &amp; Articles
              </h2>
              <p className="mt-2 text-sm text-[var(--color-ink-secondary)]">
                In-depth reading on unequal caregiving, invisible tasks,
                setting boundaries, and long-distance contributions.
              </p>
              <Link
                to="/blog"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-accent)]"
              >
                <span>Read All Articles ({BLOG_ARTICLES.length})</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial">
              <p className="text-xs font-semibold text-[var(--color-accent)] uppercase">
                Digital Kits
              </p>
              <h2 className="mt-2 font-display text-xl font-medium text-[var(--color-navy)]">
                Workbooks &amp; Script Packs
              </h2>
              <p className="mt-2 text-sm text-[var(--color-ink-secondary)]">
                Explore the Caregiver Relief Starter Kit and upcoming family
                coordination systems.
              </p>
              <Link
                to="/products"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-accent)]"
              >
                <span>View {PRICING_TIERS.length} Tiers</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div>
            <h2 className="font-display text-2xl font-medium text-[var(--color-navy)]">
              Trusted public caregiving organizations
            </h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {EXTERNAL_RESOURCES.map((item) => (
                <a
                  key={item.url}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 transition-colors hover:border-[var(--color-accent)]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-medium text-[var(--color-navy)]">
                      {item.name}
                    </h3>
                    <ExternalLink className="h-4 w-4 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
                  </div>
                  <p className="mt-1.5 text-sm text-[var(--color-ink-secondary)]">
                    {item.description}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
