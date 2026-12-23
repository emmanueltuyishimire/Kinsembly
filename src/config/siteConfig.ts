/** Everything you need to edit before launch is in this file. */

/** Paste each Polar checkout link between the quotes. Empty = button shows "Checkout opening soon". */
export const CHECKOUT_URLS = {
  1: "", // Caregiver Relief Starter Kit, $29.99
  2: "", // Family Responsibility Coordination System, $49.99
  3: "", // Complete Family Care Coordination System, $99.99
};

export type TierId = keyof typeof CHECKOUT_URLS;

/** Shown in the footer and FAQ once filled in. Required before taking payments. */
export const SUPPORT_EMAIL = "";
export const REFUND_POLICY = "";

export const FOUNDER_LINKEDIN = "https://www.linkedin.com/in/emmanueltuyishimire/";

export const isCheckoutReady = (tier: TierId) =>
  CHECKOUT_URLS[tier].startsWith("https://");
