import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "../data/landingContent";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="border-b border-[var(--color-border-subtle)] bg-[var(--color-canvas)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.12em] text-[var(--color-accent)]">
              COMMON QUESTIONS
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.35rem)] font-medium leading-[1.15] tracking-tight text-[var(--color-navy)]">
              Frequently Asked Questions About Sharing Caregiving Responsibilities
            </h2>
            <p className="mt-4 text-base leading-[1.65] text-[var(--color-ink-secondary)]">
              Honest answers about unequal sibling caregiving, invisible
              workload, setting boundaries, and how the three tiers differ.
            </p>
          </div>

          <div className="lg:col-span-8">
            <dl className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                const panelId = `faq-panel-${item.id}`;
                const triggerId = `faq-trigger-${item.id}`;

                return (
                  <div key={item.id}>
                    <dt>
                      <button
                        id={triggerId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggle(item.id)}
                        className="flex min-h-[56px] w-full items-center justify-between gap-6 py-5 text-left text-base font-medium text-[var(--color-navy)] transition-colors hover:text-[var(--color-accent)] cursor-pointer sm:text-lg"
                      >
                        <span>{item.question}</span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-[var(--color-ink-muted)] transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-[var(--color-accent)]" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </dt>
                    {isOpen ? (
                      <dd
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        className="pb-6 pr-8 text-base leading-[1.68] text-[var(--color-ink-secondary)]"
                      >
                        {item.answer}
                      </dd>
                    ) : null}
                  </div>
                );
              })}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
