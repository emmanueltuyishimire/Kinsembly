import { useState } from "react";
import { Menu, X } from "lucide-react";
import { BRAND_CONFIG } from "../config/siteConfig";
import { NAV_LINKS } from "../data/landingContent";
import { Link, useRouter } from "../router/Router";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useRouter();

  const isNavActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border-subtle)] bg-[var(--color-canvas)]/95 backdrop-blur-sm no-print">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line configurable brand wordmark */}
        <Link
          to="/"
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
        </Link>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const active = isNavActive(link.href);
            return (
              <Link
                key={link.href}
                to={link.href}
                className={`text-sm font-medium transition-colors duration-150 hover:text-[var(--color-navy)] hover:underline underline-offset-4 whitespace-nowrap shrink-0 ${
                  active
                    ? "text-[var(--color-navy)] underline decoration-[var(--color-accent)] decoration-2"
                    : "text-[var(--color-ink-secondary)]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single primary CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <Link
            to="/tools"
            className="hidden min-h-[40px] items-center justify-center rounded-md bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-accent-hover)] whitespace-nowrap shrink-0 sm:inline-flex"
          >
            Explore Free Tools
          </Link>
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
            {NAV_LINKS.map((link) => {
              const active = isNavActive(link.href);
              return (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[44px] items-center text-base font-medium ${
                      active ? "text-[var(--color-accent)]" : "text-[var(--color-navy)]"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link
            to="/tools"
            onClick={() => setMobileOpen(false)}
            className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[var(--color-accent)] px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-[var(--color-accent-hover)]"
          >
            Explore Free Tools
          </Link>
          <p className="mt-3 text-center text-xs text-[var(--color-ink-muted)]">
            {BRAND_CONFIG.name} · {BRAND_CONFIG.tagline}
          </p>
        </nav>
      ) : null}
    </header>
  );
}
