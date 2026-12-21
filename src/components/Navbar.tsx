import { useState } from "react";
import { Menu, X } from "lucide-react";
import { BRAND_CONFIG } from "../config/siteConfig";
import { NAV_LINKS } from "../data/landingContent";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border-subtle)] bg-[var(--color-canvas)]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line configurable brand wordmark */}
        <a
          href="#top"
          className="font-display text-base font-medium tracking-[0.12em] text-[var(--color-navy)] whitespace-nowrap shrink-0 sm:text-[1.05rem]"
        >
          {BRAND_CONFIG.logoImageSrc ? (
            <img
              src={BRAND_CONFIG.logoImageSrc}
              alt={BRAND_CONFIG.name}
              className="h-7 w-auto"
            />
          ) : (
            BRAND_CONFIG.wordmark
          )}
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[var(--color-ink-secondary)] transition-colors duration-150 hover:text-[var(--color-navy)] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action scrolling smoothly to the three-tier showcase */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#pricing"
            className="hidden min-h-[40px] items-center justify-center rounded-md bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-accent-hover)] whitespace-nowrap shrink-0 sm:inline-flex"
          >
            Explore the Kits
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-[var(--color-navy)] transition-colors hover:bg-[var(--color-surface-muted)] md:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Collapsible mobile menu */}
      {mobileOpen ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-[var(--color-border-subtle)] bg-[var(--color-surface)] px-4 pb-5 pt-3 md:hidden"
        >
          <ul className="flex flex-col divide-y divide-[var(--color-border-subtle)]">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center text-base font-medium text-[var(--color-navy)]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#pricing"
            onClick={() => setMobileOpen(false)}
            className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[var(--color-accent)] px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-[var(--color-accent-hover)]"
          >
            Explore the Kits
          </a>
          <p className="mt-3 text-center text-xs text-[var(--color-ink-muted)]">
            {BRAND_CONFIG.name} · {BRAND_CONFIG.tagline}
          </p>
        </nav>
      ) : null}
    </header>
  );
}
