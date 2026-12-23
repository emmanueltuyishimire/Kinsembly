import { useMemo, useState, type FormEvent } from "react";
import { AlertCircle, Plus, Trash2 } from "lucide-react";
import { ToolShell } from "../../components/tools/ToolShell";
import { getToolBySlug } from "../../data/toolsRegistry";
import {
  DEFAULT_BACKUP_ROWS,
  analyzeBackupMatrix,
  formatBackupReport,
  type BackupResponsibility,
} from "../logic/backupCarePlanner";
import { useLocalStorageState } from "../utils/exportUtils";

export function BackupCarePlannerTool() {
  const tool = getToolBySlug("backup-care-planner")!;
  const [rows, setRows, resetRows] = useLocalStorageState<BackupResponsibility[]>(
    "kinsembly:tool:backup-care",
    DEFAULT_BACKUP_ROWS
  );

  const [resp, setResp] = useState("");
  const [primary, setPrimary] = useState("You (Primary)");
  const [primaryAvail, setPrimaryAvail] = useState("");
  const [backup, setBackup] = useState("");
  const [backupAvail, setBackupAvail] = useState("");
  const [critical, setCritical] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const analysis = useMemo(() => analyzeBackupMatrix(rows), [rows]);
  const reportText = useMemo(() => formatBackupReport(rows), [rows]);

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!resp.trim()) {
      setError("Please describe the responsibility.");
      return;
    }
    setRows((prev) => [
      ...prev,
      {
        id: `bk-${Date.now()}`,
        responsibility: resp.trim(),
        primaryPerson: primary.trim() || "Unassigned",
        primaryAvailability: primaryAvail.trim() || "Flexible",
        backupPerson: backup.trim(),
        backupAvailability: backupAvail.trim() || "Unassigned",
        isCritical: critical,
      },
    ]);
    setResp("");
    setBackup("");
    setBackupAvail("");
  };

  return (
    <ToolShell
      tool={tool}
      exportText={reportText}
      exportFilename="kinsembly-backup-care-matrix.txt"
      onReset={resetRows}
      assumptions={[
        "Flags any responsibility lacking a named backup person or alternative arrangement as an uncovered contingency gap.",
      ]}
    >
      <div className="grid gap-4 sm:grid-cols-3 print-panel">
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-editorial">
          <p className="text-xs font-semibold text-[var(--color-ink-muted)] uppercase">
            Backed-Up Responsibilities
          </p>
          <p className="mt-1 font-display text-3xl font-medium text-[var(--color-accent)] tabular-nums">
            {analysis.coveredCount} / {rows.length}
          </p>
        </div>
        <div className="rounded-xl border border-[var(--color-warn-border)] bg-[var(--color-warn-bg)] p-5">
          <p className="text-xs font-semibold text-[var(--color-warn-ink)] uppercase">
            Missing Backup
          </p>
          <p className="mt-1 font-display text-3xl font-medium text-[var(--color-warn-ink)] tabular-nums">
            {analysis.uncoveredCount}
          </p>
        </div>
        <div className="rounded-xl border border-[#d6b3b3] bg-[#faf2f2] p-5">
          <p className="text-xs font-semibold text-[#6b2626] uppercase">
            Critical Uncovered Risks
          </p>
          <p className="mt-1 font-display text-3xl font-medium text-[#6b2626] tabular-nums">
            {analysis.criticalUncoveredCount}
          </p>
        </div>
      </div>

      <form
        onSubmit={handleAdd}
        noValidate
        className="mt-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial no-print"
      >
        <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
          Add responsibility to backup matrix
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <input
            type="text"
            value={resp}
            onChange={(e) => setResp(e.target.value)}
            placeholder="Responsibility"
            aria-label="Responsibility"
            className="min-h-[40px] rounded border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm"
          />
          <input
            type="text"
            value={primary}
            onChange={(e) => setPrimary(e.target.value)}
            placeholder="Primary owner"
            aria-label="Primary owner"
            className="min-h-[40px] rounded border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm"
          />
          <input
            type="text"
            value={primaryAvail}
            onChange={(e) => setPrimaryAvail(e.target.value)}
            placeholder="Primary availability"
            aria-label="Primary availability"
            className="min-h-[40px] rounded border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm"
          />
          <input
            type="text"
            value={backup}
            onChange={(e) => setBackup(e.target.value)}
            placeholder="Backup person (blank if none)"
            aria-label="Backup person"
            className="min-h-[40px] rounded border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm"
          />
          <input
            type="text"
            value={backupAvail}
            onChange={(e) => setBackupAvail(e.target.value)}
            placeholder="Backup availability / notice"
            aria-label="Backup availability"
            className="min-h-[40px] rounded border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm"
          />
          <label className="flex items-center gap-2 text-xs text-[var(--color-ink-secondary)] cursor-pointer">
            <input
              type="checkbox"
              checked={critical}
              onChange={(e) => setCritical(e.target.checked)}
              className="h-4 w-4 accent-[var(--color-accent)]"
            />
            <span>Critical / essential task</span>
          </label>
        </div>
        {error ? (
          <div role="alert" className="mt-3 flex items-center gap-1.5 text-xs text-[#6b2626]">
            <AlertCircle className="h-4 w-4" />
            <span>{error}</span>
          </div>
        ) : null}
        <button
          type="submit"
          className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 rounded bg-[var(--color-accent)] px-4 text-sm font-semibold text-white cursor-pointer"
        >
          <Plus className="h-4 w-4" /> Add Row
        </button>
      </form>

      {rows.length === 0 ? (
        <p className="mt-6 text-sm text-[var(--color-ink-secondary)]">
          No responsibilities yet. Add one you would worry about if you were unavailable.
        </p>
      ) : null}
      <div className="mt-6 overflow-x-auto rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-editorial print-panel">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--color-border)] bg-[var(--color-surface-cream)]/60 text-xs font-semibold text-[var(--color-navy)]">
              <th className="px-4 py-3">Responsibility</th>
              <th className="px-4 py-3">Primary Owner</th>
              <th className="px-4 py-3">Backup Contact</th>
              <th className="px-4 py-3 no-print">Remove</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--color-border-subtle)]">
            {rows.map((r) => {
              const missing = !r.backupPerson.trim();
              return (
                <tr key={r.id}>
                  <td className="px-4 py-3.5">
                    <p className="font-semibold text-[var(--color-navy)]">{r.responsibility}</p>
                    {r.isCritical ? (
                      <span className="mt-1 inline-block rounded bg-[var(--color-navy)] px-2 py-0.5 text-[10px] font-semibold text-white">
                        Critical
                      </span>
                    ) : null}
                  </td>
                  <td className="px-4 py-3.5 text-xs text-[var(--color-ink-secondary)]">
                    <p className="font-semibold text-[var(--color-navy)]">{r.primaryPerson}</p>
                    <p>{r.primaryAvailability}</p>
                  </td>
                  <td className="px-4 py-3.5 text-xs">
                    {missing ? (
                      <span className="rounded bg-[#faf2f2] px-2 py-1 font-semibold text-[#6b2626]">
                        Uncovered — No Backup
                      </span>
                    ) : (
                      <div>
                        <p className="font-semibold text-[var(--color-accent)]">
                          {r.backupPerson}
                        </p>
                        <p className="text-[var(--color-ink-muted)]">{r.backupAvailability}</p>
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3.5 no-print">
                    <button
                      type="button"
                      onClick={() => setRows((prev) => prev.filter((x) => x.id !== r.id))}
                      aria-label={`Remove ${r.responsibility}`}
                      className="rounded p-1.5 text-[var(--color-ink-muted)] hover:text-[#6b2626] cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </ToolShell>
  );
}
