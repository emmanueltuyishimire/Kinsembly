import { ArrowRight } from "lucide-react";
import { Link } from "../router/Router";

export function FinalCtaSection() {
  return (
    <section className="bg-[var(--color-navy)] text-white">
      <div className="mx-auto max-w-4xl px-4 py-18 text-center sm:px-6 sm:py-24 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.14em] text-[#a6c9c8] uppercase">
          TAKE THE NEXT PRACTICAL STEP
        </p>
        <h2 className="mt-3 font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-medium leading-[1.15] tracking-tight text-white">
          You don&apos;t have to keep carrying everything without a plan.
        </h2>
        <p className="mx-auto mt-5 max-w-[54ch] text-base leading-[1.68] text-white/80 sm:text-lg">
          Start with a free interactive tool to map what you&apos;re carrying,
          prepare a calm sibling request, or explore our practical workbooks.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/tools"
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-[var(--color-surface)] px-7 py-3.5 text-base font-semibold text-[var(--color-navy)] transition-colors duration-150 hover:bg-[var(--color-surface-sage)] whitespace-nowrap shrink-0 sm:w-auto"
          >
            <span>Explore Free Tools</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
          <Link
            to="/products"
            className="inline-flex min-h-[48px] w-full items-center justify-center rounded-md border border-white/30 bg-transparent px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-white/10 whitespace-nowrap shrink-0 sm:w-auto"
          >
            Explore Caregiver Kits
          </Link>
        </div>
      </div>
    </section>
  );
}
