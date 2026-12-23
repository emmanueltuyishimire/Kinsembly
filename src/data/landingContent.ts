import { BRAND_CONFIG, PREVIEW_IMAGES } from "../config/siteConfig";

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Free Tools", href: "/tools" },
  { label: "Blog", href: "/blog" },
  { label: "Products", href: "/products" },
  { label: "About", href: "/about" },
];

export const PROBLEM_ITEMS = [
  {
    number: "01",
    title: "You're the person everyone calls when something needs to be done",
    text: "Appointments, prescription refills, urgent updates, and unexpected household issues keep landing on you by default.",
  },
  {
    number: "02",
    title: "Your siblings say they'll help, but commitments often go unfulfilled",
    text: "Vague promises like 'let me know if you need anything' turn into forgotten tasks, missed check-ins, and last-minute cancellations.",
  },
  {
    number: "03",
    title: "You manage tasks nobody else sees",
    text: "Relatives see occasional visits, not the constant phone calls, scheduling, paperwork, and behind-the-scenes coordination filling your week.",
  },
  {
    number: "04",
    title: "Your own work, family and personal time are suffering",
    text: "Your job, household, sleep, and personal commitments are repeatedly interrupted because too much responsibility rests on one person.",
  },
  {
    number: "05",
    title: "Asking for help sometimes creates another argument",
    text: "Bringing up the workload can trigger defensiveness or silence, making it feel easier to keep doing everything yourself.",
  },
  {
    number: "06",
    title: "You don't have a reliable backup arrangement",
    text: "Without clear task ownership and backup contacts, it is unclear who steps in if you get sick or need time away.",
  },
];

export const HOW_KINSEMBLY_HELPS_ITEMS = [
  {
    number: "01",
    title: "Understand your caregiving workload",
    description:
      "Turn scattered weekly tasks, calls, errands, and invisible coordination into clear hours and categories you can review objectively.",
  },
  {
    number: "02",
    title: "Identify unassigned responsibilities",
    description:
      "Spot which recurring tasks have fallen to you by default and which have no agreed owner or backup.",
  },
  {
    number: "03",
    title: "Ask for specific contributions",
    description:
      "Replace broad pleas for help with concrete, time-bound requests tailored to local or long-distance siblings.",
  },
  {
    number: "04",
    title: "Track commitments",
    description:
      "Keep a straightforward written record of who agreed to what, upcoming deadlines, and calm follow-up steps.",
  },
  {
    number: "05",
    title: "Establish realistic boundaries",
    description:
      "Compare caregiving demands against your real capacity so you can define what you can safely continue and what must change.",
  },
  {
    number: "06",
    title: "Prepare backup arrangements",
    description:
      "Plan respite coverage, sick-day backups, and alternative support options before exhaustion or an urgent gap hits.",
  },
];

export const INVISIBLE_WORK_EXAMPLES = [
  "Scheduling medical appointments & arranging transport",
  "Calling clinics, care providers & service companies",
  "Organizing paperwork & insurance correspondence",
  "Arranging groceries, supplies & household errands",
  "Cooking, cleaning, laundry & home maintenance",
  "Coordinating repairs & home safety adjustments",
  "Researching care options & community services",
  "Sending updates & following up with relatives",
  "Tracking unfinished tasks & out-of-pocket costs",
  "Responding to sudden setbacks & urgent calls",
];

export const SOLUTION_PARTS = [
  {
    step: "01",
    keyword: "See It",
    title: "Make invisible caregiving work visible.",
    description:
      "Document both hands-on care and behind-the-scenes planning, calls, paperwork, errands, and coordination so relatives — and you — can see the full weekly reality.",
  },
  {
    step: "02",
    keyword: "Decide",
    title: "Identify your capacity, priorities, and limits.",
    description:
      "Weigh caregiving against your job, household, finances, and health. Separate essential needs from what can be reduced, handed off, or supported from outside the family.",
  },
  {
    step: "03",
    keyword: "Ask",
    title: "Prepare specific requests and neutral conversations.",
    description:
      "Turn broad pleas for help into concrete, time-bound tasks — including options long-distance relatives can own remotely — using calm wording that avoids unnecessary arguments.",
  },
  {
    step: "04",
    keyword: "Hold",
    title: "Respond constructively to missed commitments or refusal.",
    description:
      "Keep a clear written record of who agreed to what, follow up consistently, and protect a realistic personal plan when promises drift or family members refuse to contribute.",
  },
];

