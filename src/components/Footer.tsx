import { BRAND_CONFIG, FOUNDER_CONFIG } from "../config/siteConfig";
import { NAV_LINKS } from "../data/landingContent";
import { Link } from "../router/Router";
import { FounderLinkedInLink, SocialLinks } from "./SocialLinks";

const EXPLORE_LINKS = [
  ...NAV_LINKS,
  { label: "Caregiving Resources", href: "/resources" },
  { label: "FAQ", href: "/faq" },
];

const SUPPORT_LEGAL_LINKS = [
  { href: "/contact", label: "Contact" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Refund Policy" },
  { href: "/disclaimer", label: "Disclaimer" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--color-border-subtle)] bg-[var(--color-canvas)] no-print">
      <div className="mx-auto max-w-6xl px-4 pb-24 pt-14 sm:px-6 md:py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand identity, tagline, description & official social accounts */}
          <div className="md:col-span-6">
            <Link
              to="/"
              className="inline-block font-display text-lg font-medium tracking-[0.12em] text-[var(--color-navy)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 rounded-sm"
            >
              {BRAND_CONFIG.wordmark}
            </Link>
            <p className="mt-1.5 text-sm font-medium text-[var(--color-accent)]">
              {BRAND_CONFIG.tagline}
            </p>
            <p className="mt-3 max-w-md text-sm leading-[1.65] text-[var(--color-ink-secondary)]">
              {BRAND_CONFIG.description}
            </p>

            <div className="mt-5">
              <p className="mb-2.5 text-xs font-semibold tracking-[0.1em] text-[var(--color-ink-muted)] uppercase">
                Follow {BRAND_CONFIG.name}
              </p>
              <SocialLinks />
              <div className="mt-4">
                <FounderLinkedInLink
                  name={FOUNDER_CONFIG.name}
                  role={FOUNDER_CONFIG.role}
                  url={FOUNDER_CONFIG.linkedInUrl}
                />
              </div>
            </div>
          </div>

          {/* Page navigation links */}
          <nav aria-label="Footer page navigation" className="md:col-span-3">
            <p className="text-xs font-semibold tracking-[0.1em] text-[var(--color-navy)] uppercase">
              Explore
            </p>
            <ul className="mt-3 space-y-1">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="inline-flex min-h-[36px] items-center text-sm font-medium text-[var(--color-ink-secondary)] transition-colors hover:text-[var(--color-navy)] hover:underline underline-offset-4"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Legal & support policy links */}
          <nav aria-label="Legal and support links" className="md:col-span-3">
            <p className="text-xs font-semibold tracking-[0.1em] text-[var(--color-navy)] uppercase">
              Support &amp; Legal
            </p>
            <ul className="mt-3 space-y-1">
              {SUPPORT_LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="inline-flex min-h-[36px] items-center text-sm font-medium text-[var(--color-ink-secondary)] transition-colors hover:text-[var(--color-navy)] hover:underline underline-offset-4"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Disclaimers & copyright */}
        <div className="mt-12 space-y-3 border-t border-[var(--color-border-subtle)] pt-6 text-xs leading-relaxed text-[var(--color-ink-muted)]">
          <p>
            {BRAND_CONFIG.independenceNotice} Educational and organizational
            resources only. Does not provide medical, legal, financial, or tax
            advice.
          </p>
          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between">
            <p>
              &copy; {year} {BRAND_CONFIG.copyrightHolder}. All rights reserved.
            </p>
            <p>International English Edition</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
