import { useEffect } from "react";
import { BuyButton } from "./components/BuyButton";
import { FOUNDER_LINKEDIN, SUPPORT_EMAIL } from "./config/siteConfig";
import { FAQ, OFFERS, PROBLEMS, SAMPLE_PAGES, STEPS } from "./data/landingContent";
import { trackEvent } from "./utils/analytics";

const wrap = "mx-auto max-w-5xl px-4 sm:px-6";
const h2 = "text-3xl font-medium leading-tight text-[var(--color-navy)]";

export default function App() {
  useEffect(() => {
    trackEvent("landing_page_view");
  }, []);

  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-ink)]">
      <header className={`${wrap} flex items-center justify-between py-4`}>
        <span className="font-display text-lg tracking-[0.12em]">KINSEMBLY</span>
        <a href="#pricing" className="rounded-md px-3 py-2 text-sm font-semibold text-[var(--color-accent)] underline underline-offset-4">
          See prices
        </a>
      </header>

      <main>
        <section className={`${wrap} grid items-center gap-10 py-10 md:grid-cols-2 md:py-16`}>
          <div>
            <p className="text-sm font-semibold text-[var(--color-accent)]">For adult children caring for an aging parent</p>
            <h1 className="mt-3 text-4xl font-medium leading-[1.1] text-[var(--color-navy)] sm:text-5xl">
              You&apos;re doing most of it. Start by seeing all of it.
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-[var(--color-ink-secondary)]">
              A workbook and ready-to-send scripts to list what you carry, ask your siblings for specific
              things, and hold your limits, whatever they answer.
            </p>
            <div className="mt-7">
              <BuyButton tier={1} label="Get the Starter Kit for $29.99" />
            </div>
            <p className="mt-3 text-sm text-[var(--color-ink-muted)]">
              One-time purchase. 38-page PDF workbook and 28 scripts in Word.
            </p>
          </div>
          <img
            src="/preview/page-1.jpg"
            alt="Cover of the Caregiver Relief Starter Kit workbook"
            width={850}
            height={1100}
            className="mx-auto w-full max-w-[340px] rounded-md border border-[var(--color-border)] shadow-editorial"
          />
        </section>

        <section className="bg-[var(--color-surface-sage)] py-14">
          <div className={wrap}>
            <h2 className={h2}>If this sounds like your week</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {PROBLEMS.map((item) => (
                <li key={item} className="rounded-md bg-[var(--color-surface)] p-5 text-lg leading-snug">{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className={`${wrap} py-14`}>
          <h2 className={h2}>What the Starter Kit helps you do</h2>
          <ol className="mt-6 grid gap-5 sm:grid-cols-2 md:grid-cols-4">
            {STEPS.map((step, i) => (
              <li key={step.name} className="border-t-2 border-[var(--color-accent)] pt-3">
                <h3 className="text-xl font-medium">{i + 1}. {step.name}</h3>
                <p className="mt-2 leading-relaxed text-[var(--color-ink-secondary)]">{step.text}</p>
              </li>
            ))}
          </ol>
          <h3 className="mt-12 text-xl font-medium">Real pages from the workbook</h3>
          <p className="mt-1 text-sm text-[var(--color-ink-muted)]">Dana, shown in the examples, is a made-up caregiver.</p>
          <div className="mt-5 grid gap-5 sm:grid-cols-3">
            {SAMPLE_PAGES.map((page) => (
              <figure key={page.src}>
                <a href={page.src} target="_blank" rel="noreferrer">
                  <img src={page.src} alt={page.caption} width={850} height={1100} loading="lazy" className="w-full rounded-md border border-[var(--color-border)] bg-white" />
                </a>
                <figcaption className="mt-2 text-sm text-[var(--color-ink-secondary)]">{page.caption}. Tap to enlarge.</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="pricing" className="bg-[var(--color-surface-cream)] py-14">
          <div className={wrap}>
            <h2 className={h2}>Choose your starting point</h2>
            <p className="mt-2 text-[var(--color-ink-secondary)]">Not sure? Start with the Starter Kit. It needs nobody else.</p>
            <div className="mt-7 grid gap-5 md:grid-cols-3">
              {OFFERS.map((offer) => (
                <article key={offer.tier} className={`flex flex-col rounded-lg bg-[var(--color-surface)] p-6 ${offer.tier === 1 ? "border-2 border-[var(--color-accent)]" : "border border-[var(--color-border)]"}`}>
                  <h3 className="text-xl font-medium leading-snug">{offer.name}</h3>
                  <p className="mt-3 text-3xl font-semibold tabular-nums">{offer.price}</p>
                  <p className="mt-2 text-sm font-medium text-[var(--color-accent)]">{offer.forWhom}</p>
                  <ul className="mt-4 mb-6 flex-1 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                    {offer.includes.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <BuyButton tier={offer.tier} label={`Buy for ${offer.price}`} secondary={offer.tier !== 1} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={`${wrap} py-14`}>
          <h2 className={h2}>Before you buy</h2>
          <div className="mt-5 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
            {FAQ.map((item) => (
              <details key={item.q} className="py-4">
                <summary className="cursor-pointer text-lg font-medium">{item.q}</summary>
                <p className="mt-2 leading-relaxed text-[var(--color-ink-secondary)]">{item.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-10 text-center">
            <p className="mb-4 text-xl">Care works better together. Start with what you can do on your own.</p>
            <BuyButton tier={1} label="Get the Starter Kit for $29.99" />
          </div>
        </section>
      </main>

      <footer className={`${wrap} border-t border-[var(--color-border)] py-8 text-sm text-[var(--color-ink-muted)]`}>
        <p>
          Kinsembly is an independent educational publishing brand. It does not provide medical, legal, financial,
          tax, insurance or Medicare advice.
        </p>
        <p className="mt-2">
          © {new Date().getFullYear()} Kinsembly. <a className="underline" href={FOUNDER_LINKEDIN}>Founder: Emmanuel Tuyishimire</a>
          {SUPPORT_EMAIL && <> · <a className="underline" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a></>}
        </p>
      </footer>
    </div>
  );
}
