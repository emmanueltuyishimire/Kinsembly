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
      "Add caregiving tasks, frequency, duration, and owners to calculate weekly and monthly hours, workload share, unassigned gaps, and top time categories.",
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
      "Log caregiving activities by date, duration, and category to see clear weekly and monthly time distribution reports.",
    seoTitle: "Caregiver Time Tracker | Free Tool | Kinsembly",
    seoDescription:
      "Log daily caregiving activities and review weekly and monthly category breakdowns to see where your caregiving hours actually go.",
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
      "Compare your available hours and life commitments against caregiving demands to uncover capacity gaps and Keep, Share, Reduce, or Support options.",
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
      "Compare family members side by side across tasks, weekly hours, financial contributions, availability, and unassigned responsibilities.",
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
      "Match unassigned caregiving tasks and deadlines with family members' availability, skills, and willingness to draft fair proposals for family agreement.",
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
      "Turn meeting goals, concerns, and unresolved issues into a structured sibling meeting agenda, discussion prompts, and follow-up checklist.",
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
      "Track agreed tasks, owners, deadlines, statuses, and backup contacts to spot overdue items and generate calm follow-up messages.",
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
      "Generate practical, specific requests for sibling help in warm, direct, or firm-but-respectful tones with instant copy and variations.",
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
      "Clarify what you can continue doing, what you cannot absorb, and what must change—then generate calm boundary statements and alternatives.",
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
      "Prepare a step-by-step outline for tough family talks—including openings, grounded concerns, clear requests, responses to pushback, and next steps.",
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
      "Plan time off around essential care tasks, available helpers, and coverage gaps—ensuring safe parent coverage before stepping away.",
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
      "Map primary owners, backup contacts, availability windows, and uncovered tasks into a clear family contingency responsibility matrix.",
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
      "Organize recurring tasks, preferred days, availability, deadlines, and backups into a weekly care schedule while flagging scheduling conflicts.",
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
      "Track shared care expenses, contributors, agreed split percentages, and payments received to clarify informal agreed balances.",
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
      "Evaluate whether a specific caregiving task should be kept, delegated, reduced, or supported through another arrangement—with safety checks.",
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
