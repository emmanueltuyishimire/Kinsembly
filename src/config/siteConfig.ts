/**
 * Centralized brand, product, checkout, and email configuration.
 * Replace placeholder values below before launching publicly.
 */

/**
 * Separate Polar checkout URL placeholders for each product tier.
 * Replace each placeholder string with its corresponding live Polar checkout URL.
 */
export const POLAR_TIER_1_CHECKOUT_URL = "ADD_TIER_1_POLAR_CHECKOUT_URL_HERE";
export const POLAR_TIER_2_CHECKOUT_URL = "ADD_TIER_2_POLAR_CHECKOUT_URL_HERE";
export const POLAR_TIER_3_CHECKOUT_URL = "ADD_TIER_3_POLAR_CHECKOUT_URL_HERE";

export type TierId = 1 | 2 | 3;

export interface TierCheckoutConfig {
  tier: TierId;
  constantName: string;
  url: string;
  name: string;
  priceDisplay: string;
  priceWithCurrency: string;
}

export const TIER_CHECKOUT_CONFIG: Record<TierId, TierCheckoutConfig> = {
  1: {
    tier: 1,
    constantName: "POLAR_TIER_1_CHECKOUT_URL",
    url: POLAR_TIER_1_CHECKOUT_URL,
    name: "Caregiver Relief Starter Kit",
    priceDisplay: "$29.99",
    priceWithCurrency: "$29.99 USD",
  },
  2: {
    tier: 2,
    constantName: "POLAR_TIER_2_CHECKOUT_URL",
    url: POLAR_TIER_2_CHECKOUT_URL,
    name: "Family Responsibility Coordination System",
    priceDisplay: "$49.99",
    priceWithCurrency: "$49.99 USD",
  },
  3: {
    tier: 3,
    constantName: "POLAR_TIER_3_CHECKOUT_URL",
    url: POLAR_TIER_3_CHECKOUT_URL,
    name: "Complete Family Care System",
    priceDisplay: "$99.99",
    priceWithCurrency: "$99.99 USD (provisional)",
  },
};

export const EMAIL_SIGNUP_ENDPOINT = "ADD_EMAIL_INTEGRATION_ENDPOINT_HERE";

export interface SocialLinkItem {
  id: "youtube" | "x" | "instagram" | "facebook" | "tiktok" | "threads";
  label: string;
  handle: string;
  url: string;
}

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: "youtube",
    label: "YouTube",
    handle: "@kinsembly",
    url: "https://www.youtube.com/@kinsembly",
  },
  {
    id: "x",
    label: "X",
    handle: "@Kinsembly",
    url: "https://x.com/Kinsembly",
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@kinsembly",
    url: "https://www.instagram.com/kinsembly/",
  },
  {
    id: "threads",
    label: "Threads",
    handle: "@kinsembly",
    url: "https://www.threads.com/@kinsembly",
  },
  {
    id: "facebook",
    label: "Facebook",
    handle: "Kinsembly",
    url: "https://www.facebook.com/Kinsembly/",
  },
  {
    id: "tiktok",
    label: "TikTok",
    handle: "@kinsembly",
    url: "https://www.tiktok.com/@kinsembly",
  },
];

export const BRAND_CONFIG = {
  /** Official brand name for normal text references. */
  name: "Kinsembly",
  /** Uppercase wordmark styling for headers, footers, and brand marks. */
  wordmark: "KINSEMBLY",
  /** Official brand tagline. */
  tagline: "Care works better together.",
  /** Short brand description used in footer and brand summaries. */
  description:
    "Kinsembly helps adult children caring for aging parents make responsibilities visible, ask siblings for meaningful help, and build a more manageable family care arrangement.",
  /** Replace with your registered domain (e.g., kinsembly.com). */
  domain: "ADD_YOUR_DOMAIN_HERE",
  /** Replace with your customer support email address. */
  supportEmail: "ADD_SUPPORT_EMAIL_HERE",
  /** Set to false or replace with a custom logo image path when ready. */
  logoMarkEnabled: true,
  logoImageSrc: "" as string,
  copyrightHolder: "Kinsembly",
  independenceNotice:
    "Kinsembly is an independent educational publishing brand. Not affiliated with any government agency, healthcare provider, or legal service.",
};

export const FOUNDER_CONFIG = {
  name: "Emmanuel Tuyishimire",
  role: "Founder",
  linkedInUrl: "https://www.linkedin.com/in/emmanueltuyishimire/",
};

export const PRODUCT_CONFIG = {
  name: "Caregiver Relief Starter Kit",
  priceDisplay: "$29.99",
  priceWithCurrency: "$29.99 USD",
  numericPrice: 29.99,
  currency: "USD",
  purchaseType: "One-time digital purchase",
  deliverables: [
    "Printable and fillable PDF workbook",
    "Editable DOCX Scripts and Sendables Pack",
  ],
  deliveryNote:
    "Delivery setup placeholder: Configure your exact Polar file-download link and confirmation email details here before launch.",
};

