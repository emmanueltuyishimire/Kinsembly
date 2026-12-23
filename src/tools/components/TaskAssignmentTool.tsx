import { useMemo, useState, type FormEvent } from "react";
import { AlertCircle, Plus, Trash2 } from "lucide-react";
import { ToolShell } from "../../components/tools/ToolShell";
import { getToolBySlug } from "../../data/toolsRegistry";
import {
  DEFAULT_HELPERS,
  DEFAULT_UNASSIGNED_TASKS,
  formatTaskAssignmentReport,
  generateTaskAllocations,
  type HelperProfile,
  type UnassignedTaskInput,
  type WillingnessLevel,
} from "../logic/taskAssignment";
import { useLocalStorageState } from "../utils/exportUtils";

export function TaskAssignmentTool() {
  const tool = getToolBySlug("caregiving-task-assignment")!;
  const [helpers, setHelpers, resetHelpers] = useLocalStorageState<HelperProfile[]>(
    "kinsembly:tool:ta-helpers",
    DEFAULT_HELPERS
  );
  const [tasks, setTasks, resetTasks] = useLocalStorageState<UnassignedTaskInput[]>(
    "kinsembly:tool:ta-tasks",
    DEFAULT_UNASSIGNED_TASKS
  );

  const [hName, setHName] = useState("");
  const [hAvail, setHAvail] = useState("3");
  const [hLocal, setHLocal] = useState(false);
  const [hWill, setHWill] = useState<WillingnessLevel>("moderate");
  const [helperError, setHelperError] = useState<string | null>(null);

  const [tTitle, setTTitle] = useState("");
  const [tHours, setTHours] = useState("1.5");
  const [tDeadline, setTDeadline] = useState("Weekly by Friday");
  const [tLocal, setTLocal] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const allocations = useMemo(
    () => generateTaskAllocations(helpers, tasks),
    [helpers, tasks]
  );
  const reportText = useMemo(
    () => formatTaskAssignmentReport(allocations),
    [allocations]
  );

  const addHelper = (e: FormEvent) => {
    e.preventDefault();
    setHelperError(null);
    const avail = Number(hAvail);
    if (!hName.trim()) {
      setHelperError("Please enter a family member name.");
      return;
    }
    if (!Number.isFinite(avail) || avail < 0) {
      setHelperError("Available hours must be 0 or greater.");
      return;
    }
    setHelpers((prev) => [
      ...prev,
      {
        id: `h-${Date.now()}`,
        name: hName.trim(),
        isLocal: hLocal,
        availableHoursPerWeek: avail,
        willingness: hWill,
        skills: "",
      },
    ]);
    setHName("");
  };

  const addTask = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!tTitle.trim()) {
      setError("Please enter a task title.");
      return;
    }
    const hrs = Number(tHours);
    if (!Number.isFinite(hrs) || hrs <= 0) {
      setError("Hours per week must be greater than 0.");
      return;
    }
    setTasks((prev) => [
      ...prev,
      {
        id: `ta-${Date.now()}`,
        title: tTitle.trim(),
        hoursPerWeek: hrs,
        deadline: tDeadline.trim() || "Weekly",
        requiresLocal: tLocal,
      },
    ]);
    setTTitle("");
  };

  return (
    <ToolShell
      tool={tool}
      exportText={reportText}
      exportFilename="kinsembly-suggested-assignments.txt"
      onReset={() => {
        resetHelpers();
        resetTasks();
      }}
      assumptions={[
        "Matches local-only tasks to local family members and prioritizes helpers with available hours and higher stated willingness.",
        "All suggested assignments are conversation drafts—never binding—and require explicit family agreement.",
      ]}
    >
      <div className="mb-6 rounded-xl border border-[var(--color-warn-border)] bg-[var(--color-warn-bg)] p-4 text-xs leading-relaxed text-[var(--color-warn-ink)]">
        <strong>Agreement notice:</strong> Suggested allocations below are
        starting proposals for family discussion. Every assignment requires
        clear agreement from the person named before relying on it.
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Inputs */}
        <div className="space-y-6 lg:col-span-5 no-print">
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-editorial">
            <h2 className="font-display text-lg font-medium text-[var(--color-navy)]">
              1. Family members ({helpers.length})
            </h2>
            <ul className="mt-3 space-y-2 text-xs">
              {helpers.map((h) => (
                <li
                  key={h.id}
                  className="flex items-center justify-between gap-2 rounded border border-[var(--color-border-subtle)] bg-[var(--color-canvas)] p-2.5"
                >
                  <div>
                    <p className="font-semibold text-[var(--color-navy)]">{h.name}</p>
                    <p className="text-[var(--color-ink-muted)]">
                      {h.isLocal ? "Local" : "Long-distance"} · {h.availableHoursPerWeek} hrs/wk · Willingness: {h.willingness}
                    </p>
                  </div>
                  {helpers.length > 1 ? (
                    <button
                      type="button"
                      onClick={() => setHelpers((prev) => prev.filter((x) => x.id !== h.id))}
                      aria-label={`Remove ${h.name}`}
                      className="p-1 text-[var(--color-ink-muted)] hover:text-[#6b2626] cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  ) : null}
                </li>
              ))}
            </ul>

            <form onSubmit={addHelper} noValidate className="mt-4 space-y-2.5 border-t border-[var(--color-border-subtle)] pt-4">
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={hName}
                  onChange={(e) => setHName(e.target.value)}
                  placeholder="Name (e.g. Sibling C)"
                  aria-label="Helper name"
                  className="min-h-[38px] rounded border border-[var(--color-border)] bg-[var(--color-canvas)] px-2.5 text-xs"
                />
                <input
                  type="number"
                  min={0}
                  step="0.5"
                  value={hAvail}
                  onChange={(e) => setHAvail(e.target.value)}
                  placeholder="Hrs/wk"
                  aria-label="Available hours per week"
                  className="min-h-[38px] rounded border border-[var(--color-border)] bg-[var(--color-canvas)] px-2.5 text-xs tabular-nums"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hLocal}
                    onChange={(e) => setHLocal(e.target.checked)}
                    className="h-4 w-4 accent-[var(--color-accent)]"
                  />
                  <span>Local</span>
                </label>
                <select
                  value={hWill}
                  onChange={(e) => setHWill(e.target.value as WillingnessLevel)}
                  aria-label="Willingness level"
                  className="min-h-[34px] rounded border border-[var(--color-border)] bg-[var(--color-canvas)] px-2 text-xs"
                >
                  <option value="high">High willingness</option>
                  <option value="moderate">Moderate willingness</option>
                  <option value="low">Low willingness</option>
                </select>
                <button
                  type="submit"
                  className="inline-flex min-h-[34px] items-center gap-1 rounded bg-[var(--color-navy)] px-3 text-xs font-semibold text-white cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" /> Add
                </button>
              </div>
              {helperError ? (
                <div role="alert" className="flex items-center gap-1.5 text-xs text-[#6b2626]">
                  <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{helperError}</span>
                </div>
              ) : null}
            </form>
          </div>

          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-editorial">
            <h2 className="font-display text-lg font-medium text-[var(--color-navy)]">
              2. Unassigned tasks ({tasks.length})
            </h2>
            <form onSubmit={addTask} noValidate className="mt-3 space-y-2.5">
              <input
                type="text"
                value={tTitle}
                onChange={(e) => setTTitle(e.target.value)}
                placeholder="Task needing an owner"
                aria-label="Task needing an owner"
                className="min-h-[38px] w-full rounded border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-xs"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  step="0.5"
                  min="0.5"
                  value={tHours}
                  onChange={(e) => setTHours(e.target.value)}
                  aria-label="Weekly hours"
                  className="min-h-[38px] rounded border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-xs tabular-nums"
                />
                <input
                  type="text"
                  value={tDeadline}
                  onChange={(e) => setTDeadline(e.target.value)}
                  placeholder="Deadline / cadence"
                  aria-label="Deadline or cadence"
                  className="min-h-[38px] rounded border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-xs"
                />
              </div>
              <label className="flex items-center gap-2 text-xs text-[var(--color-ink-secondary)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={tLocal}
                  onChange={(e) => setTLocal(e.target.checked)}
                  className="h-4 w-4 accent-[var(--color-accent)]"
                />
                <span>Requires local in-person presence</span>
              </label>
              {error ? (
                <div role="alert" className="flex items-center gap-1.5 text-xs text-[#6b2626]">
                  <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{error}</span>
                </div>
              ) : null}
              <button
                type="submit"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded bg-[var(--color-accent)] px-4 text-xs font-semibold text-white cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" /> Add Task
              </button>
            </form>
          </div>
        </div>

        {/* Output Suggested Allocations */}
        <div className="lg:col-span-7">
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial print-panel">
            <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
              Suggested Task Allocations (Draft)
            </h2>
            {allocations.length === 0 ? (
              <p className="mt-3 text-sm text-[var(--color-ink-secondary)]">
                Add a task that needs an owner to see a proposal.
              </p>
            ) : null}
            <div className="mt-4 space-y-4">
              {allocations.map((alloc) => (
                <div
                  key={alloc.taskId}
                  className="rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-canvas)] p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-semibold text-[var(--color-navy)]">
                        {alloc.taskTitle}
                      </h3>
                      <p className="mt-0.5 text-xs text-[var(--color-ink-muted)] tabular-nums">
                        {alloc.hoursPerWeek} hrs/wk · Target: {alloc.deadline}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setTasks((prev) => prev.filter((x) => x.id !== alloc.taskId))
                      }
                      aria-label={`Remove ${alloc.taskTitle}`}
                      className="p-1 text-[var(--color-ink-muted)] hover:text-[#6b2626] no-print cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                  <div className="mt-3 grid gap-2 border-t border-[var(--color-border-subtle)] pt-3 text-xs sm:grid-cols-2">
                    <p>
                      <span className="text-[var(--color-ink-muted)]">Suggested Owner:</span>{" "}
                      <strong className="text-[var(--color-accent)]">{alloc.primaryOwner}</strong>
                    </p>
                    <p>
                      <span className="text-[var(--color-ink-muted)]">Suggested Backup:</span>{" "}
                      <strong className="text-[var(--color-navy)]">{alloc.backupOwner}</strong>
                    </p>
                  </div>
                  <p className="mt-2 text-xs text-[var(--color-ink-secondary)]">
                    {alloc.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}
