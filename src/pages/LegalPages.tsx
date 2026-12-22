import { useEffect, type ReactNode } from "react";
import { AlertCircle } from "lucide-react";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { SeoHead } from "../components/SeoHead";
import { BRAND_CONFIG } from "../config/siteConfig";
import { Link } from "../router/Router";
import { trackEvent } from "../utils/analytics";

function LegalPageLayout({
  title,
  seoTitle,
  description,
  path,
  breadcrumbLabel,
  children,
}: {
  title: string;
  seoTitle: string;
  description: string;
  path: string;
  breadcrumbLabel: string;
  children: ReactNode;
}) {
  useEffect(() => {
    trackEvent("page_view", { destination: path });
  }, [path]);

  return (
    <>
      {/* Remove noIndex once domain, support email, legal entity, jurisdiction, and refund terms are finalized. */}
      <SeoHead title={seoTitle} description={description} path={path} noIndex />
      <section className="border-b border-[var(--color-border-subtle)] bg-[var(--color-surface)]">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[{ label: "Home", to: "/" }, { label: breadcrumbLabel }]}
          />
          <h1 className="font-display text-[clamp(2rem,3.4vw,2.75rem)] font-medium text-[var(--color-navy)]">
            {title}
          </h1>
          <p className="mt-3 text-sm text-[var(--color-ink-muted)]">
            {BRAND_CONFIG.name} · {BRAND_CONFIG.independenceNotice}
          </p>
        </div>
      </section>

      <section className="bg-[var(--color-canvas)]">
        <div className="mx-auto max-w-4xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex items-start gap-3 rounded-xl border border-[var(--color-warn-border)] bg-[var(--color-warn-bg)] p-4 text-xs leading-relaxed text-[var(--color-warn-ink)]">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <p>
              <strong>Owner review note before live launch:</strong> Verify your
              live domain (<code>{BRAND_CONFIG.domain}</code>), active support
              email (<code>{BRAND_CONFIG.supportEmail}</code>), legal entity
              name, and governing jurisdiction in{" "}
              <code>src/config/siteConfig.ts</code> and legal pages prior to
              public launch.
            </p>
          </div>
          {children}
        </div>
      </section>
    </>
  );
}

export function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      seoTitle="Privacy Policy | Kinsembly"
      description="How Kinsembly handles browser-side caregiving tool data, optional local storage, analytics hooks, and Polar checkout."
      path="/privacy-policy"
      breadcrumbLabel="Privacy Policy"
    >
      <div className="space-y-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial sm:p-8">
        <div>
          <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
            1. Browser-Side Interactive Tools &amp; Local Storage
          </h2>
          <p className="mt-2 text-sm leading-[1.7] text-[var(--color-ink-secondary)]">
            Kinsembly&apos;s 15 free interactive caregiving tools run directly in
            your web browser. Inputs you enter (such as task names, time
            estimates, or message drafts) are not sent to a Kinsembly backend
            server. For convenience, tool inputs are stored locally in your
            browser&apos;s <code>localStorage</code> so your work persists on
            refresh. Clearing your browser site data or clicking &ldquo;Reset&rdquo;
            inside any tool removes that locally saved data immediately.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
            2. Sensitive Information We Do Not Collect
          </h2>
          <p className="mt-2 text-sm leading-[1.7] text-[var(--color-ink-secondary)]">
            Kinsembly never asks for and does not collect Social Security
            numbers, government IDs, passwords, banking credentials, or medical
            portal login information. Please do not enter sensitive personal
            identifiers into free-text fields.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
            3. Optional Email Submissions &amp; Contact Forms
          </h2>
          <p className="mt-2 text-sm leading-[1.7] text-[var(--color-ink-secondary)]">
            When an optional email signup or contact endpoint (
            <code>EMAIL_SIGNUP_ENDPOINT</code>) is configured, submitted email
            addresses and messages are transmitted solely to that configured
            service provider. While unconfigured, no email or contact form data
            is transmitted or stored.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
            4. Digital Product Purchases (Polar)
          </h2>
          <p className="mt-2 text-sm leading-[1.7] text-[var(--color-ink-secondary)]">
            Kinsembly does not collect or store payment card numbers on this
            website. Once Polar checkout links are configured, purchases and
            billing details are processed directly by Polar under Polar&apos;s
            merchant-of-record privacy terms.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
            5. Analytics Instrumentation
          </h2>
          <p className="mt-2 text-sm leading-[1.7] text-[var(--color-ink-secondary)]">
            This site emits lightweight client-side browser events (
            <code>caregiver:analytics</code>) and forwards them only if an
            analytics script (such as Plausible, Umami, or Google Tag Manager)
            is explicitly added in <code>index.html</code>. No third-party
            tracking SDK is active by default.
          </p>
        </div>
      </div>
    </LegalPageLayout>
  );
}

