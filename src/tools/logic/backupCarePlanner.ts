export interface BackupResponsibility {
  id: string;
  responsibility: string;
  primaryPerson: string;
  primaryAvailability: string;
  backupPerson: string;
  backupAvailability: string;
  isCritical: boolean;
}

export const DEFAULT_BACKUP_ROWS: BackupResponsibility[] = [
  {
    id: "bk-1",
    responsibility: "Medical appointment transport",
    primaryPerson: "You (Primary)",
    primaryAvailability: "Tue / Thu mornings",
    backupPerson: "Sibling B",
    backupAvailability: "Fridays only (48h notice)",
    isCritical: true,
  },
  {
    id: "bk-2",
    responsibility: "Daily medication check & urgent calls",
    primaryPerson: "You (Primary)",
    primaryAvailability: "Daily",
    backupPerson: "",
    backupAvailability: "Unassigned",
    isCritical: true,
  },
  {
    id: "bk-3",
    responsibility: "Weekly grocery delivery & supplies",
    primaryPerson: "Sibling A (remote)",
    primaryAvailability: "Thursdays online",
    backupPerson: "Auto-recurring order",
    backupAvailability: "Any day",
    isCritical: false,
  },
];

export interface BackupAnalysis {
  uncoveredCount: number;
  criticalUncoveredCount: number;
  coveredCount: number;
}

export function analyzeBackupMatrix(rows: BackupResponsibility[]): BackupAnalysis {
  const missingBackup = (r: BackupResponsibility) =>
    !r.backupPerson.trim() || r.backupPerson.trim().toLowerCase() === "unassigned";

  const uncovered = rows.filter(missingBackup);
  const criticalUncovered = uncovered.filter((r) => r.isCritical);

  return {
    uncoveredCount: uncovered.length,
    criticalUncoveredCount: criticalUncovered.length,
    coveredCount: rows.length - uncovered.length,
  };
}

export function formatBackupReport(rows: BackupResponsibility[]): string {
  return [
    "KINSEMBLY — FAMILY BACKUP CARE MATRIX",
    "--------------------------------------------------",
    ...rows.map(
      (r) =>
        `- ${r.responsibility}${r.isCritical ? " [CRITICAL]" : ""}\n  Primary: ${r.primaryPerson || "Unassigned"} (${r.primaryAvailability})\n  Backup: ${r.backupPerson || "NO BACKUP ASSIGNED"} (${r.backupAvailability})`
    ),
  ].join("\n");
}