export interface IncludedGroup {
  phase: string;
  title: string;
  items: { name: string; description: string }[];
}

export const INCLUDED_GROUPS: IncludedGroup[] = [
  {
    phase: "Phase 1 · See It",
    title: "Make the full load visible",
    items: [
      {
        name: "Caregiving Workload Map",
        description:
          "Record direct care, appointments, logistics, errands, paperwork, and invisible coordination in one view.",
      },
      {
        name: "Capacity Check",
        description:
          "Honestly assess your available time, energy, work demands, personal life, and limits.",
      },
      {
        name: "Shareable Care Workload Summary",
        description:
          "A neutral written snapshot you can share so relatives grasp the real workload without long debates.",
      },
    ],
  },
  {
    phase: "Phase 2 · Decide",
    title: "Sort what needs to change",
    items: [
      {
        name: "Keep / Hand Off / Reduce / Outside Help decision guide",
        description:
          "Structured prompts to decide which responsibilities stay with you and which need another plan.",
      },
      {
        name: "Specific Ask Menu",
        description:
          "Turn open-ended burdens into defined, doable tasks — including practical remote tasks — others can own.",
      },
      {
        name: "Personal Limits Statement",
        description:
          "Put into calm, plain words what you can continue doing safely and sustainably — and what you cannot.",
      },
    ],
  },
  {
    phase: "Phase 3 · Ask",
    title: "Prepare calm, clear requests",
    items: [
      {
        name: "Sibling Profiles",
        description:
          "Consider each relative's distance, schedule, strengths, and past reliability before making requests.",
      },
      {
        name: "Respite Request Planner",
        description:
          "Plan specific breaks, sick-day backups, and time-off coverage rather than waiting until exhaustion hits.",
      },
      {
        name: "Family Conversation Planner",
        description:
          "Structure agendas, key points, and agreed next steps before sensitive sibling or family discussions.",
      },
      {
        name: "Editable Scripts and Sendables Pack",
        description:
          "Ready-to-customize messages, follow-ups, and email templates delivered in editable DOCX format.",
      },
    ],
  },
  {
    phase: "Phase 4 · Hold & Review",
    title: "Stay steady regardless of the response",
    items: [
      {
        name: "Follow-up Checklist and Ask Log",
        description:
          "Keep a written record of what was asked, who agreed to own it, and when agreed dates arrive.",
      },
      {
        name: "Follow-Through Ladder",
        description:
          "A measured sequence for following up calmly when commitments drift or go unanswered.",
      },
      {
        name: "Handling different types of refusal",
        description:
          "Practical frameworks for vague promises, avoidance, silence, criticism, or direct refusal.",
      },
      {
        name: "Sustainable Load Plan",
        description:
          "Rebalance your ongoing commitments so your plan holds even without reliable family participation.",
      },
      {
        name: "30-Day Review",
        description:
          "Check what changed, what held up, and which arrangements need adjusting a month later.",
      },
      {
        name: "Completed practical examples",
        description:
          "Worked-through illustrations showing how the worksheets look when filled in.",
      },
    ],
  },
];

export const DELIVERABLE_FORMATS = [
  {
    format: "01. PDF Workbook",
    title: "Printable and fillable PDF workbook",
    description:
      "Complete it digitally on a computer or tablet, or print the pages you need to fill out by hand.",
  },
  {
    format: "02. DOCX Pack",
    title: "Editable Scripts and Sendables Pack",
    description:
      "Customize wording directly in Word, Google Docs, or compatible editors before sending a message or summary.",
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "First, understand the work you're doing.",
    description:
      "List visible tasks, administrative calls, paperwork, errands, and coordination so nothing stays invisible.",
  },
  {
    step: "02",
    title: "Then, decide what needs to change.",
    description:
      "Compare the workload against your actual capacity and choose what to keep, hand off, reduce, or explore outside support for.",
  },
  {
    step: "03",
    title: "Prepare a clear and specific request.",
    description:
      "Use the planners and editable scripts to ask for defined, complete tasks with clear timeframes.",
  },
  {
    step: "04",
    title: "Follow up on commitments.",
    description:
      "Keep a straightforward written record of agreements and check in calmly without carrying unspoken reminders.",
  },
  {
    step: "05",
    title: "Reassess if help does not come.",
    description:
      "If relatives decline or cancel repeatedly, return to your plan to decide what you can safely and realistically continue doing.",
  },
];

