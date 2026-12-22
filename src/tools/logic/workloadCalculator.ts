export type TaskFrequency =
  | "daily"
  | "three_per_week"
  | "twice_per_week"
  | "weekly"
  | "biweekly"
  | "monthly";

export type WorkloadCategory =
  | "Direct Care & Meals"
  | "Appointments & Transport"
  | "Calls & Scheduling"
  | "Paperwork & Billing"
  | "Errands & Household"
  | "Family Updates & Coordination";

export interface WorkloadTaskItem {
  id: string;
  name: string;
  category: WorkloadCategory;
  frequency: TaskFrequency;
  minutesPerOccurrence: number;
  owner: string;
  isInvisible?: boolean;
}

export const FREQUENCY_MULTIPLIERS: Record<TaskFrequency, { label: string; perWeek: number }> = {
  daily: { label: "Daily (7x / week)", perWeek: 7 },
  three_per_week: { label: "3x per week", perWeek: 3 },
  twice_per_week: { label: "2x per week", perWeek: 2 },
  weekly: { label: "Weekly (1x / week)", perWeek: 1 },
  biweekly: { label: "Every 2 weeks", perWeek: 0.5 },
  monthly: { label: "Monthly (~0.23x / week)", perWeek: 12 / 52 },
};

export const WORKLOAD_CATEGORIES: WorkloadCategory[] = [
  "Direct Care & Meals",
  "Appointments & Transport",
  "Calls & Scheduling",
  "Paperwork & Billing",
  "Errands & Household",
  "Family Updates & Coordination",
];

export const DEFAULT_WORKLOAD_TASKS: WorkloadTaskItem[] = [
  {
    id: "w-1",
    name: "Grocery shopping & household supply restock",
    category: "Errands & Household",
    frequency: "weekly",
    minutesPerOccurrence: 90,
    owner: "You (Primary)",
  },
  {
    id: "w-2",
    name: "Medical appointment transport & waiting",
    category: "Appointments & Transport",
    frequency: "biweekly",
    minutesPerOccurrence: 150,
    owner: "You (Primary)",
  },
  {
    id: "w-3",
    name: "Clinic, pharmacy & provider phone calls",
    category: "Calls & Scheduling",
    frequency: "three_per_week",
    minutesPerOccurrence: 25,
    owner: "You (Primary)",
    isInvisible: true,
  },
  {
    id: "w-4",
    name: "Bills, mail sorting & insurance forms",
    category: "Paperwork & Billing",
    frequency: "weekly",
    minutesPerOccurrence: 45,
    owner: "Unassigned",
    isInvisible: true,
  },
];

export const FICTIONAL_WORKLOAD_EXAMPLE: WorkloadTaskItem[] = [
  ...DEFAULT_WORKLOAD_TASKS,
  {
    id: "w-5",
    name: "Preparing & dropping off weekly meals",
    category: "Direct Care & Meals",
    frequency: "twice_per_week",
    minutesPerOccurrence: 75,
    owner: "You (Primary)",
  },
  {
    id: "w-6",
    name: "Sending sibling updates & reminders",
    category: "Family Updates & Coordination",
    frequency: "twice_per_week",
    minutesPerOccurrence: 25,
    owner: "You (Primary)",
    isInvisible: true,
  },
  {
    id: "w-7",
    name: "Sunday afternoon phone check-in",
    category: "Family Updates & Coordination",
    frequency: "weekly",
    minutesPerOccurrence: 30,
    owner: "Sibling A",
  },
  {
    id: "w-8",
    name: "Home yard & seasonal safety upkeep",
    category: "Errands & Household",
    frequency: "monthly",
    minutesPerOccurrence: 180,
    owner: "Unassigned",
  },
];

export interface WorkloadSummary {
  totalWeeklyHours: number;
  totalMonthlyHours: number;
  invisibleWeeklyHours: number;
  invisibleSharePct: number;
  byOwner: {
    owner: string;
    weeklyHours: number;
    monthlyHours: number;
    sharePct: number;
    taskCount: number;
  }[];
  byCategory: {
    category: WorkloadCategory;
    weeklyHours: number;
    sharePct: number;
  }[];
  unassignedTasks: WorkloadTaskItem[];
  unassignedWeeklyHours: number;
}

export function calculateTaskWeeklyHours(task: WorkloadTaskItem): number {
  const mult = FREQUENCY_MULTIPLIERS[task.frequency].perWeek;
  return (Math.max(0, task.minutesPerOccurrence) * mult) / 60;
}

