import { CHECKOUT_URLS, isCheckoutReady, type TierId } from "../config/siteConfig";
import { trackEvent } from "../utils/analytics";

export function BuyButton({ tier, label, secondary = false }: { tier: TierId; label: string; secondary?: boolean }) {
  const base = "inline-flex min-h-[48px] w-full items-center justify-center rounded-md px-6 py-3 text-center text-base font-semibold sm:w-auto";
  const tone = secondary
    ? "border border-[var(--color-accent)] bg-[var(--color-surface)] text-[var(--color-accent)]"
    : "bg-[var(--color-accent)] text-white hover:bg-[var(--color-accent-hover)]";

  if (!isCheckoutReady(tier)) {
    return (
      <span aria-disabled="true" className={`${base} cursor-not-allowed border border-[var(--color-border)] bg-[var(--color-surface-muted)] text-[var(--color-ink-secondary)]`}>
        Checkout opening soon
      </span>
    );
  }
  return (
    <a href={CHECKOUT_URLS[tier]} onClick={() => trackEvent("tier_checkout_click", { tier, label })} className={`${base} ${tone}`}>
      {label}
    </a>
  );
}
