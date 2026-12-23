import { useMemo, useState, type FormEvent } from "react";
import { AlertCircle, Check, Copy, Plus, Trash2 } from "lucide-react";
import { ToolShell } from "../../components/tools/ToolShell";
import { getToolBySlug } from "../../data/toolsRegistry";
import {
  DEFAULT_COMMITMENTS,
  analyzeCommitments,
  buildCommitmentFollowUpMessage,
  formatCommitmentsReport,
  type CommitmentStatus,
  type FamilyCommitment,
} from "../logic/commitmentTracker";
import { copyToClipboard, useLocalStorageState } from "../utils/exportUtils";
import { localIsoDate } from "../utils/dates";

export function CommitmentTrackerTool() {
  const tool = getToolBySlug("family-commitment-tracker")!;
  const [items, setItems, resetItems] = useLocalStorageState<FamilyCommitment[]>(
    "kinsembly:tool:commitments",
    DEFAULT_COMMITMENTS
  );

  const [task, setTask] = useState("");
  const [owner, setOwner] = useState("");
  const [deadline, setDeadline] = useState(() => localIsoDate());
  const [backupContact, setBackupContact] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const analysis = useMemo(() => analyzeCommitments(items), [items]);
  const reportText = useMemo(
    () => formatCommitmentsReport(items, analysis),
    [items, analysis]
  );

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!task.trim()) {
      setError("Please describe the agreed task or commitment.");
      return;
    }
    setItems((prev) => [
      ...prev,
      {
        id: `cm-${Date.now()}`,
        task: task.trim(),
        owner: owner.trim(),
        deadline,
        status: "pending",
        backupContact: backupContact.trim() || "Unassigned",
      },
    ]);
    setTask("");
    setOwner("");
    setBackupContact("");
  };

  const handleCopyTemplate = async (item: FamilyCommitment) => {
    const msg = buildCommitmentFollowUpMessage(item);
    const ok = await copyToClipboard(msg);
    if (ok) {
      setCopiedId(item.id);
      window.setTimeout(() => setCopiedId(null), 2000);
    }
  };

  return (
    <ToolShell
      tool={tool}
      exportText={reportText}
      exportFilename="kinsembly-commitment-tracker.txt"
      onReset={resetItems}
      assumptions={[
        "Flags overdue tasks automatically by comparing each deadline against today's local browser date.",
        "Highlights commitments with missing owners so gaps are caught before they fall back on you silently.",
      ]}
    >
      {/* Status Cards */}
      <div className="grid gap-4 sm:grid-cols-4 print-panel">
        <div className="rounded-xl border border-[#d6b3b3] bg-[#faf2f2] p-4">
          <p className="text-xs font-semibold text-[#6b2626] uppercase">Overdue / Missed</p>
          <p className="mt-1 font-display text-3xl font-medium text-[#6b2626] tabular-nums">
            {analysis.overdue.length}
          </p>
        </div>
        <div className="rounded-xl border border-[var(--color-warn-border)] bg-[var(--color-warn-bg)] p-4">
          <p className="text-xs font-semibold text-[var(--color-warn-ink)] uppercase">Missing Owner</p>
          <p className="mt-1 font-display text-3xl font-medium text-[var(--color-warn-ink)] tabular-nums">
            {analysis.missingOwner.length}
          </p>
        </div>
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
          <p className="text-xs font-semibold text-[var(--color-ink-muted)] uppercase">Due Within 7 Days</p>
          <p className="mt-1 font-display text-3xl font-medium text-[var(--color-navy)] tabular-nums">
            {analysis.upcomingSoon.length}
          </p>
        </div>
        <div className="rounded-xl border border-[var(--color-accent)]/30 bg-[var(--color-surface-sage)] p-4">
          <p className="text-xs font-semibold text-[var(--color-accent)] uppercase">Completed</p>
          <p className="mt-1 font-display text-3xl font-medium text-[var(--color-accent)] tabular-nums">
            {analysis.completed.length}
          </p>
        </div>
      </div>

      {/* Add Commitment Form */}
      <form
        onSubmit={handleAdd}
        noValidate
        className="mt-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial no-print"
      >
        <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
          Record a family commitment
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <label htmlFor="ct-task" className="block text-xs font-semibold text-[var(--color-navy)]">
              Task
            </label>
            <input
              id="ct-task"
              type="text"
              value={task}
              onChange={(e) => setTask(e.target.value)}
              placeholder="e.g., Schedule eye exam"
              className="mt-1 min-h-[40px] w-full rounded border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm"
            />
          </div>
          <div>
            <label htmlFor="ct-owner" className="block text-xs font-semibold text-[var(--color-navy)]">
              Responsible person
            </label>
            <input
              id="ct-owner"
              type="text"
              value={owner}
              onChange={(e) => setOwner(e.target.value)}
              placeholder="Leave blank if missing"
              className="mt-1 min-h-[40px] w-full rounded border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm"
            />
          </div>
          <div>
            <label htmlFor="ct-date" className="block text-xs font-semibold text-[var(--color-navy)]">
              Deadline
            </label>
            <input
              id="ct-date"
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="mt-1 min-h-[40px] w-full rounded border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm"
            />
          </div>
          <div>
            <label htmlFor="ct-backup" className="block text-xs font-semibold text-[var(--color-navy)]">
              Backup contact
            </label>
            <input
              id="ct-backup"
              type="text"
              value={backupContact}
              onChange={(e) => setBackupContact(e.target.value)}
              placeholder="e.g., Sibling B"
              className="mt-1 min-h-[40px] w-full rounded border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm"
            />
          </div>
        </div>
        {error ? (
          <div role="alert" className="mt-3 flex items-center gap-1.5 text-xs text-[#6b2626]">
            <AlertCircle className="h-4 w-4" aria-hidden="true" />
            <span>{error}</span>
          </div>
        ) : null}
        <button
          type="submit"
          className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-white cursor-pointer"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Add Commitment</span>
        </button>
      </form>

      {/* Commitments Table / Cards */}
      <div className="mt-6 space-y-4 print-panel">
        {items.length === 0 ? (
          <p className="mt-3 text-sm text-[var(--color-ink-secondary)]">
            No commitments yet. Add one thing someone has agreed to do.
          </p>
        ) : null}
        {items.map((item) => {
          const today = localIsoDate();
          const isOverdue =
            item.status !== "completed" &&
            (item.status === "missed" || (Boolean(item.deadline) && item.deadline < today));
          const isMissingOwner = !item.owner.trim();

          return (
            <div
              key={item.id}
              className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-editorial"
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-semibold text-[var(--color-navy)]">
                      {item.task}
                    </h3>
                    {isOverdue ? (
                      <span className="rounded bg-[#faf2f2] px-2 py-0.5 text-[11px] font-semibold text-[#6b2626]">
                        Overdue
                      </span>
                    ) : null}
                    {isMissingOwner ? (
                      <span className="rounded bg-[var(--color-warn-bg)] px-2 py-0.5 text-[11px] font-semibold text-[var(--color-warn-ink)]">
                        Missing Owner
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-1 text-xs text-[var(--color-ink-secondary)]">
                    Owner: <strong>{item.owner || "Unassigned"}</strong> · Deadline:{" "}
                    <span className="tabular-nums">{item.deadline || "None"}</span> · Backup:{" "}
                    {item.backupContact}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 no-print">
                  <select
                    aria-label={`Status for ${item.task}`}
                    value={item.status}
                    onChange={(e) =>
                      setItems((prev) =>
                        prev.map((x) =>
                          x.id === item.id
                            ? { ...x, status: e.target.value as CommitmentStatus }
                            : x
                        )
                      )
                    }
                    className="min-h-[36px] rounded border border-[var(--color-border)] bg-[var(--color-canvas)] px-2.5 text-xs text-[var(--color-navy)]"
                  >
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="completed">Completed</option>
                    <option value="missed">Missed / Overdue</option>
                  </select>

                  <button
                    type="button"
                    onClick={() => handleCopyTemplate(item)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-xs font-semibold text-[var(--color-navy)] hover:border-[var(--color-accent)] cursor-pointer"
                  >
                    {copiedId === item.id ? (
                      <Check className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span>{copiedId === item.id ? "Copied Follow-Up" : "Copy Follow-Up"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setItems((prev) => prev.filter((x) => x.id !== item.id))}
                    aria-label={`Delete ${item.task}`}
                    className="rounded p-2 text-[var(--color-ink-muted)] hover:text-[#6b2626] cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </ToolShell>
  );
}
