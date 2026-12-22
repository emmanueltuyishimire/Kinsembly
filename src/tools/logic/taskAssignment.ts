export type WillingnessLevel = "high" | "moderate" | "low";

export interface HelperProfile {
  id: string;
  name: string;
  isLocal: boolean;
  availableHoursPerWeek: number;
  willingness: WillingnessLevel;
  skills: string;
}

export interface UnassignedTaskInput {
  id: string;
  title: string;
  hoursPerWeek: number;
  deadline: string;
  requiresLocal: boolean;
}

export interface SuggestedAllocation {
  taskId: string;
  taskTitle: string;
  hoursPerWeek: number;
  deadline: string;
  primaryOwner: string;
  backupOwner: string;
  note: string;
  requiresAgreement: boolean;
}

export const DEFAULT_HELPERS: HelperProfile[] = [
  {
    id: "h-1",
    name: "You (Primary)",
    isLocal: true,
    availableHoursPerWeek: 5,
    willingness: "high",
    skills: "Medical visits, local errands",
  },
  {
    id: "h-2",
    name: "Sibling A",
    isLocal: false,
    availableHoursPerWeek: 3,
    willingness: "moderate",
    skills: "Phone calls, bills, online ordering",
  },
  {
    id: "h-3",
    name: "Sibling B",
    isLocal: true,
    availableHoursPerWeek: 2,
    willingness: "low",
    skills: "Weekend errands, yard maintenance",
  },
];

export const DEFAULT_UNASSIGNED_TASKS: UnassignedTaskInput[] = [
  {
    id: "ta-1",
    title: "Weekly grocery delivery & pantry check",
    hoursPerWeek: 1.5,
    deadline: "Every Thursday",
    requiresLocal: false,
  },
  {
    id: "ta-2",
    title: "Monthly utility & pharmacy billing review",
    hoursPerWeek: 1.0,
    deadline: "1st of each month",
    requiresLocal: false,
  },
  {
    id: "ta-3",
    title: "Saturday morning safety check & home upkeep",
    hoursPerWeek: 2.0,
    deadline: "Saturdays 10 AM",
    requiresLocal: true,
  },
];

export function generateTaskAllocations(
  helpers: HelperProfile[],
  tasks: UnassignedTaskInput[]
): SuggestedAllocation[] {
  const remainingHours = new Map<string, number>();
  for (const h of helpers) {
    remainingHours.set(h.id, Math.max(0, h.availableHoursPerWeek));
  }

  const willingnessScore: Record<WillingnessLevel, number> = {
    high: 3,
    moderate: 2,
    low: 1,
  };

  return tasks.map((task) => {
    const eligible = helpers
      .filter((h) => (!task.requiresLocal || h.isLocal))
      .sort((a, b) => {
        const remA = remainingHours.get(a.id) ?? 0;
        const remB = remainingHours.get(b.id) ?? 0;
        const fitA = (remA >= task.hoursPerWeek ? 10 : 0) + willingnessScore[a.willingness] + remA;
        const fitB = (remB >= task.hoursPerWeek ? 10 : 0) + willingnessScore[b.willingness] + remB;
        return fitB - fitA;
      });

    const primary = eligible[0];
    const backup = eligible[1] ?? helpers.find((h) => h.id !== primary?.id);

    if (primary) {
      remainingHours.set(
        primary.id,
        Math.max(0, (remainingHours.get(primary.id) ?? 0) - task.hoursPerWeek)
      );
    }

    const hasCapacity = primary
      ? (helpers.find((h) => h.id === primary.id)?.availableHoursPerWeek ?? 0) >=
        task.hoursPerWeek
      : false;

    return {
      taskId: task.id,
      taskTitle: task.title,
      hoursPerWeek: task.hoursPerWeek,
      deadline: task.deadline,
      primaryOwner: primary ? primary.name : "No eligible local helper — consider outside support",
      backupOwner: backup ? backup.name : "Needs backup arrangement",
      note: primary
        ? hasCapacity
          ? `Fits within ${primary.name}'s stated availability (${primary.isLocal ? "Local" : "Remote"}).`
          : `Proposed to ${primary.name}, though stated availability is tight—discuss adjustments.`
        : "Requires local presence and no local family member has available capacity.",
      requiresAgreement: true,
    };
  });
}

export function formatTaskAssignmentReport(allocations: SuggestedAllocation[]): string {
  return [
    "KINSEMBLY — PROPOSED CAREGIVING TASK ASSIGNMENTS",
    "IMPORTANT: All suggested assignments are discussion drafts and require explicit family agreement.",
    "--------------------------------------------------",
    ...allocations.map(
      (a) =>
        `- ${a.taskTitle} (${a.hoursPerWeek} hrs/wk | Deadline: ${a.deadline})\n  Suggested Owner: ${a.primaryOwner} | Backup: ${a.backupOwner}\n  Note: ${a.note}`
    ),
  ].join("\n");
}
