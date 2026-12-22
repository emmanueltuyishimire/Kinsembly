export type ProximityType = "local" | "nearby" | "long-distance";

export interface SiblingMember {
  id: string;
  name: string;
  proximity: ProximityType;
  weeklyHoursAvailable: number;
  assignedWeeklyHours: number;
  monthlyFinancialContribution: number;
  keyTasks: string;
}

export interface UnassignedResponsibility {
  id: string;
  task: string;
  estimatedWeeklyHours: number;
  canBeRemote: boolean;
}

export const PROXIMITY_LABELS: Record<ProximityType, string> = {
  local: "Local (< 30 min)",
  nearby: "Nearby (30–90 min)",
  "long-distance": "Long-distance",
};

export const DEFAULT_SIBLINGS: SiblingMember[] = [
  {
    id: "s-1",
    name: "You (Primary)",
    proximity: "local",
    weeklyHoursAvailable: 8,
    assignedWeeklyHours: 13.5,
    monthlyFinancialContribution: 150,
    keyTasks: "Appointments, groceries, clinic calls, pharmacy, check-ins",
  },
  {
    id: "s-2",
    name: "Sibling A",
    proximity: "long-distance",
    weeklyHoursAvailable: 3,
    assignedWeeklyHours: 0.5,
    monthlyFinancialContribution: 0,
    keyTasks: "Sunday phone call",
  },
];

export const DEFAULT_UNASSIGNED: UnassignedResponsibility[] = [
  {
    id: "u-1",
    task: "Monthly insurance & utility paperwork review",
    estimatedWeeklyHours: 1.0,
    canBeRemote: true,
  },
  {
    id: "u-2",
    task: "Backup coverage for Saturday mornings",
    estimatedWeeklyHours: 2.0,
    canBeRemote: false,
  },
];

export const FICTIONAL_SIBLING_EXAMPLE: {
  members: SiblingMember[];
  unassigned: UnassignedResponsibility[];
} = {
  members: [
    {
      id: "ex-1",
      name: "Claire (Primary - Fictional)",
      proximity: "local",
      weeklyHoursAvailable: 8,
      assignedWeeklyHours: 14.0,
      monthlyFinancialContribution: 120,
      keyTasks: "Weekday appointments, meals, pharmacy, urgent calls",
    },
    {
      id: "ex-2",
      name: "David (Fictional)",
      proximity: "nearby",
      weeklyHoursAvailable: 4,
      assignedWeeklyHours: 1.5,
      monthlyFinancialContribution: 100,
      keyTasks: "Occasional Saturday yard errands",
    },
    {
      id: "ex-3",
      name: "Nina (Fictional)",
      proximity: "long-distance",
      weeklyHoursAvailable: 3,
      assignedWeeklyHours: 0.5,
      monthlyFinancialContribution: 200,
      keyTasks: "Weekly parent call, contributes toward cleaning service",
    },
  ],
  unassigned: [
    {
      id: "ex-u1",
      task: "Appointment scheduling & clinic portal follow-ups",
      estimatedWeeklyHours: 1.5,
      canBeRemote: true,
    },
    {
      id: "ex-u2",
      task: "Prescription auto-refill & billing review",
      estimatedWeeklyHours: 0.75,
      canBeRemote: true,
    },
  ],
};

export interface SiblingComparisonResult {
  totalAssignedHours: number;
  totalUnassignedHours: number;
  totalMonthlyFinancial: number;
  membersWithStats: (SiblingMember & {
    timeSharePct: number;
    financialSharePct: number;
    capacityDelta: number;
  })[];
  remoteSuitableUnassigned: UnassignedResponsibility[];
}

export function computeSiblingComparison(
  members: SiblingMember[],
  unassigned: UnassignedResponsibility[]
): SiblingComparisonResult {
  const totalAssignedHours = members.reduce(
    (sum, m) => sum + Math.max(0, m.assignedWeeklyHours),
    0
  );
  const totalUnassignedHours = unassigned.reduce(
    (sum, u) => sum + Math.max(0, u.estimatedWeeklyHours),
    0
  );
  const totalMonthlyFinancial = members.reduce(
    (sum, m) => sum + Math.max(0, m.monthlyFinancialContribution),
    0
  );

  const membersWithStats = members.map((m) => ({
    ...m,
    timeSharePct:
      totalAssignedHours > 0
        ? (Math.max(0, m.assignedWeeklyHours) / totalAssignedHours) * 100
        : 0,
    financialSharePct:
      totalMonthlyFinancial > 0
        ? (Math.max(0, m.monthlyFinancialContribution) / totalMonthlyFinancial) * 100
        : 0,
    capacityDelta: m.weeklyHoursAvailable - m.assignedWeeklyHours,
  }));

  return {
    totalAssignedHours,
    totalUnassignedHours,
    totalMonthlyFinancial,
    membersWithStats,
    remoteSuitableUnassigned: unassigned.filter((u) => u.canBeRemote),
  };
}

export function formatSiblingComparisonReport(
  result: SiblingComparisonResult,
  unassigned: UnassignedResponsibility[]
): string {
  const lines = [
    "KINSEMBLY — SIBLING CONTRIBUTION COMPARISON",
    "Note: Equal contributions are not always identical; aim for transparent, sustainable sharing.",
    "--------------------------------------------------",
    `Total assigned weekly hours: ${result.totalAssignedHours.toFixed(1)} hrs/wk`,
    `Total monthly shared financial contributions: $${result.totalMonthlyFinancial.toFixed(0)}/mo`,
    `Unassigned weekly load: ${result.totalUnassignedHours.toFixed(1)} hrs/wk (${unassigned.length} task(s))`,
    "",
    "FAMILY MEMBERS:",
    ...result.membersWithStats.map(
      (m) =>
        `- ${m.name} (${PROXIMITY_LABELS[m.proximity]}): ${m.assignedWeeklyHours.toFixed(1)} hrs/wk (${m.timeSharePct.toFixed(0)}%) | Available: ${m.weeklyHoursAvailable.toFixed(1)} hrs/wk | Financial: $${m.monthlyFinancialContribution}/mo | Tasks: ${m.keyTasks || "None listed"}`
    ),
    "",
    "UNASSIGNED TASKS:",
    ...(unassigned.length > 0
      ? unassigned.map(
          (u) =>
            `- ${u.task} (~${u.estimatedWeeklyHours.toFixed(1)} hrs/wk) ${u.canBeRemote ? "[Can be handled remotely]" : "[Requires local presence]"}`
        )
      : ["- None listed"]),
  ];
  return lines.join("\n");
}