export interface PreviewItem {
  id: string;
  title: string;
  category: string;
  image: string;
  alt: string;
  placeholderCaption: string;
  aspectClass: string;
}

export const PREVIEW_ITEMS: PreviewItem[] = [
  {
    id: "workbook-cover",
    title: "Workbook cover",
    category: "PDF Workbook · Placeholder",
    image: PREVIEW_IMAGES.workbookCover,
    alt: "Illustrative placeholder mockup of a deep slate linen family caregiver workbook cover on pale limestone",
    placeholderCaption:
      "Placeholder visual — replace with the finalized Caregiver Relief Starter Kit PDF cover graphic.",
    aspectClass: "aspect-[3/4]",
  },
  {
    id: "workload-map",
    title: "Example workload map",
    category: "Worksheet · Placeholder",
    image: PREVIEW_IMAGES.workloadMap,
    alt: "Illustrative placeholder mockup of a caregiving workload worksheet beside a pencil and folder",
    placeholderCaption:
      "Placeholder visual — replace with an exported screenshot of the Caregiving Workload Map page.",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "conversation-planner",
    title: "Example conversation-planning worksheet",
    category: "Worksheet · Placeholder",
    image: PREVIEW_IMAGES.conversationPlanner,
    alt: "Illustrative placeholder mockup of sibling conversation-planning worksheets beside a stoneware cup and pen",
    placeholderCaption:
      "Placeholder visual — replace with an exported screenshot of the Family Conversation Planner worksheet.",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "script-document",
    title: "Example script document",
    category: "DOCX Pack · Placeholder",
    image: PREVIEW_IMAGES.scriptDocument,
    alt: "Illustrative placeholder mockup of an editable caregiver communication script document on a laptop beside printed sheets",
    placeholderCaption:
      "Placeholder visual — replace with a screenshot of an editable DOCX script from the Sendables Pack.",
    aspectClass: "aspect-[4/3]",
  },
];

export const WHO_IT_IS_FOR = [
  "The adult child carrying most day-to-day and administrative care for an aging parent.",
  "The sibling struggling to turn vague offers into clear, reliable help.",
  "Someone balancing caregiving with work, family, and personal health who needs realistic limits.",
  "Someone who wants neutral documentation and a steady plan even if relatives refuse to help.",
];

