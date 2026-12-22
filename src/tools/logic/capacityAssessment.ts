export interface CapacityInput {
  weeklySleepHours: number;
  paidWorkAndCommuteHours: number;
  householdAndFamilyHours: number;
  personalHealthAndRestHours: number;
  currentCaregivingHours: number;
  invisibleAdminHours: number;
}

export const DEFAULT_CAPACITY_INPUT: CapacityInput = {
  weeklySleepHours: 52,
  paidWorkAndCommuteHours: 42,
  householdAndFamilyHours: 24,
  personalHealthAndRestHours: 14,
  currentCaregivingHours: 12,
  invisibleAdminHours: 6,
};

export const FICTIONAL_CAPACITY_EXAMPLE: CapacityInput = {
  weeklySleepHours: 49,
  paidWorkAndCommuteHours: 45,
  householdAndFamilyHours: 28,
  personalHealthAndRestHours: 10,
  currentCaregivingHours: 16,
  invisibleAdminHours: 8,
};

export type CapacityZone = "Sustainable" | "Tight Margin" | "Overextended" | "Critical Deficit";

export interface CapacityResult {
  totalHoursInWeek: number;
  nonCaregivingCommittedHours: number;
  availableForCaregiving: number;
  totalCaregivingLoad: number;
  balanceHours: number;
  zone: CapacityZone;
  actions: {
    keep: string;
    share: string;
    reduce: string;
    support: string;
  };
}

export function evaluateCapacity(input: CapacityInput): CapacityResult {
  const totalHoursInWeek = 168;
  const nonCaregivingCommittedHours =
    Math.max(0, input.weeklySleepHours) +
    Math.max(0, input.paidWorkAndCommuteHours) +
    Math.max(0, input.householdAndFamilyHours) +
    Math.max(0, input.personalHealthAndRestHours);

  const availableForCaregiving = totalHoursInWeek - nonCaregivingCommittedHours;
  const totalCaregivingLoad =
    Math.max(0, input.currentCaregivingHours) + Math.max(0, input.invisibleAdminHours);
  const balanceHours = availableForCaregiving - totalCaregivingLoad;

  let zone: CapacityZone = "Sustainable";
  if (balanceHours < -10) {
    zone = "Critical Deficit";
  } else if (balanceHours < 0) {
    zone = "Overextended";
  } else if (balanceHours <= 6) {
    zone = "Tight Margin";
  }

  return {
    totalHoursInWeek,
    nonCaregivingCommittedHours,
    availableForCaregiving,
    totalCaregivingLoad,
    balanceHours,
    zone,
    actions: {
      keep:
        balanceHours >= 0
          ? "Keep core essential routines that fit cleanly inside your sustainable weekly ceiling."
          : "Identify the 1–2 highest-priority responsibilities only you can handle right now.",
      share: `Target at least ${Math.max(2, Math.ceil(input.invisibleAdminHours)).toFixed(0)} hrs/wk of scheduling, calls, or errands to request specifically from siblings.`,
      reduce:
        balanceHours < 0
          ? "Review non-urgent household extras, overly frequent errands, or duplicated check-ins that can be simplified."
          : "Watch for creeping invisible admin so your margin does not disappear silently.",
      support:
        balanceHours < -5
          ? "Explore outside options (grocery delivery, pharmacy mail-order, meal services, or local respite care) rather than absorbing a deficit indefinitely."
          : "Identify at least one backup contact or delivery service before an unexpected week hits.",
    },
  };
}

export function formatCapacityReport(input: CapacityInput, result: CapacityResult): string {
  return [
    "KINSEMBLY — CAREGIVER CAPACITY ASSESSMENT",
    "Planning estimate only — not a medical, clinical, or psychological assessment.",
    "--------------------------------------------------",
    `Sleep: ${input.weeklySleepHours} hrs/wk`,
    `Paid work & commute: ${input.paidWorkAndCommuteHours} hrs/wk`,
    `Household & family responsibilities: ${input.householdAndFamilyHours} hrs/wk`,
    `Personal health, meals & rest: ${input.personalHealthAndRestHours} hrs/wk`,
    `Realistic weekly caregiving capacity: ${result.availableForCaregiving.toFixed(1)} hrs/wk`,
    `Current caregiving load (hands-on + invisible admin): ${result.totalCaregivingLoad.toFixed(1)} hrs/wk`,
    `Capacity balance: ${result.balanceHours >= 0 ? "+" : ""}${result.balanceHours.toFixed(1)} hrs/wk (${result.zone})`,
    "",
    "SUGGESTED NEXT-STEP DIRECTIONS:",
    `- Keep: ${result.actions.keep}`,
    `- Share: ${result.actions.share}`,
    `- Reduce: ${result.actions.reduce}`,
    `- Arrange Other Support: ${result.actions.support}`,
  ].join("\n");
}
