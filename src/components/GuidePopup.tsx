import { type FormEvent, useEffect, useRef, useState } from "react";
import { EMAIL_FIELD_NAME, EMAIL_FORM_ACTION, EMAIL_HIDDEN_FIELDS, GUIDE_DELAY_SECONDS, GUIDE_URL } from "../config/siteConfig";
import { trackEvent } from "../utils/analytics";

const SEEN = "kinsembly-guide-seen";

/** Offers the free guide once, after the visitor has spent a while on the page. */
export function GuidePopup() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [status, setStatus] = useState<"form" | "sending" | "sent" | "error">("form");

  useEffect(() => {
    const preview = new URLSearchParams(window.location.search).get("preview") === "guide";
    if (preview) {
      dialog.current?.showModal();
      return;
    }
    if (!EMAIL_FORM_ACTION) return;
    try {
      if (localStorage.getItem(SEEN)) return;
    } catch {
      /* storage blocked: show it for this visit */
    }

    let seconds = 0;
    let buying = false;
    const onEvent = (event: Event) => {
      if ((event as CustomEvent).detail?.event === "tier_checkout_click") buying = true;
    };
    window.addEventListener("caregiver:analytics", onEvent);
    const timer = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      seconds += 1;
      if (seconds < GUIDE_DELAY_SECONDS) return;
      window.clearInterval(timer);
      if (!buying) dialog.current?.showModal();
    }, 1000);

    return () => {
      window.clearInterval(timer);
      window.removeEventListener("caregiver:analytics", onEvent);
    };
  }, []);

  const remember = () => {
    try {
      localStorage.setItem(SEEN, "1");
    } catch {
      /* ignore */
    }
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (new URLSearchParams(window.location.search).get("preview") === "guide") return; // nothing is sent
    setStatus("sending");
    trackEvent("freebie_signup_attempt");
    try {
      const response = await fetch(EMAIL_FORM_ACTION, { method: "POST", body: new FormData(form) });
      const result = await response.json();
      if (!result.success) throw new Error("rejected");
      remember();
      trackEvent("freebie_signup_confirmed");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <dialog ref={dialog} onClose={remember} aria-labelledby="guide-title" className="m-auto w-[min(28rem,calc(100%-2rem))] rounded-xl bg-white p-6 text-[var(--color-ink)] shadow-editorial-elevated backdrop:bg-black/50 sm:p-8">
      <div className="flex justify-end">
        <button type="button" onClick={() => dialog.current?.close()} className="min-h-[44px] px-2 text-sm font-semibold text-[var(--color-ink-muted)] underline">Close</button>
      </div>
      {status === "sent" ? (
        <div role="status" className="pb-2">
          <h2 id="guide-title" className="font-display text-2xl font-medium text-[var(--color-navy)]">You’re signed up.</h2>
          <p className="mt-3 leading-relaxed text-[var(--color-ink-secondary)]">Your guide is ready now. If you are asked to confirm your email, check your inbox and spam folder.</p>
          <a href={GUIDE_URL} target="_blank" rel="noreferrer" className="mt-4 flex min-h-[48px] items-center justify-center rounded-md bg-[var(--color-accent)] font-semibold text-white">Open the free guide</a>
        </div>
      ) : (
        <>
          <h2 id="guide-title" className="font-display text-2xl font-medium leading-snug text-[var(--color-navy)]">How much are you really carrying?</h2>
          <p className="mt-3 leading-relaxed text-[var(--color-ink-secondary)]">Get the free Family Care Workload Audit, a short printable guide to see it on paper and choose one thing to hand off.</p>
          <form onSubmit={submit} className="mt-5">
            {Object.entries(EMAIL_HIDDEN_FIELDS).map(([name, value]) => <input key={name} type="hidden" name={name} value={value} />)}
            <label htmlFor="guide-email" className="text-sm font-semibold">Your email</label>
            <input id="guide-email" type="email" name={EMAIL_FIELD_NAME} required autoComplete="email" className="mt-1 w-full rounded-md border border-[var(--color-border)] p-3 text-base" />
            <button type="submit" disabled={status === "sending"} className="mt-3 min-h-[48px] w-full rounded-md bg-[var(--color-accent)] font-semibold text-white disabled:opacity-60">{status === "sending" ? "Sending…" : "Send me the free guide"}</button>
            {status === "error" && <p role="alert" className="mt-2 text-sm text-red-700">We could not sign you up. Check your email address and try again.</p>}
            <p className="mt-3 text-xs leading-relaxed text-[var(--color-ink-muted)]">You will get the guide and a few follow-up emails, including about our product. Unsubscribe any time. <a className="underline" href="#privacy-policy" onClick={() => dialog.current?.close()}>Privacy policy</a></p>
          </form>
        </>
      )}
    </dialog>
  );
}