export const WHO_IT_IS_NOT_FOR = [
  "People seeking medical treatment, clinical care instructions, or health diagnoses.",
  "People seeking legal, financial, tax, or government benefit advice.",
  "People expecting a workbook or app that can force family members to cooperate.",
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "who-for",
    question: "Who are these products designed for?",
    answer:
      "They are designed for adult children carrying most of the responsibility for an aging parent while siblings contribute inconsistently, offer vague help, live far away, or refuse to participate. Whether you are balancing work, family, and your own health, the goal is practical clarity — not guilt or blame.",
  },
  {
    id: "siblings-refuse",
    question: "What if my siblings refuse to help?",
    answer:
      "No workbook or coordination system can force unwilling relatives to contribute. Tier 1 helps you document the full workload, make clear specific requests, follow up consistently, and build a realistic personal plan for what you can safely continue doing — and where to explore reducing tasks or outside support — if help does not come.",
  },
  {
    id: "starter-solo",
    question: "Can I use the Starter Kit by myself?",
    answer:
      "Yes. Tier 1 (Caregiver Relief Starter Kit, $29.99 USD) works completely on your own. You do not need siblings to read the workbook, install an app, or agree to a family meeting for it to be useful.",
  },
  {
    id: "tier-differences",
    question: "What is the difference between the three tiers?",
    answer:
      "Tier 1 ($29.99 USD) helps one primary caregiver understand their workload, decide what must change, ask clearly, and set realistic limits. Tier 2 ($49.99 USD, planned) is intended to build on Tier 1 with tools to divide responsibilities, assign ownership, and track commitments across relatives. Tier 3 ($99.99 USD provisional, planned) is intended for ongoing handoffs, contingency planning, and recurring family reviews. Tiers 2 and 3 are still in development and are not completed deliverables yet.",
  },
  {
    id: "files-received",
    question: "What files will I receive?",
    answer:
      "For Tier 1 (Caregiver Relief Starter Kit), the planned deliverables are a printable and fillable PDF workbook plus an editable DOCX Scripts and Sendables Pack. Exact download links and final file lists for Tiers 2 and 3 will be confirmed once development is complete.",
  },
  {
    id: "printable",
    question: "Can I print the materials?",
    answer:
      "Yes — the Tier 1 workbook is planned as a printable and fillable PDF so you can type directly into it on a screen or print the specific worksheets you prefer to fill out on paper.",
  },
  {
    id: "editable-software",
    question: "Are the documents editable, and do I need special software?",
    answer:
      "The Tier 1 communication scripts are planned in standard DOCX format, which opens in Microsoft Word, Google Docs, Apple Pages, or LibreOffice. No special caregiving app or subscription software is required. PDF files open in any standard browser or free PDF reader.",
  },
  {
    id: "medical-legal",
    question: "Are these products medical or legal advice?",
    answer:
      "No. Kinsembly provides independent educational and organizational resources. These resources do not provide medical treatment, clinical guidance, legal counsel, financial planning, tax guidance, or government benefit advice. Consult qualified professionals for those matters.",
  },
  {
    id: "international",
    question: "Can the products be used outside the United States?",
    answer:
      "Yes. The language, worksheets, and scripts are intentionally written for an international English-speaking audience and avoid country-specific agencies or benefit rules. Pricing is displayed in USD; any currency conversion is handled at checkout.",
  },
  {
    id: "delivery",
    question: "How will I receive my purchase?",
    answer:
      BRAND_CONFIG.supportEmail !== "ADD_SUPPORT_EMAIL_HERE"
        ? `Purchases are processed and delivered digitally through Polar. Download instructions and confirmation details are sent after checkout, and you can reach support at ${BRAND_CONFIG.supportEmail}.`
        : "Checkout is not open yet. When it is, purchases will be processed and delivered digitally through Polar, and download instructions and support contact details will be published here.",
  },
  {
    id: "refunds",
    question: "What is your refund policy for digital downloads?",
    answer:
      "Digital-download refund terms are being finalized in alignment with Polar's merchant-of-record policies and applicable consumer protection laws prior to accepting live payments.",
  },
  {
    id: "free-tools",
    question: "Are the tools free, and where does what I type go?",
    answer:
      "The 15 tools are free and need no account. What you type is saved in your own browser and is not sent to a server. Tools open with sample entries so you can see how they work; replace them with your own. Do not enter government ID numbers, passwords, banking details or medical portal logins.",
  },
  {
    id: "where-to-start",
    question: "Where should I start if I am already overwhelmed?",
    answer:
      "Start with one thing. If you cannot explain how much you are doing, use the Workload Calculator. If you already know what you need from a sibling, use the Ask for Help generator. You do not need to finish every tool.",
  },
];

export type ComparisonStatus =
  | "Included"
  | "To be refined"
  | "Planned"
  | "Not included";

