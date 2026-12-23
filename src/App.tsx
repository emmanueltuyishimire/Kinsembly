import { useEffect } from "react";
import { ArrowRight, CalendarDays, ClipboardList, FileText, MessageCircle, ShoppingBasket, CheckCircle2 } from "lucide-react";
import { BuyButton } from "./components/BuyButton";
import { FOUNDER_LINKEDIN, SUPPORT_EMAIL } from "./config/siteConfig";
import { FAQ, OFFERS, PROBLEMS, SAMPLE_PAGES } from "./data/landingContent";
import { REFUND_POLICY } from "./data/refundPolicy";
import { trackEvent } from "./utils/analytics";
import heroImage from "./assets/images/kinsembly_hero_planning_1797890956434.jpg";
import siblingImage from "./assets/images/kinsembly_sibling_talk_1797890958177.jpg";
import parentImage from "./assets/images/kinsembly_with_parent_1797890957097.jpg";
import workloadImage from "./assets/images/preview_workload_map_1797843488852.jpg";
import tier1Image from "./assets/images/tier1_workbook_bundle_1797844211380.jpg";
import tier2Image from "./assets/images/tier2_coordination_bundle_1797844210048.jpg";
import tier3Image from "./assets/images/tier3_complete_bundle_1797844213009.jpg";

const wrap = "mx-auto max-w-6xl px-4 sm:px-6";
const heading = "font-display text-3xl font-medium leading-tight text-[var(--color-navy)] sm:text-4xl";

const workload = [
  { Icon: CalendarDays, title: "Appointments", text: "Booking, transport, reminders and follow-ups." },
  { Icon: FileText, title: "Paperwork", text: "Forms, letters, records and the details nobody else remembers." },
  { Icon: ShoppingBasket, title: "Everyday errands", text: "Groceries, prescriptions, supplies and unexpected trips." },
  { Icon: MessageCircle, title: "Constant communication", text: "Calls, updates, family messages and chasing answers." },
];

const outcomes = [
  { title: "See the whole picture", text: "Get the visible jobs and invisible mental load out of your head and onto one page." },
  { title: "Make a specific ask", text: "Turn “let me know if you need anything” into a clear task, a person and a realistic deadline." },
  { title: "Plan for what happens next", text: "Record who agreed, identify a backup and decide what you will do if the help does not happen." },
];

const productImages = { 1: tier1Image, 2: tier2Image, 3: tier3Image };

