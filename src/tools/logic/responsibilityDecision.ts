export type SafetyCriticality = "essential_safety" | "important_routine" | "optional_preference";
export type SiblingFeasibility = "willing_reliable" | "uncertain_untested" | "unavailable_unreliable";

export interface DecisionInput {
  taskName: string;
  weeklyHours: number;
  criticality: SafetyCriticality;
  withinMyCapacity: boolean;
  canBeRemote: boolean;
  siblingFeasibility: SiblingFeasibility;
  outsideSupportFeasible: boolean;
}

export type DecisionOutcome =
  | "Keep"
  | "Delegate"
  | "Reduce"
  | "Support Through Another Arrangement";

export interface DecisionResult {
  outcome: DecisionOutcome;
  rationale: string;
  safetyConsiderations: string[];
  nextSteps: string[];
}

export const DEFAULT_DECISION_INPUT: DecisionInput = {
  taskName: "Weekly grocery shopping & pantry restocking",
  weeklyHours: 2.0,
  criticality: "important_routine",
  withinMyCapacity: false,
  canBeRemote: true,
  siblingFeasibility: "uncertain_untested",
  outsideSupportFeasible: true,
};

export function evaluateResponsibilityDecision(input: DecisionInput): DecisionResult {
  const safetyConsiderations: string[] = [];

  if (input.criticality === "essential_safety") {
    safetyConsiderations.push(
      "Essential safety or daily health task: do NOT reduce or stop this responsibility without confirmed, reliable alternative coverage in place."
    );
  }

  if (input.siblingFeasibility === "unavailable_unreliable" && input.criticality === "essential_safety") {
    safetyConsiderations.push(
      "Avoid placing time-critical safety coverage on an unreliable family promise; verify backup coverage directly."
    );
  }

  // Never automatically recommend reducing essential care
  if (input.withinMyCapacity && input.siblingFeasibility !== "willing_reliable") {
    return {
      outcome: "Keep",
      rationale:
        "This task fits within your current realistic capacity and avoids the coordination overhead of chasing uncertain help right now.",
      safetyConsiderations,
      nextSteps: [
        "Set a predictable day/time so the task does not spill into unplanned hours.",
        "Document simple instructions in case a backup ever needs to step in.",
        "Revisit this decision if your overall weekly load exceeds your capacity.",
      ],
    };
  }

  if (
    input.siblingFeasibility === "willing_reliable" &&
    (!input.withinMyCapacity || input.canBeRemote)
  ) {
    return {
      outcome: "Delegate",
      rationale:
        "A family member appears available and reliable for this responsibility—especially strong when it can be handled as a complete, self-contained task.",
      safetyConsiderations,
      nextSteps: [
        `Send a specific written request asking them to own "${input.taskName || "this task"}" end-to-end.`,
        "Agree on a clear start date, cadence, and brief confirmation signal.",
        "Keep a fallback note in your Backup Care Planner during the first 2–3 weeks.",
      ],
    };
  }

  if (input.criticality === "optional_preference" && !input.withinMyCapacity) {
    return {
      outcome: "Reduce",
      rationale:
        "Because this responsibility is a helpful preference rather than an essential safety requirement—and exceeds your sustainable capacity—reducing frequency or simplifying it protects your energy for core care.",
      safetyConsiderations,
      nextSteps: [
        "Cut frequency in half (for example, biweekly instead of weekly) or simplify the routine.",
        "Communicate the simpler schedule calmly to your parent and siblings.",
        "Reallocate the recovered hours to rest or essential care.",
      ],
    };
  }

  if (
    !input.withinMyCapacity &&
    (input.outsideSupportFeasible ||
      input.criticality === "essential_safety" ||
      input.siblingFeasibility === "unavailable_unreliable")
  ) {
    return {
      outcome: "Support Through Another Arrangement",
      rationale:
        input.criticality === "essential_safety"
          ? "This responsibility affects essential safety and cannot simply be dropped—nor should it rest solely on an unsustainable personal deficit or unreliable sibling promise. Outside, automated, or community support is the safest path."
          : "Since this task exceeds your sustainable capacity and reliable sibling ownership is uncertain, arranging delivery, automation, community services, or paid help keeps care steady.",
      safetyConsiderations,
      nextSteps: [
        input.canBeRemote
          ? "Check automated or online options (e.g., recurring delivery, auto-pay, pharmacy mail-order) that a remote sibling could also fund or monitor."
          : "Research local community services, volunteer transport, or vetted paid help.",
        "Keep current coverage steady until the new arrangement is tested and verified.",
        "Share the cost or setup work with siblings if appropriate.",
      ],
    };
  }

  return {
    outcome: "Delegate",
    rationale:
      "Testing a specific, time-bound request with a sibling clarifies whether family sharing is realistic before turning to outside arrangements.",
    safetyConsiderations,
    nextSteps: [
      `Define "${input.taskName || "this task"}" clearly with expected weekly hours (~${input.weeklyHours.toFixed(1)} hrs/wk).`,
      "Ask one sibling directly with a firm reply-by date.",
      "If declined or missed, shift immediately to Support Through Another Arrangement.",
    ],
  };
}

export function formatDecisionReport(
  input: DecisionInput,
  result: DecisionResult
): string {
  return [
    "KINSEMBLY — CAREGIVING RESPONSIBILITY DECISION SUMMARY",
    "--------------------------------------------------",
    `Responsibility: ${input.taskName || "Unnamed task"}`,
    `Estimated weekly time: ${input.weeklyHours.toFixed(1)} hrs/wk`,
    `Recommended Direction: ${result.outcome}`,
    `Rationale: ${result.rationale}`,
    "",
    "NEXT STEPS:",
    ...result.nextSteps.map((s) => `- ${s}`),
    ...(result.safetyConsiderations.length > 0
      ? ["", "SAFETY CONSIDERATIONS:", ...result.safetyConsiderations.map((s) => `- ${s}`)]
      : []),
  ].join("\n");
}