export interface PricingTier {
  id: 1 | 2 | 3;
  slug: string;
  tierLabel: string;
  name: string;
  shortCoverTitle: string;
  seoSubtitle: string;
  intendedCustomer: string;
  bundleImage: string;
  bundleAlt: string;
  coverTone: "teal" | "navy" | "slate";
  bundleContentsNote: string;
  price: string;
  currencyNote: string;
  coreOutcome: string;
  availabilityLabel: string;
  isAvailableConcept: boolean;
  popular?: boolean;
  description: string;
  highlightsHeading: string;
  highlights: string[];
  ctaLabel: string;
  footnote: string;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 1,
    slug: "caregiver-relief-starter-kit",
    tierLabel: "Tier 1",
    name: "Caregiver Relief Starter Kit",
    shortCoverTitle: "Relief Starter Kit",
    seoSubtitle: "Family Caregiver Workbook",
    intendedCustomer: "One primary caregiver carrying most of the load",
    bundleImage: PREVIEW_IMAGES.tier1Bundle,
    bundleAlt:
      "Illustrative mockup of the muted-teal Caregiver Relief Starter Kit workbook alongside planning worksheets and pen",
    coverTone: "teal",
    bundleContentsNote: "PDF workbook + editable DOCX scripts",
    price: "$29.99",
    currencyNote: "USD",
    coreOutcome: "UNDERSTAND AND TAKE ACTION",
    availabilityLabel: "PDF + DOCX · checkout not yet open",
    isAvailableConcept: true,
    description:
      "Map your workload, spot invisible responsibilities, decide what needs to change, prepare specific asks, and set realistic boundaries — even on your own.",
    highlightsHeading: "Planned components",
    highlights: [
      "Caregiving Workload Map & Capacity Check",
      "Keep / Hand Off / Reduce / Outside Help guide",
      "Editable DOCX communication scripts & sendables",
      "Follow-Through Ladder & handling refusal",
      "Personal Limits Statement, Sustainable Load Plan & 30-Day Review",
    ],
    ctaLabel: "Get the Starter Kit — $29.99",
    footnote:
      "One-time digital purchase. Works solo — no sibling participation required.",
  },
  {
    id: 2,
    slug: "family-responsibility-coordination-system",
    tierLabel: "Tier 2",
    name: "Family Responsibility Coordination System",
    shortCoverTitle: "Responsibility System",
    seoSubtitle: "Sibling Caregiving Planner",
    intendedCustomer: "Families ready to share and track ownership",
    bundleImage: PREVIEW_IMAGES.tier2Bundle,
    bundleAlt:
      "Illustrative mockup of the deep-navy Family Responsibility Coordination System binder with sage folder and worksheets",
    coverTone: "navy",
    bundleContentsNote: "Intended expansion — in development",
    price: "$49.99",
    currencyNote: "USD",
    coreOutcome: "DIVIDE AND COORDINATE",
    availabilityLabel: "Planned · Scope being finalized",
    isAvailableConcept: false,
    description:
      "Intended to build on Tier 1 with tools to divide responsibilities, assign clear ownership, coordinate long-distance help, and spot uncovered gaps.",
    highlightsHeading: "Planned additions (not yet finalized)",
    highlights: [
      "Intended to include all Tier 1 materials (to be confirmed)",
      "Responsibility mapping & clear task ownership (planned)",
      "Informal family agreement & meeting tools (planned)",
      "Long-distance contribution & gap tracking (planned)",
      "Shared expense-recording templates (planned)",
    ],
    ctaLabel: "View Planned Scope — $49.99",
    footnote:
      "In development: not yet available for purchase until deliverables are finalized.",
  },
  {
    id: 3,
    slug: "complete-family-care-system",
    tierLabel: "Tier 3",
    name: "Complete Family Care System",
    shortCoverTitle: "Complete Care System",
    seoSubtitle: "Family Care Planning Toolkit",
    intendedCustomer: "Families managing ongoing, changing care",
    bundleImage: PREVIEW_IMAGES.tier3Bundle,
    bundleAlt:
      "Illustrative mockup of the three-piece Complete Family Care System workbook collection on cream stone",
    coverTone: "slate",
    bundleContentsNote: "Full coordination system — in development",
    price: "$99.99",
    currencyNote: "USD (Provisional)",
    coreOutcome: "IMPLEMENT AND MAINTAIN",
    availabilityLabel: "Planned · Scope & price provisional",
    isAvailableConcept: false,
    description:
      "Intended for families needing a repeatable long-term system for handoffs, individual sibling plans, backup coverage, and changing care needs.",
    highlightsHeading: "Potential additions (not yet finalized)",
    highlights: [
      "Implementation handbook & individual sibling plans (planned)",
      "Recurring care task, calendar & handoff system (planned)",
      "Backup, contingency & changing-needs review (planned)",
      "Family decision log & difficult conversation playbook (planned)",
      "Resource directory & accountability review process (planned)",
    ],
    ctaLabel: "View Planned Scope — $99.99",
    footnote:
      "In development: provisional pricing and deliverables are not yet finalized or available for purchase.",
  },
];

