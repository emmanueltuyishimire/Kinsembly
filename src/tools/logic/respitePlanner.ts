import { localIsoDate } from "../utils/dates";
export interface RespiteTask {
  id: string;
  task: string;
  isEssential: boolean;
  assignedHelper: string;
}

export interface RespitePlanInput {
  startDate: string;
  endDate: string;
  helpersSummary: string;
  tasks: RespiteTask[];
}

const plusDays = (n: number) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return localIsoDate(d);
};

export const DEFAULT_RESPITE_INPUT: RespitePlanInput = {
  startDate: plusDays(14),
  endDate: plusDays(17),
  helpersSummary: "Sibling A (Sat-Sun), Neighbor check-in (Fri), Paid companion agency (backup)",
  tasks: [
    {
      id: "rp-1",
      task: "Daily medication reminder & morning safety check",
      isEssential: true,
      assignedHelper: "Sibling A",
    },
    {
      id: "rp-2",
      task: "Friday dinner & fridge check",
      isEssential: true,
      assignedHelper: "",
    },
    {
      id: "rp-3",
      task: "Sunday phone check-in & pharmacy pickup",
      isEssential: false,
      assignedHelper: "Sibling A",
    },
  ],
};

export interface RespiteAnalysis {
  essentialUncovered: RespiteTask[];
  optionalUncovered: RespiteTask[];
  coveredCount: number;
  readyForBreak: boolean;
  checklist: string[];
}

export function analyzeRespitePlan(input: RespitePlanInput): RespiteAnalysis {
  const isUncovered = (t: RespiteTask) =>
    !t.assignedHelper.trim() || t.assignedHelper.trim().toLowerCase() === "unassigned";

  const essentialUncovered = input.tasks.filter((t) => t.isEssential && isUncovered(t));
  const optionalUncovered = input.tasks.filter((t) => !t.isEssential && isUncovered(t));
  const coveredCount = input.tasks.filter((t) => !isUncovered(t)).length;
  const readyForBreak = input.tasks.length > 0 && essentialUncovered.length === 0;

  return {
    essentialUncovered,
    optionalUncovered,
    coveredCount,
    readyForBreak,
    checklist: [
      "Confirm every essential safety & medication task has a named, confirmed person—not a vague maybe.",
      "Write down emergency contacts, parent routine notes, and clinic phone numbers (never passwords or banking PINs).",
      "Confirm helper arrival times and handoff protocol 48 hours before departure.",
      "Notify your parent calmly of who is visiting or calling on each day.",
      "Set a clear check-in window so you only field true urgent matters during your break.",
    ],
  };
}

export function formatRespiteReport(
  input: RespitePlanInput,
  analysis: RespiteAnalysis
): string {
  return [
    "KINSEMBLY — CAREGIVER RESPITE PLAN",
    `Break Window: ${input.startDate} to ${input.endDate}`,
    `Coverage Status: ${analysis.readyForBreak ? "Essential tasks covered" : `COVERAGE GAP: ${analysis.essentialUncovered.length} essential task(s) uncovered`}`,
    "--------------------------------------------------",
    "TASKS & COVERAGE:",
    ...input.tasks.map(
      (t) =>
        `- [${t.isEssential ? "ESSENTIAL" : "Routine"}] ${t.task} -> Helper: ${t.assignedHelper || "UNCOVERED"}`
    ),
    "",
    "HANDOFF CHECKLIST:",
    ...analysis.checklist.map((c) => `[ ] ${c}`),
  ].join("\n");
}
