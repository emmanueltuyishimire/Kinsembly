import { BRAND_CONFIG, FOUNDER_CONFIG, type PolicyKey } from "../config/siteConfig";
import { NAV_LINKS } from "../data/landingContent";
import { FounderLinkedInLink, SocialLinks } from "./SocialLinks";

interface FooterProps {
  onOpenPolicy: (key: PolicyKey) => void;
}

const LEGAL_LINKS: { key: PolicyKey; label: string }[] = [
  { key: "privacy", label: "Privacy Policy" },
  { key: "terms", label: "Terms of Use" },
  { key: "refund", label: "Refund Policy" },
  { key: "disclaimer", label: "Disclaimer" },
  { key: "contact", label: "Contact" },
];

export function Footer({ onOpenPolicy }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--color-border-subtle)] bg-[var(--color-canvas)]">
      <div className="mx-auto max-w-6xl px-4 pb-24 pt-14 sm:px-6 md:py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand identity, tagline, description & official social accounts */}
          <div className="md:col-span-6">
            <a
              href="#top"
              className="inline-block font-display text-lg font-medium tracking-[0.12em] text-[var(--color-navy)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 rounded-sm"
            >
              {BRAND_CONFIG.wordmark}
            </a>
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

          {/* Existing page navigation links */}
          <nav
            aria-label="Footer page navigation"
            className="md:col-span-3"
          >
            <p className="text-xs font-semibold tracking-[0.1em] text-[var(--color-navy)] uppercase">
              Explore
            </p>
            <ul className="mt-3 space-y-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-[36px] items-center text-sm font-medium text-[var(--color-ink-secondary)] transition-colors hover:text-[var(--color-navy)] hover:underline underline-offset-4"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Existing legal & support policy links */}
          <nav
            aria-label="Legal and support links"
            className="md:col-span-3"
          >
            <p className="text-xs font-semibold tracking-[0.1em] text-[var(--color-navy)] uppercase">
              Support &amp; Legal
            </p>
            <ul className="mt-3 space-y-1">
              {LEGAL_LINKS.map((link) => (
                <li key={link.key}>
                  <button
                    type="button"
                    onClick={() => onOpenPolicy(link.key)}
                    className="inline-flex min-h-[36px] items-center text-sm font-medium text-[var(--color-ink-secondary)] transition-colors hover:text-[var(--color-navy)] hover:underline underline-offset-4 cursor-pointer"
                  >
                    {link.label}
                  </button>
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
