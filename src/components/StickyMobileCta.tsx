import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { Link } from "../router/Router";
import { trackEvent } from "../utils/analytics";

/**
 * Compact sticky mobile CTA (< 64px tall, well under the 15% mobile viewport cap).
 * Appears only after scrolling past the hero and stays dismissible.
 */
export function StickyMobileCta() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 560);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible || dismissed) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--color-border)] bg-[var(--color-canvas)]/96 px-4 py-2.5 backdrop-blur-sm md:hidden no-print">
      <div className="mx-auto flex max-w-md items-center gap-2">
        <Link
          to="/tools"
          onClick={() =>
            trackEvent("hero_cta_click", {
              label: "Sticky Explore Free Tools",
              destination: "/tools",
            })
          }
          className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-md bg-[var(--color-accent)] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-accent-hover)] whitespace-nowrap"
        >
          Explore Free Tools
        </Link>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Hide bottom bar"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink-secondary)] cursor-pointer"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
