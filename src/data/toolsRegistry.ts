export type ToolCategory =
  | "Workload & Capacity"
  | "Sibling Coordination"
  | "Communication & Boundaries"
  | "Continuity & Costs";

export interface ToolDefinition {
  id: string;
  slug: string;
  route: string;
  number: string;
  title: string;
  shortTitle: string;
  category: ToolCategory;
  description: string;
  seoTitle: string;
  seoDescription: string;
  timeEstimate: string;
  featuredOnHome?: boolean;
  relatedToolSlugs: string[];
  relatedArticleSlug: string;
  recommendedTierId: 1 | 2 | 3;
}

export const TOOL_CATEGORIES: ToolCategory[] = [
  "Workload & Capacity",
  "Sibling Coordination",
  "Communication & Boundaries",
  "Continuity & Costs",
];

export const TOOLS_REGISTRY: ToolDefinition[] = [
  {
    id: "workload-calculator",
    slug: "caregiver-workload-calculator",
    route: "/tools/caregiver-workload-calculator",
    number: "01",
    title: "Family Care Workload Calculator",
    shortTitle: "Workload Calculator",
    category: "Workload & Capacity",
    description:
      "See how much caregiving work you're handling, including the tasks your family may not realize you're managing.",
    seoTitle: "Family Care Workload Calculator | Free Tool | Kinsembly",
    seoDescription:
      "Calculate weekly and monthly family caregiving hours, see each family member's share, and identify invisible or unassigned tasks.",
    timeEstimate: "5–8 min",
    featuredOnHome: true,
    relatedToolSlugs: [
      "sibling-contribution-comparison",
      "caregiver-capacity-assessment",
      "caregiving-responsibility-decision",
    ],
    relatedArticleSlug: "the-invisible-work-behind-caring-for-an-aging-parent",
    recommendedTierId: 1,
  },
  {
    id: "time-tracker",
    slug: "caregiver-time-tracker",
    route: "/tools/caregiver-time-tracker",
    number: "02",
    title: "Caregiver Time Tracker",
    shortTitle: "Time Tracker",
    category: "Workload & Capacity",
    description:
      "Write down caregiving as it happens, so the calls and errands you forget by Friday still get counted.",
    seoTitle: "Caregiver Time Tracker | Free Tool | Kinsembly",
    seoDescription:
      "Log caregiving activities and review category breakdowns and weekly totals to see where your caregiving hours actually go.",
    timeEstimate: "3–5 min",
    relatedToolSlugs: [
      "caregiver-workload-calculator",
      "caregiver-capacity-assessment",
      "caregiving-schedule-builder",
    ],
    relatedArticleSlug: "the-invisible-work-behind-caring-for-an-aging-parent",
    recommendedTierId: 1,
  },
  {
    id: "capacity-assessment",
    slug: "caregiver-capacity-assessment",
    route: "/tools/caregiver-capacity-assessment",
    number: "03",
    title: "Caregiver Capacity Assessment",
    shortTitle: "Capacity Assessment",
    category: "Workload & Capacity",
    description:
      "Check whether the care you are giving actually fits in your week alongside work, sleep and your own life.",
    seoTitle: "Caregiver Capacity Assessment | Free Tool | Kinsembly",
    seoDescription:
      "Compare your real weekly availability and personal responsibilities against caregiving hours to identify unsustainable gaps.",
    timeEstimate: "4–6 min",
    featuredOnHome: true,
    relatedToolSlugs: [
      "caregiver-workload-calculator",
      "caregiving-responsibility-decision",
      "caregiver-boundary-builder",
    ],
    relatedArticleSlug: "setting-boundaries-while-caring-for-an-aging-parent",
    recommendedTierId: 1,
  },
  {
    id: "sibling-comparison",
    slug: "sibling-contribution-comparison",
    route: "/tools/sibling-contribution-comparison",
    number: "04",
    title: "Sibling Contribution Comparison",
    shortTitle: "Sibling Comparison",
    category: "Sibling Coordination",
    description:
      "Compare how family members contribute through time, responsibilities, and agreed financial support, without assuming everyone has identical availability.",
    seoTitle: "Sibling Contribution Comparison Tool | Free Tool | Kinsembly",
    seoDescription:
      "Compare sibling caregiving tasks, time, availability, and financial contributions side by side without assuming identical roles are required.",
    timeEstimate: "5–8 min",
    featuredOnHome: true,
    relatedToolSlugs: [
      "caregiver-workload-calculator",
      "caregiving-task-assignment",
      "ask-sibling-for-help",
    ],
    relatedArticleSlug: "when-one-sibling-does-almost-everything-for-aging-parents",
    recommendedTierId: 2,
  },
  {
    id: "task-assignment",
    slug: "caregiving-task-assignment",
    route: "/tools/caregiving-task-assignment",
    number: "05",
    title: "Caregiving Task Assignment Generator",
    shortTitle: "Task Assignment",
    category: "Sibling Coordination",
    description:
      "Turn tasks nobody owns into a first proposal of who could take each one, ready for your family to discuss.",
    seoTitle: "Caregiving Task Assignment Generator | Free Tool | Kinsembly",
    seoDescription:
      "Draft suggested caregiving task allocations, owners, deadlines, and backups based on each family member's availability and strengths.",
    timeEstimate: "5–7 min",
    relatedToolSlugs: [
      "sibling-contribution-comparison",
      "family-commitment-tracker",
      "sibling-meeting-planner",
    ],
    relatedArticleSlug: "how-to-divide-caregiving-responsibilities-among-siblings",
    recommendedTierId: 2,
  },
  {
    id: "meeting-planner",
    slug: "sibling-meeting-planner",
    route: "/tools/sibling-meeting-planner",
    number: "06",
    title: "Sibling Meeting Planner",
    shortTitle: "Meeting Planner",
    category: "Sibling Coordination",
    description:
      "Plan a family meeting that ends with names and dates instead of the same argument.",
    seoTitle: "Sibling Meeting Planner | Free Tool | Kinsembly",
    seoDescription:
      "Create a structured, calm family caregiving meeting agenda with clear discussion questions and a post-meeting follow-up checklist.",
    timeEstimate: "4–6 min",
    relatedToolSlugs: [
      "family-conversation-builder",
      "caregiving-task-assignment",
      "family-commitment-tracker",
    ],
    relatedArticleSlug: "why-a-family-group-chat-is-not-a-caregiving-plan",
    recommendedTierId: 2,
  },
  {
    id: "commitment-tracker",
    slug: "family-commitment-tracker",
    route: "/tools/family-commitment-tracker",
    number: "07",
    title: "Family Commitment Tracker",
    shortTitle: "Commitment Tracker",
    category: "Sibling Coordination",
    description:
      "Keep track of who agreed to do what, when it is due, and what still needs attention.",
    seoTitle: "Family Commitment Tracker | Free Tool | Kinsembly",
    seoDescription:
      "Track caregiving commitments across relatives, flag overdue tasks or missing owners, and copy calm follow-up messages.",
    timeEstimate: "4–6 min",
    relatedToolSlugs: [
      "ask-sibling-for-help",
      "sibling-meeting-planner",
      "backup-care-planner",
    ],
    relatedArticleSlug: "what-to-do-when-a-sibling-repeatedly-breaks-promises",
    recommendedTierId: 2,
  },
  {
    id: "ask-sibling-for-help",
    slug: "ask-sibling-for-help",
    route: "/tools/ask-sibling-for-help",
    number: "08",
    title: "Ask Your Sibling for Help Generator",
    shortTitle: "Ask for Help Generator",
    category: "Communication & Boundaries",
    description:
      "Turn a vague request for help into a specific, respectful request with a clear task and deadline.",
    seoTitle: "Ask Your Sibling for Help Generator | Free Tool | Kinsembly",
    seoDescription:
      "Draft specific, time-bound caregiving help messages for siblings in warm, direct, or firm-but-respectful tones.",
    timeEstimate: "2–4 min",
    featuredOnHome: true,
    relatedToolSlugs: [
      "caregiver-boundary-builder",
      "family-conversation-builder",
      "family-commitment-tracker",
    ],
    relatedArticleSlug: "how-to-ask-your-siblings-for-specific-help",
    recommendedTierId: 1,
  },
  {
    id: "boundary-builder",
    slug: "caregiver-boundary-builder",
    route: "/tools/caregiver-boundary-builder",
    number: "09",
    title: "Caregiver Boundary Statement Builder",
    shortTitle: "Boundary Builder",
    category: "Communication & Boundaries",
    description:
      "Put into words what you can keep doing, what you cannot take on, and what needs to happen instead.",
    seoTitle: "Caregiver Boundary Statement Builder | Free Tool | Kinsembly",
    seoDescription:
      "Create clear, respectful caregiver boundary statements defining what you can continue safely and practical alternatives to discuss.",
    timeEstimate: "4–5 min",
    relatedToolSlugs: [
      "caregiver-capacity-assessment",
      "ask-sibling-for-help",
      "family-conversation-builder",
    ],
    relatedArticleSlug: "setting-boundaries-while-caring-for-an-aging-parent",
    recommendedTierId: 1,
  },
  {
    id: "conversation-builder",
    slug: "family-conversation-builder",
    route: "/tools/family-conversation-builder",
    number: "10",
    title: "Difficult Family Conversation Script Builder",
    shortTitle: "Conversation Script Builder",
    category: "Communication & Boundaries",
    description:
      "Prepare for a hard talk with a sibling: how to open, what to ask, and what to say if they push back.",
    seoTitle: "Difficult Family Conversation Script Builder | Free Tool | Kinsembly",
    seoDescription:
      "Build a structured outline for difficult sibling caregiving conversations with calm openings, specific asks, and pushback responses.",
    timeEstimate: "5–7 min",
    relatedToolSlugs: [
      "sibling-meeting-planner",
      "caregiver-boundary-builder",
      "ask-sibling-for-help",
    ],
    relatedArticleSlug: "what-to-do-when-a-sibling-repeatedly-breaks-promises",
    recommendedTierId: 1,
  },
  {
    id: "respite-planner",
    slug: "caregiver-respite-planner",
    route: "/tools/caregiver-respite-planner",
    number: "11",
    title: "Caregiver Respite Planner",
    shortTitle: "Respite Planner",
    category: "Continuity & Costs",
    description:
      "Plan a break by checking who is covering each thing your parent needs while you are away.",
    seoTitle: "Caregiver Respite Planner | Free Tool | Kinsembly",
    seoDescription:
      "Plan a safe caregiver break by mapping essential parent care tasks, helper availability, and uncovered coverage gaps.",
    timeEstimate: "5–7 min",
    featuredOnHome: true,
    relatedToolSlugs: [
      "backup-care-planner",
      "caregiving-schedule-builder",
      "ask-sibling-for-help",
    ],
    relatedArticleSlug: "how-long-distance-siblings-can-contribute-meaningfully",
    recommendedTierId: 3,
  },
  {
    id: "backup-care-planner",
    slug: "backup-care-planner",
    route: "/tools/backup-care-planner",
    number: "12",
    title: "Family Backup Care Planner",
    shortTitle: "Backup Care Planner",
    category: "Continuity & Costs",
    description:
      "Decide who steps in if you or another family member cannot do your part.",
    seoTitle: "Family Backup Care Planner | Free Tool | Kinsembly",
    seoDescription:
      "Create a family backup care matrix showing primary owners, backup contacts, availability, and uncovered caregiving risks.",
    timeEstimate: "5–7 min",
    relatedToolSlugs: [
      "caregiver-respite-planner",
      "caregiving-schedule-builder",
      "family-commitment-tracker",
    ],
    relatedArticleSlug: "why-a-family-group-chat-is-not-a-caregiving-plan",
    recommendedTierId: 3,
  },
  {
    id: "schedule-builder",
    slug: "caregiving-schedule-builder",
    route: "/tools/caregiving-schedule-builder",
    number: "13",
    title: "Sustainable Caregiving Schedule Builder",
    shortTitle: "Schedule Builder",
    category: "Continuity & Costs",
    description:
      "Lay out the week's recurring care so you can see overloaded days, missing backups and who has what.",
    seoTitle: "Sustainable Caregiving Schedule Builder | Free Tool | Kinsembly",
    seoDescription:
      "Build a weekly family caregiving schedule with assigned owners, backup options, and automatic conflict detection.",
    timeEstimate: "5–8 min",
    relatedToolSlugs: [
      "caregiver-time-tracker",
      "backup-care-planner",
      "caregiving-task-assignment",
    ],
    relatedArticleSlug: "how-to-divide-caregiving-responsibilities-among-siblings",
    recommendedTierId: 3,
  },
  {
    id: "expense-calculator",
    slug: "family-care-expense-calculator",
    route: "/tools/family-care-expense-calculator",
    number: "14",
    title: "Family Care Expense Sharing Calculator",
    shortTitle: "Expense Sharing Calculator",
    category: "Continuity & Costs",
    description:
      "Keep a plain record of shared care costs and how they compare with the split your family agreed.",
    seoTitle: "Family Care Expense Sharing Calculator | Free Tool | Kinsembly",
    seoDescription:
      "Calculate total shared family care expenses, individual contributions, and outstanding informally agreed amounts.",
    timeEstimate: "4–6 min",
    relatedToolSlugs: [
      "sibling-contribution-comparison",
      "family-commitment-tracker",
      "sibling-meeting-planner",
    ],
    relatedArticleSlug: "how-long-distance-siblings-can-contribute-meaningfully",
    recommendedTierId: 2,
  },
  {
    id: "responsibility-decision",
    slug: "caregiving-responsibility-decision",
    route: "/tools/caregiving-responsibility-decision",
    number: "15",
    title: "Caregiving Responsibility Decision Tool",
    shortTitle: "Responsibility Decision Tool",
    category: "Workload & Capacity",
    description:
      "Stuck on one task? Work out whether to keep it, hand it over, cut it back or arrange another way.",
    seoTitle: "Caregiving Responsibility Decision Tool | Free Tool | Kinsembly",
    seoDescription:
      "Decide whether to keep, delegate, reduce, or seek outside support for a caregiving responsibility without compromising essential safety.",
    timeEstimate: "3–5 min",
    featuredOnHome: true,
    relatedToolSlugs: [
      "caregiver-capacity-assessment",
      "caregiver-boundary-builder",
      "caregiver-workload-calculator",
    ],
    relatedArticleSlug: "when-one-sibling-does-almost-everything-for-aging-parents",
    recommendedTierId: 1,
  },
];

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  return TOOLS_REGISTRY.find((tool) => tool.slug === slug);
}
