import { useEffect, useState, type FormEvent } from "react";
import { AlertCircle, ShieldAlert } from "lucide-react";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { SeoHead } from "../components/SeoHead";
import { FounderLinkedInLink, SocialLinks } from "../components/SocialLinks";
import {
  BRAND_CONFIG,
  EMAIL_SIGNUP_ENDPOINT,
  FOUNDER_CONFIG,
  isEmailIntegrationConfigured,
} from "../config/siteConfig";
import { trackEvent } from "../utils/analytics";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    trackEvent("page_view", { destination: "/contact" });
  }, []);

  const hasSupportEmail =
    BRAND_CONFIG.supportEmail &&
    BRAND_CONFIG.supportEmail !== "ADD_SUPPORT_EMAIL_HERE";
  const hasEndpoint = isEmailIntegrationConfigured();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setStatusNotice(null);

    if (!name.trim() || !EMAIL_PATTERN.test(email.trim()) || !message.trim()) {
      setError("Please enter your name, a valid email address, and your message.");
      return;
    }

    trackEvent("contact_form_submit", { configured: hasEndpoint });

    if (!hasEndpoint) {
      setStatusNotice(
        `Contact form backend is awaiting configuration (EMAIL_SIGNUP_ENDPOINT in src/config/siteConfig.ts). No message was transmitted or stored.`
      );
      return;
    }

    try {
      setSubmitting(true);
      const res = await fetch(EMAIL_SIGNUP_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "contact",
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setName("");
      setEmail("");
      setMessage("");
      setStatusNotice("Your message was submitted to the configured Kinsembly contact endpoint.");
    } catch {
      setError("Could not reach the configured contact endpoint. Please try again later.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SeoHead
        title="Contact Kinsembly | Support & Channels"
        description="Contact Kinsembly for product questions, feedback, or support. Find verified official social media channels and privacy reminders."
        path="/contact"
      />

      <section className="border-b border-[var(--color-border-subtle)] bg-[var(--color-surface)]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Contact" }]} />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[var(--color-accent)] uppercase">
              CONTACT KINSEMBLY
            </p>
            <h1 className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.12] tracking-tight text-[var(--color-navy)]">
              Get in touch with Kinsembly.
            </h1>
            <p className="mt-4 text-base leading-[1.68] text-[var(--color-ink-secondary)]">
              Questions about our free interactive tools, upcoming workbook
              tiers, or existing downloads? Reach out using our verified
              channels below.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-canvas)]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial lg:col-span-7">
              <h2 className="font-display text-2xl font-medium text-[var(--color-navy)]">
                Send a message
              </h2>
              <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-[var(--color-warn-border)] bg-[var(--color-warn-bg)] p-3.5 text-xs leading-relaxed text-[var(--color-warn-ink)]">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <p>
                  For your privacy and safety, never send medical records,
                  Social Security numbers, passwords, or banking details.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                <div>
                  <label htmlFor="c-name" className="block text-xs font-semibold text-[var(--color-navy)]">
                    Your name
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1 min-h-[42px] w-full rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="c-email" className="block text-xs font-semibold text-[var(--color-navy)]">
                    Email address
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 min-h-[42px] w-full rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="c-msg" className="block text-xs font-semibold text-[var(--color-navy)]">
                    Message
                  </label>
                  <textarea
                    id="c-msg"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-1 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] p-3 text-sm"
                  />
                </div>

                {error ? (
                  <div role="alert" className="flex items-center gap-2 rounded-md border border-[#d6b3b3] bg-[#faf2f2] p-3 text-xs text-[#6b2626]">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                ) : null}

                {statusNotice ? (
                  <div role="status" className="flex items-start gap-2 rounded-md border border-[var(--color-warn-border)] bg-[var(--color-warn-bg)] p-3 text-xs text-[var(--color-warn-ink)]">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{statusNotice}</span>
                  </div>
                ) : null}

                <button
                  type="submit"
                  disabled={submitting}
                  className="min-h-[44px] rounded-md bg-[var(--color-accent)] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[var(--color-accent-hover)] disabled:opacity-60 cursor-pointer"
                >
                  {submitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial">
                <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
                  Support Email
                </h2>
                {hasSupportEmail ? (
                  <p className="mt-2 text-sm text-[var(--color-navy)]">
                    <a
                      href={`mailto:${BRAND_CONFIG.supportEmail}`}
                      className="font-semibold text-[var(--color-accent)] underline underline-offset-2"
                    >
                      {BRAND_CONFIG.supportEmail}
                    </a>
                  </p>
                ) : (
                  <div className="mt-3 rounded-md border border-[var(--color-warn-border)] bg-[var(--color-warn-bg)] p-3.5 text-xs text-[var(--color-warn-ink)]">
                    <strong>Owner review required:</strong> Support email is
                    currently placeholder{" "}
                    <code>{BRAND_CONFIG.supportEmail}</code> in{" "}
                    <code>src/config/siteConfig.ts</code>. Configure a live
                    support inbox before public launch.
                  </div>
                )}
              </div>

              <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial">
                <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
                  Official Social Channels
                </h2>
                <SocialLinks showLabels className="mt-4" />
                <div className="mt-5 border-t border-[var(--color-border-subtle)] pt-4">
                  <FounderLinkedInLink
                    name={FOUNDER_CONFIG.name}
                    role={FOUNDER_CONFIG.role}
                    url={FOUNDER_CONFIG.linkedInUrl}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
