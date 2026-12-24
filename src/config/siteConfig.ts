/** Everything you need to edit before launch is in this file. */

/** Paste each Polar checkout link between the quotes. Empty = button shows "Checkout opening soon". */
export const CHECKOUT_URLS = {
  1: "https://buy.polar.sh/polar_cl_7IU8O3s9XpMD9VXryH6RGVMrTuruO0EN1YKPA0kjA6Y", // Caregiver Relief Starter Kit, $29.99
  2: "https://buy.polar.sh/polar_cl_zn8Vuj4tI6g5Ou41YwQDOqn7jAxvypGfLyLFy2GcCFJ", // Family Responsibility Coordination System, $49.99
  3: "https://buy.polar.sh/polar_cl_Tll0SOtKkLKLKLVzYmhivy7rikvganF7CVdcG31Bw8T", // Complete Family Care Coordination System, $99.99
};

export type TierId = keyof typeof CHECKOUT_URLS;

/** Shown in the footer and the refund policy. */
export const SUPPORT_EMAIL = "support@lorecrafttools.com";

/**
 * Free guide popup, connected to the MailerLite form. reCAPTCHA must stay OFF on that form.
 * Set the URL to "" to switch the popup off. To preview it, open the site with ?preview=guide
 */
export const EMAIL_FORM_ACTION: string = "https://assets.mailerlite.com/jsonp/1764096/forms/207779156479443990/subscribe";
/** The name your provider uses for the email input, e.g. "fields[email]" or "email_address". */
export const EMAIL_FIELD_NAME = "fields[email]";
/** Any hidden inputs your provider's embed code includes, e.g. { "ml-submit": "1" }. */
export const EMAIL_HIDDEN_FIELDS: Record<string, string> = { "ml-submit": "1", anticsrf: "true" };
export const GUIDE_DELAY_SECONDS = 60;
export const GUIDE_URL = "/family-care-workload-audit.pdf";

export const FOUNDER_LINKEDIN = "https://www.linkedin.com/in/emmanueltuyishimire/";

export const isCheckoutReady = (tier: TierId) =>
  CHECKOUT_URLS[tier].startsWith("https://");
