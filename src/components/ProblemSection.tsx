import { PREVIEW_IMAGES } from "../config/siteConfig";
import { INVISIBLE_WORK_EXAMPLES, PROBLEM_ITEMS } from "../data/landingContent";
import { SafeImage } from "./SafeImage";

export function ProblemSection() {
  return (
    <section
      id="problem"
      className="border-b border-[var(--color-border-subtle)] bg-[var(--color-surface)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.12em] text-[var(--color-brass)] uppercase">
            WHEN MOST OF IT FALLS TO YOU
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.85rem,3vw,2.6rem)] font-medium leading-[1.15] tracking-tight text-[var(--color-navy)]">
            Does this sound familiar?
          </h2>
          <p className="mt-4 max-w-[54ch] text-base leading-[1.68] text-[var(--color-ink-secondary)]">
            When one adult child absorbs almost every call, errand, and
            decision, even everyday tasks become exhausting. Recognizing these
            patterns is the first step toward a steadier plan.
          </p>
        </div>

        {/* Six concise, relatable problem cards */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROBLEM_ITEMS.map((item) => (
            <article
              key={item.number}
              className="flex flex-col justify-between rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-canvas)] p-6 transition-colors duration-150 hover:border-[var(--color-border)]"
            >
              <div>
                <span className="text-xs font-semibold tracking-wider text-[var(--color-ink-muted)] tabular-nums">
                  {item.number}
                </span>
                <h3 className="mt-3 font-display text-lg font-medium leading-snug text-[var(--color-navy)]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.65] text-[var(--color-ink-secondary)]">
                  {item.text}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Lifestyle photo paired calmly with the invisible work checklist */}
        <div className="mt-14 overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-cream)]/60">
          <div className="grid items-stretch lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SafeImage
                src={PREVIEW_IMAGES.lifestyleParentHome}
                alt="An adult daughter and her older father calmly reviewing everyday household paperwork together at a bright dining table"
                fallbackLabel="Adult daughter and father reviewing everyday household planning"
                className="aspect-[4/3] h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-7 lg:p-10">
              <p className="text-xs font-semibold tracking-[0.12em] text-[var(--color-accent)] uppercase">
                BEYOND PHYSICAL CARE
              </p>
              <h3 className="mt-2 font-display text-xl font-medium leading-snug text-[var(--color-navy)] sm:text-2xl">
                The invisible work relatives rarely see
              </h3>
              <p className="mt-2.5 max-w-[54ch] text-sm leading-[1.65] text-[var(--color-ink-secondary)]">
                A brief visit can look calm from the outside. Most of the weekly
                load happens behind the scenes — long before anyone notices.
              </p>
              <ul className="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                {INVISIBLE_WORK_EXAMPLES.map((example) => (
                  <li
                    key={example}
                    className="border-b border-[var(--color-border)] pb-2 text-sm leading-[1.45] text-[var(--color-navy)]"
                  >
                    {example}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
