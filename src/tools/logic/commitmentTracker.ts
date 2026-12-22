export type CommitmentStatus = "pending" | "confirmed" | "completed" | "missed";

export interface FamilyCommitment {
  id: string;
  task: string;
  owner: string;
  deadline: string; // YYYY-MM-DD
  status: CommitmentStatus;
  backupContact: string;
}

const addDaysIso = (days: number) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
};

export const DEFAULT_COMMITMENTS: FamilyCommitment[] = [
  {
    id: "c-1",
    task: "Book & confirm Mom's physical therapy transport",
    owner: "Sibling A",
    deadline: addDaysIso(-2),
    status: "pending",
    backupContact: "You (Primary)",
  },
  {
    id: "c-2",
    task: "Order weekly groceries & confirm delivery window",
    owner: "Sibling B",
    deadline: addDaysIso(3),
    status: "confirmed",
    backupContact: "Local delivery service",
  },
  {
    id: "c-3",
    task: "Review monthly pharmacy & utility invoices",
    owner: "",
    deadline: addDaysIso(5),
    status: "pending",
    backupContact: "Unassigned",
  },
];

export interface CommitmentAnalysis {
  overdue: FamilyCommitment[];
  missingOwner: FamilyCommitment[];
  upcomingSoon: FamilyCommitment[];
  completed: FamilyCommitment[];
}

export function analyzeCommitments(items: FamilyCommitment[]): CommitmentAnalysis {
  const today = new Date().toISOString().slice(0, 10);
  const in7Days = addDaysIso(7);

  const overdue = items.filter(
    (i) =>
      i.status !== "completed" &&
      (i.status === "missed" || (Boolean(i.deadline) && i.deadline < today))
  );
  const missingOwner = items.filter(
    (i) => !i.owner.trim() || i.owner.trim().toLowerCase() === "unassigned"
  );
  const upcomingSoon = items.filter(
    (i) =>
      i.status !== "completed" &&
      Boolean(i.deadline) &&
      i.deadline >= today &&
      i.deadline <= in7Days
  );
  const completed = items.filter((i) => i.status === "completed");

  return { overdue, missingOwner, upcomingSoon, completed };
}

export function buildCommitmentFollowUpMessage(item: FamilyCommitment): string {
  const owner = item.owner.trim() || "there";
  if (item.status === "missed" || (item.deadline && item.deadline < new Date().toISOString().slice(0, 10))) {
    return `Hi ${owner}, checking in on "${item.task}" which had a target date of ${item.deadline || "this week"}. Are you still able to complete this today, or should we switch to backup (${item.backupContact || "another option"})?`;
  }
  return `Hi ${owner}, quick reminder on "${item.task}" scheduled by ${item.deadline || "this week"}. Please reply once it's set so I know it's covered.`;
}

export function formatCommitmentsReport(
  items: FamilyCommitment[],
  analysis: CommitmentAnalysis
): string {
  return [
    "KINSEMBLY — FAMILY COMMITMENT TRACKER",
    "--------------------------------------------------",
    `Total tracked: ${items.length} | Overdue/Missed: ${analysis.overdue.length} | Missing Owner: ${analysis.missingOwner.length} | Due within 7 days: ${analysis.upcomingSoon.length}`,
    "",
    "COMMITMENTS:",
    ...items.map(
      (i) =>
        `- [${i.status.toUpperCase()}] ${i.task} | Owner: ${i.owner || "MISSING"} | Deadline: ${i.deadline || "None"} | Backup: ${i.backupContact || "None"}`
    ),
  ].join("\n");
}
