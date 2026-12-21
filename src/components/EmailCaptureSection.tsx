import { useState, type FormEvent } from "react";
import { AlertCircle } from "lucide-react";
import {
  EMAIL_SIGNUP_ENDPOINT,
  isEmailIntegrationConfigured,
} from "../config/siteConfig";
import { trackEvent } from "../utils/analytics";

interface EmailCaptureSectionProps {
  onOpenPrivacy: () => void;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function EmailCaptureSection({
  onOpenPrivacy,
}: EmailCaptureSectionProps) {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [devNotice, setDevNotice] = useState<string | null>(null);
  const [submitState, setSubmitState] = useState<
    "idle" | "submitting" | "configured_error"
  >("idle");

  const configured = isEmailIntegrationConfigured();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setDevNotice(null);

    const trimmed = email.trim();
    if (!EMAIL_PATTERN.test(trimmed)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!consent) {
      setError(
        "Please confirm you agree to receive the optional audit resource before continuing."
      );
      return;
    }

    trackEvent("freebie_signup_attempt", {
      configured,
      label: "Family Care Workload Audit",
    });

    if (!configured) {
      setDevNotice(
        `Email signup is not connected yet. Configure EMAIL_SIGNUP_ENDPOINT in src/config/siteConfig.ts (currently "${EMAIL_SIGNUP_ENDPOINT}") to capture real signups. No email address was stored or sent.`
      );
      return;
    }

    try {
      setSubmitState("submitting");
      const response = await fetch(EMAIL_SIGNUP_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed, consent: true }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      trackEvent("freebie_signup_confirmed", {
        configured: true,
        label: "Family Care Workload Audit",
      });
      setEmail("");
      setConsent(false);
      setSubmitState("idle");
      setDevNotice(
        "Request submitted to the configured email endpoint. Check your inbox once your email provider sends confirmation."
      );
    } catch {
      setSubmitState("configured_error");
      setError(
        "The configured email endpoint could not be reached. Please try again later or verify the endpoint configuration."
      );
    }
  };

  return (
    <section
      id="workload-audit"
      className="border-b border-[var(--color-border-subtle)] bg-[var(--color-surface-sage)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
        <div className="grid items-center gap-10 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial sm:p-10 lg:grid-cols-12 lg:gap-12">
          {/* Small tangible preview of the free workload audit */}
          <div className="lg:col-span-5">
            <div className="paper-grid rounded-lg border border-[var(--color-border)] bg-[#fefdfb] p-5 shadow-sm">
              <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-2.5">
                <p className="font-display text-sm font-medium text-[var(--color-navy)]">
                  Family Care Workload Audit
                </p>
                <span className="text-[10px] font-semibold tracking-wider text-[var(--color-accent)]">
                  FREE PREVIEW
                </span>
              </div>
              <div className="mt-3.5 space-y-2.5 text-xs text-[var(--color-ink-secondary)]">
                {[
                  ["1. Direct help & errands", "___ hrs / wk"],
                  ["2. Calls, scheduling & paperwork", "___ hrs / wk"],
                  ["3. Updates & reminders", "___ hrs / wk"],
                  ["4. Backup available today?", "Yes  /  No"],
                ].map(([line, blank]) => (
                  <div
                    key={line}
                    className="flex items-center justify-between gap-2 border-b border-[var(--color-border-subtle)] pb-2"
                  >
                    <span className="font-medium text-[var(--color-navy)]">{line}</span>
                    <span className="text-[var(--color-ink-muted)] tabular-nums">
                      {blank}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-[11px] text-[var(--color-ink-muted)]">
                Illustrative preview of the planned free self-check worksheet.
              </p>
            </div>
          </div>

          {/* Copy + validated signup form */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.12em] text-[var(--color-accent)]">
              FREE RESOURCE · INTEGRATION PLACEHOLDER
            </p>
            <h2 className="mt-2.5 font-display text-2xl font-medium leading-snug text-[var(--color-navy)] sm:text-3xl">
              Before you can share the workload, you need to see the full
              workload.
            </h2>
            <p className="mt-3 max-w-[54ch] text-base leading-[1.65] text-[var(--color-ink-secondary)]">
              Get the free Family Care Workload Audit to list your
              responsibilities and estimate weekly hours — a helpful starting
              check before choosing the Starter Kit or a planned coordination
              system.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6">
              <label
                htmlFor="audit-email"
                className="block text-sm font-medium text-[var(--color-navy)]"
              >
                Email address
              </label>
              <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                <input
                  id="audit-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="name@example.com"
                  className="min-h-[46px] w-full flex-1 rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-4 py-2.5 text-base text-[var(--color-navy)] placeholder:text-[var(--color-ink-muted)] focus:border-[var(--color-accent)] focus:bg-white"
                />
                <button
                  type="submit"
                  disabled={submitState === "submitting"}
                  className="min-h-[46px] rounded-md bg-[var(--color-navy)] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-navy-hover)] whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
                >
                  {submitState === "submitting"
                    ? "Submitting..."
                    : "Get the Free Workload Audit"}
                </button>
              </div>

              <label className="mt-3.5 flex items-start gap-2.5 text-xs leading-relaxed text-[var(--color-ink-secondary)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(event) => setConsent(event.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-[var(--color-border)] accent-[var(--color-accent)]"
                />
                <span>
                  I agree to receive the optional Family Care Workload Audit.
                  No medical details are collected, and you may unsubscribe at
                  any time. Read our{" "}
                  <button
                    type="button"
                    onClick={onOpenPrivacy}
                    className="font-medium text-[var(--color-navy)] underline underline-offset-2 hover:text-[var(--color-accent)] cursor-pointer"
                  >
                    Privacy Policy
                  </button>
                  .
                </span>
              </label>

              {error ? (
                <div
                  role="alert"
                  className="mt-4 flex items-start gap-2 rounded-md border border-[#d6b3b3] bg-[#faf2f2] p-3 text-sm text-[#6b2626]"
                >
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{error}</span>
                </div>
              ) : null}

              {devNotice ? (
                <div
                  role="status"
                  className="mt-4 flex items-start gap-2 rounded-md border border-[var(--color-warn-border)] bg-[var(--color-warn-bg)] p-3 text-sm text-[var(--color-warn-ink)]"
                >
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{devNotice}</span>
                </div>
              ) : null}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
