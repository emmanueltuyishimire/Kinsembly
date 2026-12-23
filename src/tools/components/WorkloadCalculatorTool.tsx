import { useMemo, useState, type FormEvent } from "react";
import { AlertCircle, Plus, Trash2 } from "lucide-react";
import { ToolShell } from "../../components/tools/ToolShell";
import { getToolBySlug } from "../../data/toolsRegistry";
import {
  DEFAULT_WORKLOAD_TASKS,
  FICTIONAL_WORKLOAD_EXAMPLE,
  FREQUENCY_MULTIPLIERS,
  WORKLOAD_CATEGORIES,
  calculateTaskWeeklyHours,
  computeWorkloadSummary,
  formatWorkloadReport,
  type TaskFrequency,
  type WorkloadCategory,
  type WorkloadTaskItem,
} from "../logic/workloadCalculator";
import { useLocalStorageState } from "../utils/exportUtils";
import { trackEvent } from "../../utils/analytics";

export function WorkloadCalculatorTool() {
  const tool = getToolBySlug("caregiver-workload-calculator")!;
  const [tasks, setTasks, resetTasks] = useLocalStorageState<WorkloadTaskItem[]>(
    "kinsembly:tool:workload-tasks",
    DEFAULT_WORKLOAD_TASKS
  );

  const [name, setName] = useState("");
  const [category, setCategory] = useState<WorkloadCategory>("Errands & Household");
  const [frequency, setFrequency] = useState<TaskFrequency>("weekly");
  const [minutes, setMinutes] = useState("60");
  const [owner, setOwner] = useState("You (Primary)");
  const [isInvisible, setIsInvisible] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const summary = useMemo(() => computeWorkloadSummary(tasks), [tasks]);
  const reportText = useMemo(
    () => formatWorkloadReport(tasks, summary),
    [tasks, summary]
  );

  const handleAddTask = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    const trimmed = name.trim();
    const mins = Number(minutes);

    if (!trimmed) {
      setError("Please enter a caregiving task name.");
      return;
    }
    if (!Number.isFinite(mins) || mins <= 0 || mins > 1440) {
      setError("Please enter valid minutes per occurrence between 1 and 1440.");
      return;
    }

    const newItem: WorkloadTaskItem = {
      id: `w-${Date.now()}`,
      name: trimmed,
      category,
      frequency,
      minutesPerOccurrence: mins,
      owner: owner.trim() || "Unassigned",
      isInvisible,
    };

    setTasks((prev) => [...prev, newItem]);
    setName("");
    setMinutes("45");
    setIsInvisible(false);
    trackEvent("tool_interaction", { label: "workload-calculator:add-task" });
  };

  const updateOwner = (id: string, nextOwner: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, owner: nextOwner } : t))
    );
  };

  const updateMinutes = (id: string, nextMinutes: number) => {
    if (!Number.isFinite(nextMinutes) || nextMinutes < 0) return;
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, minutesPerOccurrence: nextMinutes } : t
      )
    );
  };

  const removeTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <ToolShell
      tool={tool}
      exportText={reportText}
      exportFilename="kinsembly-care-workload-report.txt"
      onReset={resetTasks}
      onLoadExample={() => setTasks(FICTIONAL_WORKLOAD_EXAMPLE)}
      assumptions={[
        "Monthly hours multiply weekly hours by 4.33 weeks per month (52 weeks / 12 months).",
        "Tasks marked 'Unassigned' are included in total weekly care hours and flagged separately as uncovered gaps.",
        "Invisible work captures scheduling, calls, paperwork, and sibling updates that relatives often overlook.",
      ]}
    >
      {/* Summary KPI Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 print-panel">
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-editorial">
          <p className="text-xs font-semibold text-[var(--color-ink-muted)] uppercase">
            Total Weekly Hours
          </p>
          <p className="mt-2 font-display text-3xl font-medium text-[var(--color-navy)] tabular-nums">
            {summary.totalWeeklyHours.toFixed(1)} hrs
          </p>
          <p className="mt-1 text-xs text-[var(--color-ink-secondary)] tabular-nums">
            ~{summary.totalMonthlyHours.toFixed(1)} hrs / month
          </p>
        </div>

        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-editorial">
          <p className="text-xs font-semibold text-[var(--color-ink-muted)] uppercase">
            Invisible Admin &amp; Calls
          </p>
          <p className="mt-2 font-display text-3xl font-medium text-[var(--color-accent)] tabular-nums">
            {summary.invisibleWeeklyHours.toFixed(1)} hrs
          </p>
          <p className="mt-1 text-xs text-[var(--color-ink-secondary)] tabular-nums">
            {summary.invisibleSharePct.toFixed(0)}% of weekly load
          </p>
        </div>

        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-editorial">
          <p className="text-xs font-semibold text-[var(--color-ink-muted)] uppercase">
            Unassigned Tasks
          </p>
          <p className="mt-2 font-display text-3xl font-medium text-[var(--color-warn-ink)] tabular-nums">
            {summary.unassignedTasks.length}
          </p>
          <p className="mt-1 text-xs text-[var(--color-ink-secondary)] tabular-nums">
            {summary.unassignedWeeklyHours.toFixed(1)} hrs / week uncovered
          </p>
        </div>

        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-editorial">
          <p className="text-xs font-semibold text-[var(--color-ink-muted)] uppercase">
            Top Time Category
          </p>
          <p className="mt-2 font-display text-lg font-medium text-[var(--color-navy)]">
            {summary.byCategory[0]?.category ?? "None yet"}
          </p>
          <p className="mt-1 text-xs text-[var(--color-ink-secondary)] tabular-nums">
            {summary.byCategory[0]
              ? `${summary.byCategory[0].weeklyHours.toFixed(1)} hrs/wk (${summary.byCategory[0].sharePct.toFixed(0)}%)`
              : "Add tasks below"}
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Add Task Form + Task List */}
        <div className="space-y-6 lg:col-span-7">
          <form
            onSubmit={handleAddTask}
            noValidate
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial no-print"
          >
            <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
              Add a caregiving responsibility
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor="wc-task-name"
                  className="block text-xs font-semibold text-[var(--color-navy)]"
                >
                  Task description
                </label>
                <input
                  id="wc-task-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Pharmacy refills and pickup"
                  className="mt-1.5 min-h-[42px] w-full rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 py-2 text-sm text-[var(--color-navy)]"
                />
              </div>

              <div>
                <label
                  htmlFor="wc-category"
                  className="block text-xs font-semibold text-[var(--color-navy)]"
                >
                  Category
                </label>
                <select
                  id="wc-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as WorkloadCategory)}
                  className="mt-1.5 min-h-[42px] w-full rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 py-2 text-sm text-[var(--color-navy)]"
                >
                  {WORKLOAD_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="wc-frequency"
                  className="block text-xs font-semibold text-[var(--color-navy)]"
                >
                  Frequency
                </label>
                <select
                  id="wc-frequency"
                  value={frequency}
                  onChange={(e) => setFrequency(e.target.value as TaskFrequency)}
                  className="mt-1.5 min-h-[42px] w-full rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 py-2 text-sm text-[var(--color-navy)]"
                >
                  {Object.entries(FREQUENCY_MULTIPLIERS).map(([key, val]) => (
                    <option key={key} value={key}>
                      {val.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="wc-minutes"
                  className="block text-xs font-semibold text-[var(--color-navy)]"
                >
                  Minutes each time
                </label>
                <input
                  id="wc-minutes"
                  type="number"
                  min={1}
                  max={1440}
                  value={minutes}
                  onChange={(e) => setMinutes(e.target.value)}
                  className="mt-1.5 min-h-[42px] w-full rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 py-2 text-sm text-[var(--color-navy)] tabular-nums"
                />
              </div>

              <div>
                <label
                  htmlFor="wc-owner"
                  className="block text-xs font-semibold text-[var(--color-navy)]"
                >
                  Current owner (or Unassigned)
                </label>
                <input
                  id="wc-owner"
                  type="text"
                  value={owner}
                  onChange={(e) => setOwner(e.target.value)}
                  placeholder="You (Primary), Sibling A, or Unassigned"
                  className="mt-1.5 min-h-[42px] w-full rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 py-2 text-sm text-[var(--color-navy)]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="flex items-center gap-2 text-xs text-[var(--color-ink-secondary)] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isInvisible}
                    onChange={(e) => setIsInvisible(e.target.checked)}
                    className="h-4 w-4 accent-[var(--color-accent)]"
                  />
                  <span>
                    Mark as behind-the-scenes / invisible work (calls, admin, coordination)
                  </span>
                </label>
              </div>
            </div>

            {error ? (
              <div
                role="alert"
                className="mt-4 flex items-center gap-2 rounded-md border border-[#d6b3b3] bg-[#faf2f2] p-3 text-xs text-[#6b2626]"
              >
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{error}</span>
              </div>
            ) : null}

            <button
              type="submit"
              className="mt-4 inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[var(--color-accent)] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-accent-hover)] cursor-pointer"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add Task to Workload</span>
            </button>
          </form>

          {/* Editable Task List */}
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial print-panel">
            <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
              Tracked Tasks ({tasks.length})
            </h2>
            {tasks.length === 0 ? (
              <p className="mt-4 text-sm text-[var(--color-ink-secondary)]">
                No tasks added yet. Add a responsibility above or click &ldquo;Load Fictional Example&rdquo;.
              </p>
            ) : (
              <ul className="mt-4 divide-y divide-[var(--color-border-subtle)]">
                {tasks.map((task) => {
                  const wkHours = calculateTaskWeeklyHours(task);
                  const isUnassigned = task.owner.trim().toLowerCase() === "unassigned";
                  return (
                    <li key={task.id} className="py-4 first:pt-0 last:pb-0">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="text-sm font-semibold text-[var(--color-navy)]">
                              {task.name}
                            </p>
                            {task.isInvisible ? (
                              <span className="rounded bg-[var(--color-accent-soft)] px-2 py-0.5 text-[10px] font-semibold text-[var(--color-accent)]">
                                Invisible Admin
                              </span>
                            ) : null}
                            {isUnassigned ? (
                              <span className="rounded border border-[var(--color-warn-border)] bg-[var(--color-warn-bg)] px-2 py-0.5 text-[10px] font-semibold text-[var(--color-warn-ink)]">
                                Unassigned
                              </span>
                            ) : null}
                          </div>
                          <p className="mt-1 text-xs text-[var(--color-ink-muted)]">
                            {task.category} · {FREQUENCY_MULTIPLIERS[task.frequency].label} ·{" "}
                            <span className="font-semibold text-[var(--color-navy)] tabular-nums">
                              {wkHours.toFixed(2)} hrs/wk
                            </span>
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0 no-print">
                          <label className="sr-only" htmlFor={`owner-${task.id}`}>
                            Owner for {task.name}
                          </label>
                          <input
                            id={`owner-${task.id}`}
                            type="text"
                            value={task.owner}
                            onChange={(e) => updateOwner(task.id, e.target.value)}
                            className="min-h-[36px] w-32 rounded border border-[var(--color-border)] bg-[var(--color-canvas)] px-2.5 text-xs text-[var(--color-navy)]"
                          />
                          <label className="sr-only" htmlFor={`mins-${task.id}`}>
                            Minutes for {task.name}
                          </label>
                          <input
                            id={`mins-${task.id}`}
                            type="number"
                            min={1}
                            max={1440}
                            value={task.minutesPerOccurrence}
                            onChange={(e) => updateMinutes(task.id, Number(e.target.value))}
                            className="min-h-[36px] w-16 rounded border border-[var(--color-border)] bg-[var(--color-canvas)] px-2 text-xs text-[var(--color-navy)] tabular-nums"
                          />
                          <span className="text-[11px] text-[var(--color-ink-muted)]">min</span>
                          <button
                            type="button"
                            onClick={() => removeTask(task.id)}
                            aria-label={`Remove ${task.name}`}
                            className="inline-flex h-9 w-9 items-center justify-center rounded border border-[var(--color-border)] text-[var(--color-ink-muted)] hover:border-[#d6b3b3] hover:text-[#6b2626] cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>

        {/* Visual Breakdown */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial print-panel">
            <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
              Time per family member
            </h2>
            <p className="mt-1 text-xs text-[var(--color-ink-muted)]">
              Share of total documented caregiving hours each week.
            </p>
            {summary.byOwner.length === 0 ? (
              <p className="mt-3 text-sm text-[var(--color-ink-secondary)]">
                Add a task to see who is carrying what.
              </p>
            ) : null}
            <div className="mt-5 space-y-4">
              {summary.byOwner.map((item) => (
                <div key={item.owner}>
                  <div className="flex items-baseline justify-between gap-2 text-sm">
                    <span className="font-semibold text-[var(--color-navy)]">
                      {item.owner}
                    </span>
                    <span className="text-xs font-medium text-[var(--color-ink-secondary)] tabular-nums">
                      {item.weeklyHours.toFixed(1)} hrs/wk ({item.sharePct.toFixed(0)}%)
                    </span>
                  </div>
                  <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[var(--color-surface-muted)]">
                    <div
                      className={`h-full rounded-full ${
                        item.owner.toLowerCase() === "unassigned"
                          ? "bg-[var(--color-brass)]"
                          : "bg-[var(--color-accent)]"
                      }`}
                      style={{ width: `${Math.min(100, Math.max(3, item.sharePct))}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial print-panel">
            <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
              Most time-consuming categories
            </h2>
            <div className="mt-5 space-y-3.5">
              {summary.byCategory.map((cat) => (
                <div key={cat.category}>
                  <div className="flex items-baseline justify-between gap-2 text-xs">
                    <span className="font-medium text-[var(--color-navy)]">
                      {cat.category}
                    </span>
                    <span className="font-semibold text-[var(--color-ink-secondary)] tabular-nums">
                      {cat.weeklyHours.toFixed(1)} hrs ({cat.sharePct.toFixed(0)}%)
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[var(--color-surface-muted)]">
                    <div
                      className="h-full rounded-full bg-[var(--color-navy)]"
                      style={{ width: `${Math.min(100, Math.max(3, cat.sharePct))}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}
