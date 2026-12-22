import type { TierId } from "../config/siteConfig";

/**
 * Lightweight, vendor-agnostic analytics event dispatcher.
 *
 * IMPORTANT:
 * - No analytics provider is connected by default. Events are NEVER faked as
 *   purchases, confirmed signups, or revenue.
 * - Checkout clicks only record click intent (`tier_checkout_click`). Confirmed
 *   purchases MUST come from Polar webhooks or Polar's verified return flow.
 * - To connect a real provider (e.g., Plausible, Umami, GA4, PostHog), listen
 *   for the window CustomEvent "caregiver:analytics" or initialize dataLayer /
 *   plausible / umami in index.html.
 */

export type AnalyticsEventName =
  | "landing_page_view"
  | "page_view"
  | "hero_cta_click"
  | "comparison_interaction"
  | "preview_open"
  | "tier_checkout_click"
  | "freebie_signup_attempt"
  | "freebie_signup_confirmed"
  | "tool_interaction"
  | "tool_export"
  | "blog_read"
  | "contact_form_submit";

export interface AnalyticsPayload {
  event: AnalyticsEventName;
  tier?: TierId;
  configured?: boolean;
  label?: string;
  destination?: string;
  timestamp: string;
}

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    plausible?: (
      eventName: string,
      options?: { props?: Record<string, string | number | boolean> }
    ) => void;
    umami?: {
      track: (
        eventName: string,
        data?: Record<string, string | number | boolean>
      ) => void;
    };
  }
}

export function trackEvent(
  event: AnalyticsEventName,
  details: Omit<AnalyticsPayload, "event" | "timestamp"> = {}
): void {
  if (typeof window === "undefined") return;

  const payload: AnalyticsPayload = {
    event,
    ...details,
    timestamp: new Date().toISOString(),
  };

  // Dispatch standard browser event so any future script can subscribe cleanly
  window.dispatchEvent(
    new CustomEvent<AnalyticsPayload>("caregiver:analytics", { detail: payload })
  );

  // Forward only when an analytics SDK is actually loaded on the page
  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ ...payload });
  }

  const props: Record<string, string | number | boolean> = {};
  if (details.tier !== undefined) props.tier = details.tier;
  if (details.configured !== undefined) props.configured = details.configured;
  if (details.label) props.label = details.label;
  if (details.destination) props.destination = details.destination;

  if (typeof window.plausible === "function") {
    window.plausible(event, Object.keys(props).length > 0 ? { props } : undefined);
  }

  if (window.umami && typeof window.umami.track === "function") {
    window.umami.track(event, props);
  }
}