export function computeWorkloadSummary(tasks: WorkloadTaskItem[]): WorkloadSummary {
  let totalWeeklyHours = 0;
  let invisibleWeeklyHours = 0;

  const ownerMap = new Map<string, { weeklyHours: number; taskCount: number }>();
  const categoryMap = new Map<WorkloadCategory, number>();

  for (const cat of WORKLOAD_CATEGORIES) {
    categoryMap.set(cat, 0);
  }

  const unassignedTasks: WorkloadTaskItem[] = [];
  let unassignedWeeklyHours = 0;

  for (const task of tasks) {
    const hrs = calculateTaskWeeklyHours(task);
    totalWeeklyHours += hrs;
    if (task.isInvisible) {
      invisibleWeeklyHours += hrs;
    }

    const ownerName = task.owner.trim() || "Unassigned";
    const prevOwner = ownerMap.get(ownerName) ?? { weeklyHours: 0, taskCount: 0 };
    ownerMap.set(ownerName, {
      weeklyHours: prevOwner.weeklyHours + hrs,
      taskCount: prevOwner.taskCount + 1,
    });

    categoryMap.set(task.category, (categoryMap.get(task.category) ?? 0) + hrs);

    if (ownerName.toLowerCase() === "unassigned") {
      unassignedTasks.push(task);
      unassignedWeeklyHours += hrs;
    }
  }

  const byOwner = Array.from(ownerMap.entries())
    .map(([owner, data]) => ({
      owner,
      weeklyHours: data.weeklyHours,
      monthlyHours: data.weeklyHours * 4.33,
      sharePct: totalWeeklyHours > 0 ? (data.weeklyHours / totalWeeklyHours) * 100 : 0,
      taskCount: data.taskCount,
    }))
    .sort((a, b) => b.weeklyHours - a.weeklyHours);

  const byCategory = Array.from(categoryMap.entries())
    .map(([category, weeklyHours]) => ({
      category,
      weeklyHours,
      sharePct: totalWeeklyHours > 0 ? (weeklyHours / totalWeeklyHours) * 100 : 0,
    }))
    .filter((c) => c.weeklyHours > 0)
    .sort((a, b) => b.weeklyHours - a.weeklyHours);

  return {
    totalWeeklyHours,
    totalMonthlyHours: totalWeeklyHours * 4.33,
    invisibleWeeklyHours,
    invisibleSharePct:
      totalWeeklyHours > 0 ? (invisibleWeeklyHours / totalWeeklyHours) * 100 : 0,
    byOwner,
    byCategory,
    unassignedTasks,
    unassignedWeeklyHours,
  };
}

export function formatWorkloadReport(
  tasks: WorkloadTaskItem[],
  summary: WorkloadSummary
): string {
  const lines: string[] = [
    "KINSEMBLY — FAMILY CARE WORKLOAD SUMMARY",
    "Informal planning snapshot (generated in browser)",
    "--------------------------------------------------",
    `Total estimated weekly hours: ${summary.totalWeeklyHours.toFixed(1)} hrs/week`,
    `Total estimated monthly hours: ${summary.totalMonthlyHours.toFixed(1)} hrs/month`,
    `Invisible coordination & admin: ${summary.invisibleWeeklyHours.toFixed(1)} hrs/week (${summary.invisibleSharePct.toFixed(0)}%)`,
    `Unassigned tasks: ${summary.unassignedTasks.length} (${summary.unassignedWeeklyHours.toFixed(1)} hrs/week)`,
    "",
    "WORKLOAD BY PERSON:",
    ...summary.byOwner.map(
      (o) =>
        `- ${o.owner}: ${o.weeklyHours.toFixed(1)} hrs/wk (${o.sharePct.toFixed(0)}%) · ${o.taskCount} task(s)`
    ),
    "",
    "MOST TIME-CONSUMING CATEGORIES:",
    ...summary.byCategory.map(
      (c) => `- ${c.category}: ${c.weeklyHours.toFixed(1)} hrs/wk (${c.sharePct.toFixed(0)}%)`
    ),
    "",
    "TASK DETAILS:",
    ...tasks.map(
      (t) =>
        `- [${t.owner}] ${t.name} (${t.category}, ${FREQUENCY_MULTIPLIERS[t.frequency].label}, ${t.minutesPerOccurrence} min -> ${calculateTaskWeeklyHours(t).toFixed(2)} hrs/wk)`
    ),
  ];
  return lines.join("\n");
}
