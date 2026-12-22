export interface MeetingPlannerInput {
  meetingPurpose: string;
  durationMinutes: number;
  attendees: string;
  topConcerns: string[];
  unresolvedIssues: string[];
  desiredOutcomes: string[];
}

export const DEFAULT_MEETING_INPUT: MeetingPlannerInput = {
  meetingPurpose: "Balance weekly parent care tasks and set up reliable weekend backup",
  durationMinutes: 45,
  attendees: "Primary caregiver, Sibling A (remote), Sibling B (nearby)",
  topConcerns: [
    "Invisible phone calls and clinic scheduling falling on one person",
    "No confirmed backup if the primary caregiver gets sick or travels",
  ],
  unresolvedIssues: [
    "Who owns monthly pharmacy & utility bill checks",
    "How weekend respite coverage will work once a month",
  ],
  desiredOutcomes: [
    "Each sibling leaves with 1–2 clearly owned tasks and deadlines",
    "Confirm one written channel for task commitments outside group chat",
  ],
};

export interface GeneratedMeetingPlan {
  agendaItems: { time: string; topic: string; focus: string }[];
  discussionQuestions: string[];
  followUpChecklist: string[];
}

export function buildMeetingPlan(input: MeetingPlannerInput): GeneratedMeetingPlan {
  const total = Math.max(20, input.durationMinutes);
  const openMin = Math.max(5, Math.round(total * 0.15));
  const reviewMin = Math.max(5, Math.round(total * 0.25));
  const solveMin = Math.max(10, Math.round(total * 0.45));
  const closeMin = Math.max(5, total - openMin - reviewMin - solveMin);

  const concernsText =
    input.topConcerns.filter(Boolean).join("; ") || "Current weekly care load";
  const issuesText =
    input.unresolvedIssues.filter(Boolean).join("; ") || "Unassigned tasks and backup";
  const outcomesText =
    input.desiredOutcomes.filter(Boolean).join("; ") || "Clear owners and next check-in date";

  return {
    agendaItems: [
      {
        time: `${openMin} min`,
        topic: "1. Purpose & Ground Rules",
        focus: `Goal: ${input.meetingPurpose || "Align on parent care"}. Keep focus on practical logistics, not past blame.`,
      },
      {
        time: `${reviewMin} min`,
        topic: "2. Current Workload Snapshot",
        focus: `Review visible + invisible care hours and shared concerns: ${concernsText}.`,
      },
      {
        time: `${solveMin} min`,
        topic: "3. Resolve Open Gaps & Assign Ownership",
        focus: `Work through unresolved issues (${issuesText}) and match each task to an owner + backup.`,
      },
      {
        time: `${closeMin} min`,
        topic: "4. Confirm Agreements & Next Review Date",
        focus: `Lock in desired outcomes: ${outcomesText}.`,
      },
    ],
    discussionQuestions: [
      "Looking at the full weekly task list, which 1–2 complete responsibilities fit your actual schedule?",
      "For tasks that require local presence, what can a long-distance sibling own remotely or fund instead?",
      "If the primary owner for a task is sick or traveling, who is the agreed backup?",
      "Where will we record commitments in writing so nothing gets buried in the family group text?",
    ],
    followUpChecklist: [
      "Send a 5-bullet written recap within 24 hours listing each task, owner, deadline, and backup.",
      "Log agreed commitments in the Family Commitment Tracker.",
      "Confirm the date for a brief 20-minute 30-day review call.",
      "If a critical gap remains uncovered, identify outside or paid support options to price out.",
    ],
  };
}

export function formatMeetingPlanReport(
  input: MeetingPlannerInput,
  plan: GeneratedMeetingPlan
): string {
  return [
    "KINSEMBLY — SIBLING MEETING AGENDA & PLAN",
    `Purpose: ${input.meetingPurpose}`,
    `Attendees: ${input.attendees} | Duration: ${input.durationMinutes} min`,
    "--------------------------------------------------",
    "AGENDA:",
    ...plan.agendaItems.map((a) => `- [${a.time}] ${a.topic}: ${a.focus}`),
    "",
    "DISCUSSION QUESTIONS:",
    ...plan.discussionQuestions.map((q) => `- ${q}`),
    "",
    "POST-MEETING FOLLOW-UP CHECKLIST:",
    ...plan.followUpChecklist.map((c) => `[ ] ${c}`),
  ].join("\n");
}
