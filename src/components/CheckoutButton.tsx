import { ArrowUpRight } from "lucide-react";
import {
  TIER_CHECKOUT_CONFIG,
  isTierCheckoutConfigured,
  type TierId,
} from "../config/siteConfig";
import { trackEvent } from "../utils/analytics";

interface CheckoutButtonProps {
  tier: TierId;
  label: string;
  onPlaceholderClick: (tier: TierId) => void;
  variant?: "primary" | "secondary" | "compact" | "inverse";
  allowWrap?: boolean;
  className?: string;
}

/**
 * Every purchase CTA routes through this component and references the exact
 * Polar checkout placeholder constant for its tier in src/config/siteConfig.ts.
 * Tracks `tier_checkout_click` intent only — never reports clicks as purchases.
 */
export function CheckoutButton({
  tier,
  label,
  onPlaceholderClick,
  variant = "primary",
  allowWrap = false,
  className = "",
}: CheckoutButtonProps) {
  const config = TIER_CHECKOUT_CONFIG[tier];
  const configured = isTierCheckoutConfigured(tier);

  const variantClasses =
    variant === "compact"
      ? "bg-[var(--color-accent)] text-[var(--color-accent-contrast)] hover:bg-[var(--color-accent-hover)] px-4 py-2 text-sm"
      : variant === "secondary"
        ? "border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-navy)] hover:border-[var(--color-accent)] hover:bg-[var(--color-accent-soft)]/50 px-5 py-3 text-sm"
        : variant === "inverse"
          ? "bg-[var(--color-surface)] text-[var(--color-accent)] hover:bg-[var(--color-surface-muted)] px-7 py-3.5 text-base"
          : "bg-[var(--color-accent)] text-[var(--color-accent-contrast)] hover:bg-[var(--color-accent-hover)] px-5 py-3 text-sm";

  const wrapClasses = allowWrap ? "text-center leading-snug" : "whitespace-nowrap shrink-0";
  const sharedClasses = `inline-flex items-center justify-center gap-2 rounded-md font-semibold tracking-tight transition-colors duration-150 cursor-pointer min-h-[46px] ${wrapClasses} ${variantClasses} ${className}`;

  const handleClickIntent = () => {
    trackEvent("tier_checkout_click", {
      tier,
      configured,
      label: config.name,
      destination: configured ? config.url : config.constantName,
    });
  };

  if (configured) {
    return (
      <a
        href={config.url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClickIntent}
        className={sharedClasses}
      >
        <span>{label}</span>
        <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={() => {
        handleClickIntent();
        onPlaceholderClick(tier);
      }}
      className={sharedClasses}
      aria-haspopup="dialog"
      data-tier-checkout={config.constantName}
    >
      <span>{label}</span>
    </button>
  );
}