export default function App() {
  useEffect(() => { trackEvent("landing_page_view"); }, []);

  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-ink)]">
      <header className="sticky top-0 z-30 border-b border-[var(--color-border-subtle)] bg-[var(--color-canvas)]/95 backdrop-blur">
        <div className={`${wrap} flex items-center justify-between py-4`}>
          <a href="#" className="font-display text-lg font-semibold tracking-[0.12em] text-[var(--color-navy)]" aria-label="Kinsembly home">KINSEMBLY</a>
          <a href="#pricing" className="rounded-md bg-[var(--color-accent)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--color-accent-hover)]">Find your starting point</a>
        </div>
      </header>

      <main>
        <section className={`${wrap} grid items-center gap-10 pb-16 pt-10 md:grid-cols-[1.02fr_0.98fr] md:pb-24 md:pt-16`}>
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.12em] text-[var(--color-accent)]">For adult children caring for an aging parent</p>
            <h1 className="mt-4 font-display text-4xl font-medium leading-[1.06] text-[var(--color-navy)] sm:text-5xl lg:text-[3.6rem]">Caring for your parent shouldn’t mean carrying every responsibility alone.</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--color-ink-secondary)]">The appointments, errands, calls, paperwork and constant remembering can quietly become one person’s job. Kinsembly helps you make that work visible, ask for meaningful support and build a family care plan you can actually manage.</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href="#pricing" onClick={() => trackEvent("hero_cta_click", { label: "find_my_starting_point" })} className="inline-flex items-center justify-center gap-2 rounded-md bg-[var(--color-accent)] px-6 py-3.5 font-semibold text-white shadow-editorial transition hover:bg-[var(--color-accent-hover)]">Find your starting point <ArrowRight size={18} /></a>
              <a href="#how-it-helps" className="inline-flex items-center justify-center rounded-md border border-[var(--color-border)] bg-white px-6 py-3.5 font-semibold text-[var(--color-navy)] hover:bg-[var(--color-surface-sage)]">See how it works</a>
            </div>
            <p className="mt-4 text-sm text-[var(--color-ink-muted)]">Practical tools. Start on your own. No promise that others will change.</p>
          </div>
          <div className="relative pb-5">
            <img src={heroImage} alt="Adult daughter reviewing family caregiving notes at a table" width="1400" height="1100" fetchPriority="high" className="aspect-[5/4] w-full rounded-xl object-cover shadow-editorial-elevated" />
            <div className="absolute -bottom-1 left-4 right-4 rounded-lg border border-[var(--color-border)] bg-white p-4 shadow-editorial sm:left-8 sm:right-8">
              <p className="font-display text-lg font-medium text-[var(--color-navy)]">“I’m not the only person who can remember everything.”</p>
              <p className="mt-1 text-sm text-[var(--color-ink-secondary)]">A more workable plan starts by making the work visible.</p>
            </div>
          </div>
        </section>

        <section className="bg-[var(--color-surface-sage)] py-16 sm:py-20">
          <div className={wrap}>
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.12em] text-[var(--color-accent)]">Does this feel familiar?</p>
              <h2 className={`${heading} mt-3`}>It’s rarely just one big task. It’s the hundred little things that keep coming back to you.</h2>
              <p className="mt-4 text-lg leading-relaxed text-[var(--color-ink-secondary)]">You may not notice how much you are managing until you try to explain it to someone else.</p>
            </div>
            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {workload.map(({ Icon, title, text }) => <article key={title} className="rounded-lg border border-[var(--color-border-subtle)] bg-white p-5 shadow-editorial"><span className="inline-flex rounded-md bg-[var(--color-accent-soft)] p-3 text-[var(--color-accent)]"><Icon size={22} /></span><h3 className="mt-4 text-lg font-semibold text-[var(--color-navy)]">{title}</h3><p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-secondary)]">{text}</p></article>)}
            </div>
            <div className="mt-8 grid gap-3 md:grid-cols-2">
              {PROBLEMS.map((item) => <div key={item} className="flex gap-3 rounded-md bg-white/75 p-4 text-[var(--color-ink-secondary)]"><span className="mt-0.5 text-[var(--color-accent)]"><CheckCircle2 size={19} /></span><span>{item}</span></div>)}
            </div>
          </div>
        </section>

        <section id="how-it-helps" className={`${wrap} py-16 sm:py-20`}>
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.12em] text-[var(--color-accent)]">From overwhelmed to more organized</p>
              <h2 className={`${heading} mt-3`}>You don’t need another reminder to “ask for help.” You need a way to make the ask clear.</h2>
              <p className="mt-4 leading-relaxed text-[var(--color-ink-secondary)]">Kinsembly gives you a practical sequence: understand what you carry, decide what could change, ask for a specific contribution and record what happens next.</p>
              <div className="mt-7 space-y-5">
                {outcomes.map((item, index) => <div key={item.title} className="flex gap-4"><span className="font-display text-2xl font-semibold text-[var(--color-accent)]">0{index + 1}</span><div><h3 className="font-semibold text-[var(--color-navy)]">{item.title}</h3><p className="mt-1 text-sm leading-relaxed text-[var(--color-ink-secondary)]">{item.text}</p></div></div>)}
              </div>
            </div>
            <div className="space-y-4">
              <img src={workloadImage} alt="Preview of a Kinsembly caregiving workload map worksheet" width="1200" height="900" loading="lazy" className="w-full rounded-lg border border-[var(--color-border)] bg-white shadow-editorial" />
              <div className="grid grid-cols-2 gap-3">
                <img src={siblingImage} alt="Adult siblings discussing caregiving responsibilities" width="900" height="700" loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover" />
                <img src={parentImage} alt="Adult daughter spending a quiet moment with her older parent" width="900" height="700" loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover" />
              </div>
              <p className="text-xs text-[var(--color-ink-muted)]">Illustrative scenes. These tools support planning and communication; they cannot guarantee that relatives will agree to help.</p>
            </div>
          </div>
        </section>

        <section className="bg-[var(--color-surface-cream)] py-16 sm:py-20">
          <div className={wrap}>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-bold uppercase tracking-[0.12em] text-[var(--color-accent)]">A practical first step</p>
              <h2 className={`${heading} mt-3`}>Turn what’s in your head into something your family can see and act on.</h2>
              <p className="mt-4 leading-relaxed text-[var(--color-ink-secondary)]">Use the pages to map the work, prepare a conversation and make a plan that reflects what people actually agree to do.</p>
            </div>
            <div className="mt-9 grid gap-6 md:grid-cols-3">
              {SAMPLE_PAGES.map((page, index) => <figure key={page.src} className="overflow-hidden rounded-lg border border-[var(--color-border)] bg-white p-3 shadow-editorial"><a href={page.src} target="_blank" rel="noreferrer" className="block"><img src={page.src} alt={page.caption} width="850" height="1100" loading="lazy" className="w-full rounded-md" /></a><figcaption className="px-1 pb-2 pt-3"><span className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent)]">Example page {index + 1}</span><p className="mt-1 font-semibold text-[var(--color-navy)]">{page.caption}</p><p className="mt-1 text-sm text-[var(--color-ink-muted)]">A real page from the Starter Kit. Tap to enlarge.</p></figcaption></figure>)}
            </div>
          </div>
        </section>

        <section id="pricing" className="py-16 sm:py-20">
          <div className={wrap}>
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.12em] text-[var(--color-accent)]">Choose the support that matches your situation</p>
              <h2 className={`${heading} mt-3`}>Start with the problem you need to solve now.</h2>
              <p className="mt-3 leading-relaxed text-[var(--color-ink-secondary)]">You do not have to buy the biggest system. Choose the level of coordination your family is ready for today.</p>
            </div>
            <div className="mt-9 grid items-stretch gap-5 md:grid-cols-3">
              {OFFERS.map((offer) => {
                const promise = offer.tier === 1 ? "See the full load. Make one clear request. Set a limit you can keep." : offer.tier === 2 ? "Give willing family members clear tasks, backups and shared records." : "Keep an existing family arrangement visible, reviewed and moving.";
                return <article key={offer.tier} id={`plan-${offer.tier}`} className={`scroll-mt-24 flex flex-col overflow-hidden rounded-xl bg-white shadow-editorial ${offer.tier === 1 ? "border-2 border-[var(--color-accent)]" : "border border-[var(--color-border)]"}`}>
                  <img src={productImages[offer.tier]} alt={`${offer.name} digital workbook and planning tools preview`} width="1200" height="800" loading="lazy" className="aspect-[16/10] w-full bg-[var(--color-surface-cream)] object-cover" />
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    {offer.tier === 1 && <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[var(--color-accent)]">A good place to begin</p>}
                    <h3 className="font-display text-xl font-medium leading-snug text-[var(--color-navy)]">{offer.name}</h3>
                    <p className="mt-3 text-3xl font-semibold tabular-nums text-[var(--color-navy)]">{offer.price}</p>
                    <p className="mt-3 rounded-md bg-[var(--color-surface-sage)] p-3 text-sm font-semibold leading-relaxed text-[var(--color-accent)]">{promise}</p>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-secondary)]">{offer.forWhom}</p>
                    <ul className="my-5 flex-1 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--color-ink-secondary)]">{offer.includes.map((item) => <li key={item}>{item}</li>)}</ul>
                    <BuyButton tier={offer.tier} label={`Choose this plan — ${offer.price}`} secondary={offer.tier !== 1} />
                    <p className="mt-3 text-center text-xs text-[var(--color-ink-muted)]">One-time payment · Digital files · No subscription</p>
                  </div>
                </article>;
              })}
            </div>
            <p className="mt-5 text-center text-sm text-[var(--color-ink-muted)]">Each larger plan includes the smaller plans. Choose the one that fits what your family is ready to do.</p>
          </div>
        </section>

        <section className="bg-[var(--color-surface-sage)] py-16 sm:py-20">
          <div className={`${wrap} grid items-center gap-8 md:grid-cols-[0.9fr_1.1fr]`}>
            <img src={parentImage} alt="Adult daughter sharing a calm moment with her older parent" width="1100" height="900" loading="lazy" className="aspect-[5/4] w-full rounded-xl object-cover shadow-editorial" />
            <div><p className="text-sm font-bold uppercase tracking-[0.12em] text-[var(--color-accent)]">The point is not more paperwork</p><h2 className={`${heading} mt-3`}>It’s to make room for being family, not just the person who manages everything.</h2><p className="mt-4 leading-relaxed text-[var(--color-ink-secondary)]">A plan will not make every conversation easy or guarantee that others follow through. But a clear picture of the work can help you decide what to ask for, what you can realistically keep doing and what needs another arrangement.</p><a href="#pricing" className="mt-6 inline-flex items-center gap-2 font-semibold text-[var(--color-accent)] underline underline-offset-4">Find the right starting point <ArrowRight size={17} /></a></div>
          </div>
        </section>

        <section className={`${wrap} py-16 sm:py-20`}>
          <div className="mx-auto max-w-3xl">
            <h2 className={heading}>Before you buy</h2>
            <div className="mt-5 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">{FAQ.map((item) => <details key={item.q} className="py-4"><summary className="cursor-pointer text-lg font-medium text-[var(--color-navy)]">{item.q}</summary><p className="mt-2 leading-relaxed text-[var(--color-ink-secondary)]">{item.a}</p></details>)}</div>
            <div className="mt-10 rounded-xl bg-[var(--color-surface-cream)] p-6 text-center sm:p-8"><p className="font-display text-2xl text-[var(--color-navy)]">You do not have to solve the whole family system today.</p><p className="mt-2 text-[var(--color-ink-secondary)]">Start by seeing what you are carrying and choosing one next step.</p><div className="mt-5"><BuyButton tier={1} label="Start with the Starter Kit — $29.99" /></div></div>
          </div>
        </section>

        <section id="refund-policy" className={`${wrap} max-w-3xl scroll-mt-4 border-t border-[var(--color-border)] py-12 text-sm leading-relaxed text-[var(--color-ink-secondary)]`}>
          <h2 className="font-display text-2xl font-medium text-[var(--color-navy)]">Kinsembly Refund Policy</h2><p className="mt-2">Last updated: {REFUND_POLICY.updated}</p><p className="mt-3">{REFUND_POLICY.intro}</p>
          {REFUND_POLICY.sections.map((section) => <div key={section.title} className="mt-6"><h3 className="text-base font-semibold text-[var(--color-navy)]">{section.title}</h3>{section.paragraphs.map((text) => <p key={text} className="mt-2">{text}</p>)}</div>)}
        </section>
      </main>

      <footer className={`${wrap} border-t border-[var(--color-border)] py-8 text-sm text-[var(--color-ink-muted)]`}>
        <p>Kinsembly is an independent educational publishing brand. It does not provide medical, legal, financial, tax, insurance or Medicare advice.</p>
        <p className="mt-2">© {new Date().getFullYear()} Kinsembly. <a className="underline" href="#refund-policy">Refund policy</a> · <a className="underline" href={FOUNDER_LINKEDIN}>Founder: Emmanuel Tuyishimire</a>{SUPPORT_EMAIL && <> · <a className="underline" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a></>}</p>
      </footer>
    </div>
  );
}
