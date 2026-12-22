import { useState } from "react";
import { AlertCircle, ArrowLeft } from "lucide-react";
import { TIER_CHECKOUT_CONFIG, type TierId } from "./config/siteConfig";
import { Footer } from "./components/Footer";
import { Modal } from "./components/Modal";
import { Navbar } from "./components/Navbar";
import { SeoHead } from "./components/SeoHead";
import { StickyMobileCta } from "./components/StickyMobileCta";
import { AboutPage } from "./pages/AboutPage";
import { BlogArticlePage } from "./pages/BlogArticlePage";
import { BlogIndexPage } from "./pages/BlogIndexPage";
import { ContactPage } from "./pages/ContactPage";
import { FaqPage } from "./pages/FaqPage";
import { HomePage } from "./pages/HomePage";
import {
  DisclaimerPage,
  PrivacyPolicyPage,
  TermsPage,
} from "./pages/LegalPages";
import { ProductDetailPage } from "./pages/ProductDetailPage";
import { ProductsPage } from "./pages/ProductsPage";
import { ResourcesPage } from "./pages/ResourcesPage";
import { ToolDetailPage } from "./pages/ToolDetailPage";
import { ToolsDirectoryPage } from "./pages/ToolsDirectoryPage";
import { Link, RouterProvider, useRouter } from "./router/Router";

function NotFoundView({ path }: { path: string }) {
  return (
    <>
      <SeoHead
        title="Page Not Found | Kinsembly"
        description="The requested Kinsembly page could not be found."
        path={path}
        noIndex
      />
      <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold tracking-wider text-[var(--color-accent)] uppercase">
        404 · PAGE NOT FOUND
      </p>
      <h1 className="mt-2 font-display text-3xl font-medium text-[var(--color-navy)]">
        We couldn&apos;t find that page.
      </h1>
      <p className="mt-3 text-base text-[var(--color-ink-secondary)]">
        Try exploring our free caregiving tools, reading our guides, or returning
        to the Kinsembly homepage.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Return Home</span>
        </Link>
        <Link
          to="/tools"
          className="inline-flex min-h-[44px] items-center rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--color-navy)]"
        >
          Explore Free Tools
        </Link>
      </div>
    </section>
    </>
  );
}

function AppShell() {
  const { pathname } = useRouter();
  const [checkoutNoticeTier, setCheckoutNoticeTier] = useState<TierId | null>(
    null
  );

  const openCheckoutNotice = (tier: TierId) => setCheckoutNoticeTier(tier);
  const activeCheckoutConfig = checkoutNoticeTier
    ? TIER_CHECKOUT_CONFIG[checkoutNoticeTier]
    : null;

  const renderPage = () => {
    if (pathname === "/") {
      return <HomePage onPlaceholderCheckout={openCheckoutNotice} />;
    }
    if (pathname === "/tools") {
      return <ToolsDirectoryPage />;
    }
    if (pathname.startsWith("/tools/")) {
      const slug = pathname.slice("/tools/".length);
      return <ToolDetailPage slug={slug} />;
    }
    if (pathname === "/blog") {
      return <BlogIndexPage />;
    }
    if (pathname.startsWith("/blog/")) {
      const slug = pathname.slice("/blog/".length);
      return <BlogArticlePage slug={slug} />;
    }
    if (pathname === "/products") {
      return <ProductsPage onPlaceholderCheckout={openCheckoutNotice} />;
    }
    if (pathname.startsWith("/products/")) {
      const slug = pathname.slice("/products/".length);
      return (
        <ProductDetailPage
          slug={slug}
          onPlaceholderCheckout={openCheckoutNotice}
        />
      );
    }
    if (pathname === "/about") return <AboutPage />;
    if (pathname === "/contact") return <ContactPage />;
    if (pathname === "/faq") return <FaqPage />;
    if (pathname === "/privacy-policy") return <PrivacyPolicyPage />;
    if (pathname === "/terms") return <TermsPage />;
    if (pathname === "/disclaimer") return <DisclaimerPage />;
    if (pathname === "/resources") return <ResourcesPage />;

    return <NotFoundView path={pathname} />;
  };

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-canvas)] text-[var(--color-ink)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[var(--color-accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>

      <Footer />
      <StickyMobileCta />

      {/* Polar Checkout Placeholder Notice Modal */}
      <Modal
        isOpen={Boolean(activeCheckoutConfig)}
        onClose={() => setCheckoutNoticeTier(null)}
        title="Checkout Not Yet Configured"
        subtitle={
          activeCheckoutConfig
            ? `Tier ${activeCheckoutConfig.tier} · ${activeCheckoutConfig.name} · ${activeCheckoutConfig.priceWithCurrency}`
            : undefined
        }
      >
        {activeCheckoutConfig ? (
          <>
            <div className="flex items-start gap-3 rounded-md border border-[var(--color-warn-border)] bg-[var(--color-warn-bg)] p-4 text-sm leading-relaxed text-[var(--color-warn-ink)]">
              <AlertCircle
                className="mt-0.5 h-5 w-5 shrink-0"
                aria-hidden="true"
              />
              <p>
                This is a development placeholder for Tier{" "}
                {activeCheckoutConfig.tier}. No payment has been processed and
                no order has been placed.
              </p>
            </div>

            <div className="mt-5 space-y-3 text-sm leading-[1.65] text-[var(--color-ink-secondary)]">
              <p>
                Update the centralized checkout URL constant for this tier in{" "}
                <code className="rounded bg-[var(--color-surface-muted)] px-1.5 py-0.5 text-xs font-medium text-[var(--color-navy)]">
                  src/config/siteConfig.ts
                </code>
                :
              </p>
              <pre className="whitespace-pre-wrap break-all rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] p-3.5 text-xs text-[var(--color-navy)]">
                {`export const ${activeCheckoutConfig.constantName} = "${activeCheckoutConfig.url}";`}
              </pre>
              <p>
                Each product tier uses its own separate Polar checkout URL so
                buyers are always routed to the exact tier they selected. No
                payment details are collected on this website.
              </p>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setCheckoutNoticeTier(null)}
                className="min-h-[44px] rounded-md bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-accent-hover)] cursor-pointer"
              >
                Close Notice
              </button>
            </div>
          </>
        ) : null}
      </Modal>
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}
