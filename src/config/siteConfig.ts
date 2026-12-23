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

export const FOUNDER_LINKEDIN = "https://www.linkedin.com/in/emmanueltuyishimire/";

export const isCheckoutReady = (tier: TierId) =>
  CHECKOUT_URLS[tier].startsWith("https://");