export function TermsPage() {
  return (
    <LegalPageLayout
      title="Terms of Use & Refund Policy"
      seoTitle="Terms of Use & Refund Policy | Kinsembly"
      description="Terms of use, personal digital license, informal planning scope, and digital product refund policy placeholder for Kinsembly."
      path="/terms"
      breadcrumbLabel="Terms & Refund Policy"
    >
      <div className="space-y-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial sm:p-8">
        <div>
          <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
            1. Educational &amp; Informal Planning Purpose
          </h2>
          <p className="mt-2 text-sm leading-[1.7] text-[var(--color-ink-secondary)]">
            All interactive tools, blog articles, worksheets, and templates on
            Kinsembly are provided for personal educational and family
            organization purposes only. Any coordination plan, schedule,
            commitment log, or shared expense summary created with our tools is
            an informal planning document—not a legally binding contract.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
            2. Personal Family License for Digital Products
          </h2>
          <p className="mt-2 text-sm leading-[1.7] text-[var(--color-ink-secondary)]">
            Purchases of Kinsembly digital kits grant a single-family personal
            use license. You may edit, print, and share completed worksheets
            with relatives participating in your parent&apos;s care, but you may
            not resell, republish, or redistribute blank templates commercially.
          </p>
        </div>

        <div id="refund-policy">
          <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
            3. Digital Download Refund Policy (Owner Review Required)
          </h2>
          <p className="mt-2 text-sm leading-[1.7] text-[var(--color-ink-secondary)]">
            Digital download refund terms must be finalized by the business
            owner and aligned with Polar&apos;s merchant-of-record policies and
            applicable consumer protection laws before enabling live Polar
            checkout links.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
            4. Company &amp; Governing Law Details (Owner Review Required)
          </h2>
          <p className="mt-2 text-sm leading-[1.7] text-[var(--color-ink-secondary)]">
            Insert your registered business name, mailing address (if
            applicable), and governing jurisdiction prior to commercial launch.
            For questions, see our{" "}
            <Link to="/contact" className="font-semibold text-[var(--color-accent)] underline underline-offset-2">
              Contact page
            </Link>
            .
          </p>
        </div>
      </div>
    </LegalPageLayout>
  );
}

export function DisclaimerPage() {
  return (
    <LegalPageLayout
      title="Educational & Safety Disclaimer"
      seoTitle="Disclaimer | Kinsembly"
      description="Important scope, safety, and non-advisory disclosures for Kinsembly caregiving tools and digital workbooks."
      path="/disclaimer"
      breadcrumbLabel="Disclaimer"
    >
      <div className="space-y-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial sm:p-8">
        <div>
          <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
            1. Not Medical, Legal, Financial, or Tax Advice
          </h2>
          <p className="mt-2 text-sm leading-[1.7] text-[var(--color-ink-secondary)]">
            Kinsembly is not a medical provider, clinical service, legal firm,
            financial advisor, tax advisor, insurance provider, or professional
            elder-care management agency. Always consult qualified licensed
            professionals for medical care decisions, legal documents (such as
            powers of attorney or healthcare directives), financial planning, or
            benefit eligibility.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
            2. Caregiver &amp; Parent Safety Boundary
          </h2>
          <p className="mt-2 text-sm leading-[1.7] text-[var(--color-ink-secondary)]">
            Our capacity, boundary, and decision tools are designed to help you
            identify unsustainable loads and plan safer arrangements—never to
            encourage abandoning essential parent care responsibilities without
            safe, verified alternative coverage in place.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
            3. No Guarantee of Sibling Cooperation
          </h2>
          <p className="mt-2 text-sm leading-[1.7] text-[var(--color-ink-secondary)]">
            No calculator, script, or workbook can compel unwilling relatives to
            cooperate or repair strained family dynamics. Our resources are built
            to remain helpful for your own clarity and planning even when
            siblings choose not to participate.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
            4. Fictional Examples &amp; Independent Brand
          </h2>
          <p className="mt-2 text-sm leading-[1.7] text-[var(--color-ink-secondary)]">
            Any sample family profiles or worked examples marked as fictional
            illustrations are created strictly for demonstration and do not
            represent real customers or testimonials. {BRAND_CONFIG.independenceNotice}
          </p>
        </div>
      </div>
    </LegalPageLayout>
  );
}