export const PREVIEW_IMAGES = {
  heroLifestyle: "/src/assets/images/kinsembly_hero_planning_1797890956434.jpg",
  lifestyleParentHome:
    "/src/assets/images/kinsembly_with_parent_1797890957097.jpg",
  lifestyleSiblings:
    "/src/assets/images/kinsembly_sibling_talk_1797890958177.jpg",
  tier1Bundle: "/src/assets/images/tier1_workbook_bundle_1797844211380.jpg",
  tier2Bundle: "/src/assets/images/tier2_coordination_bundle_1797844210048.jpg",
  tier3Bundle: "/src/assets/images/tier3_complete_bundle_1797844213009.jpg",
  heroMockup: "/src/assets/images/hero_kit_mockup_1797843487875.jpg",
  workbookCover: "/src/assets/images/preview_workbook_cover_1797843488323.jpg",
  workloadMap: "/src/assets/images/preview_workload_map_1797843488852.jpg",
  conversationPlanner:
    "/src/assets/images/preview_conversation_planner_1797843489114.jpg",
  scriptDocument: "/src/assets/images/preview_script_document_1797843489391.jpg",
};

const TIER_PLACEHOLDERS: Record<TierId, string> = {
  1: "ADD_TIER_1_POLAR_CHECKOUT_URL_HERE",
  2: "ADD_TIER_2_POLAR_CHECKOUT_URL_HERE",
  3: "ADD_TIER_3_POLAR_CHECKOUT_URL_HERE",
};

/** Returns true only when a real HTTPS/HTTP checkout URL is configured for the given tier. */
export function isTierCheckoutConfigured(tier: TierId): boolean {
  const value = TIER_CHECKOUT_CONFIG[tier].url.trim();
  if (!value || value === TIER_PLACEHOLDERS[tier]) {
    return false;
  }
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

/** Returns true only when a real email integration endpoint is configured. */
export function isEmailIntegrationConfigured(): boolean {
  const value = EMAIL_SIGNUP_ENDPOINT.trim();
  if (!value || value === "ADD_EMAIL_INTEGRATION_ENDPOINT_HERE") {
    return false;
  }
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export type PolicyKey =
  | "privacy"
  | "terms"
  | "refund"
  | "disclaimer"
  | "contact";

export interface PolicyPlaceholder {
  key: PolicyKey;
  title: string;
  summary: string;
  sections: { heading: string; body: string }[];
}

export const POLICY_PLACEHOLDERS: Record<PolicyKey, PolicyPlaceholder> = {
  privacy: {
    key: "privacy",
    title: "Privacy Policy (Placeholder)",
    summary:
      "Replace this placeholder with your finalized Privacy Policy before launch.",
    sections: [
      {
        heading: "Information Collected",
        body: "This validation landing page does not collect medical records, government identification numbers, passwords, or payment card details. Any future purchases are handled directly by Polar.",
      },
      {
        heading: "Optional Email Signup",
        body: "If you choose to connect an email service for the Family Care Workload Audit, document here what data is stored, which email provider processes it, and how visitors can unsubscribe at any time.",
      },
      {
        heading: "Cookies & Analytics",
        body: "Document any privacy-conscious analytics or essential cookies you enable prior to launch, along with applicable regional rights for international visitors.",
      },
    ],
  },
  terms: {
    key: "terms",
    title: "Terms of Use (Placeholder)",
    summary:
      "Replace this placeholder with your finalized Terms of Use before launch.",
    sections: [
      {
        heading: "License for Personal Use",
        body: "Specify the license granted to Kinsembly buyers of the Caregiver Relief Starter Kit (for example, personal family use only, no resale or redistribution of editable templates).",
      },
      {
        heading: "Educational Purpose",
        body: "Kinsembly materials are provided strictly for personal organization and communication planning. Buyers remain responsible for decisions affecting their family and care arrangements.",
      },
      {
        heading: "Governing Terms",
        body: "Add your Kinsembly legal entity details, jurisdiction, and contact details before publishing publicly.",
      },
    ],
  },
  refund: {
    key: "refund",
    title: "Refund Policy (Placeholder)",
    summary:
      "Replace this placeholder with your finalized digital product refund policy before launch.",
    sections: [
      {
        heading: "Digital Downloads",
        body: "State clearly whether digital purchases are final sale or covered by a specific refund window, and confirm alignment with Polar's merchant-of-record policies and applicable consumer laws.",
      },
      {
        heading: "Duplicate Orders or File Issues",
        body: "Outline how buyers can contact you if they experience difficulty downloading or opening the PDF or DOCX files.",
      },
    ],
  },
  disclaimer: {
    key: "disclaimer",
    title: "Educational Disclaimer (Placeholder)",
    summary:
      "Important notice about the scope and limits of Kinsembly resources.",
    sections: [
      {
        heading: "Not Medical, Legal, or Financial Advice",
        body: "Kinsembly products are practical educational and organizational resources. They do not provide medical treatment, clinical guidance, legal counsel, financial planning, tax guidance, or government benefit determinations.",
      },
      {
        heading: "No Guarantee of Family Cooperation",
        body: "Using these worksheets and scripts cannot force siblings or other relatives to contribute or guarantee resolution of family disagreements. The kit is designed to remain useful even when relatives choose not to help.",
      },
      {
        heading: "Independent Brand",
        body: BRAND_CONFIG.independenceNotice,
      },
    ],
  },
  contact: {
    key: "contact",
    title: "Contact Kinsembly",
    summary:
      "Official Kinsembly channels and customer support contact details.",
    sections: [
      {
        heading: "Support Email",
        body: `Placeholder value: ${BRAND_CONFIG.supportEmail}. Update supportEmail in src/config/siteConfig.ts to display your active Kinsembly support inbox.`,
      },
      {
        heading: "Response Time & Scope",
        body: "Specify your expected reply window (for example, 1–2 business days) and remind visitors never to send sensitive medical records, passwords, or financial credentials by email.",
      },
    ],
  },
};