export const COMPARISON_OVERVIEW_ROWS = [
  {
    label: "Primary outcome",
    tier1: "Understand & communicate",
    tier2: "Divide & coordinate",
    tier3: "Implement & maintain",
  },
  {
    label: "Intended customer",
    tier1: "Primary caregiver starting solo",
    tier2: "Families ready to share tasks",
    tier3: "Families managing ongoing care",
  },
  {
    label: "Availability",
    tier1: "PDF + DOCX · checkout not yet open",
    tier2: "Planned · in development",
    tier3: "Planned · in development",
  },
];

export interface ComparisonRow {
  capability: string;
  tier1: ComparisonStatus;
  tier2: ComparisonStatus;
  tier3: ComparisonStatus;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    capability: "Understand caregiving workload",
    tier1: "Included",
    tier2: "To be refined",
    tier3: "To be refined",
  },
  {
    capability: "Assess personal capacity and limits",
    tier1: "Included",
    tier2: "To be refined",
    tier3: "To be refined",
  },
  {
    capability: "Prepare specific requests for help",
    tier1: "Included",
    tier2: "To be refined",
    tier3: "To be refined",
  },
  {
    capability: "Conversation and communication support",
    tier1: "Included",
    tier2: "To be refined",
    tier3: "To be refined",
  },
  {
    capability: "Handle missed commitments and refusals",
    tier1: "Included",
    tier2: "To be refined",
    tier3: "To be refined",
  },
  {
    capability: "Divide family responsibilities",
    tier1: "Not included",
    tier2: "Planned",
    tier3: "Planned",
  },
  {
    capability: "Assign responsibility ownership",
    tier1: "Not included",
    tier2: "Planned",
    tier3: "Planned",
  },
  {
    capability: "Track tasks and commitments",
    tier1: "Not included",
    tier2: "Planned",
    tier3: "Planned",
  },
  {
    capability: "Coordinate long-distance siblings",
    tier1: "Not included",
    tier2: "Planned",
    tier3: "Planned",
  },
  {
    capability: "Family meeting and decision tools",
    tier1: "Not included",
    tier2: "Planned",
    tier3: "Planned",
  },
  {
    capability: "Ongoing coordination and handoff system",
    tier1: "Not included",
    tier2: "Not included",
    tier3: "Planned",
  },
  {
    capability: "Recurring review and maintenance process",
    tier1: "Not included",
    tier2: "Planned",
    tier3: "Planned",
  },
  {
    capability: "Comprehensive family coordination resources",
    tier1: "Not included",
    tier2: "Not included",
    tier3: "Planned",
  },
];

export const TIER_PROGRESSION = [
  {
    tier: "Tier 1",
    price: "$29.99",
    outcome: "Understand and communicate",
    description:
      "For someone who needs to see how much they are carrying, decide what needs to change, and prepare to ask for support.",
  },
  {
    tier: "Tier 2",
    price: "$49.99",
    outcome: "Divide and coordinate",
    description:
      "For someone who is ready to establish clearer responsibilities and coordinate contributions from family members.",
  },
  {
    tier: "Tier 3",
    price: "$99.99 (Provisional)",
    outcome: "Implement and maintain",
    description:
      "For families who need a more comprehensive and repeatable system for ongoing coordination.",
  },
];

export const TIER_STORIES: Record<1 | 2 | 3, { situation: string; change: string; notYet: string }> = {
  1: {
    situation:
      "You are doing most of your parent's care, you are tired, and you are not sure how to explain the load or what to ask for first.",
    change:
      "You can see the work written down, decide what you can keep doing, and prepare a specific request or limit. It works even if no sibling takes part, and it cannot make anyone say yes.",
    notYet:
      "You already have relatives who agree to take on tasks and mainly need a shared record of who owns what. That is the focus of Tier 2.",
  },
  2: {
    situation:
      "Siblings or relatives have said they will help, but it is unclear who owns what, and promises get lost between messages.",
    change:
      "Planned to put responsibilities, owners, commitments, shared expenses and gaps into one written arrangement the family can check.",
    notYet:
      "You are still working out how much you carry or how to ask. Start with the free tools or Tier 1.",
  },
  3: {
    situation:
      "An arrangement exists, but your parent's needs, people's schedules and availability keep changing, and it falls back on you each time.",
    change:
      "Planned to help you hand off, review and adjust the arrangement over time, with backup cover for when someone cannot do their part.",
    notYet:
      "Responsibilities have not been agreed yet. Start with Tier 1, or with the free tools.",
  },
};
