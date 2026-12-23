import { useMemo, useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Plus, ShieldAlert, Trash2 } from "lucide-react";
import { ToolShell } from "../../components/tools/ToolShell";
import { getToolBySlug } from "../../data/toolsRegistry";
import {
  DEFAULT_RESPITE_INPUT,
  analyzeRespitePlan,
  formatRespiteReport,
  type RespitePlanInput,
} from "../logic/respitePlanner";
import { useLocalStorageState } from "../utils/exportUtils";

export function RespitePlannerTool() {
  const tool = getToolBySlug("caregiver-respite-planner")!;
  const [input, setInput, resetInput] = useLocalStorageState<RespitePlanInput>(
    "kinsembly:tool:respite-planner",
    DEFAULT_RESPITE_INPUT
  );

  const [newTask, setNewTask] = useState("");
  const [newHelper, setNewHelper] = useState("");
  const [newEssential, setNewEssential] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const analysis = useMemo(() => analyzeRespitePlan(input), [input]);
  const reportText = useMemo(
    () => formatRespiteReport(input, analysis),
    [input, analysis]
  );

  const handleAddTask = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!newTask.trim()) {
      setError("Please describe the care task needed while you are away.");
      return;
    }
    setInput((prev) => ({
      ...prev,
      tasks: [
        ...prev.tasks,
        {
          id: `rp-${Date.now()}`,
          task: newTask.trim(),
          isEssential: newEssential,
          assignedHelper: newHelper.trim(),
        },
      ],
    }));
    setNewTask("");
    setNewHelper("");
  };

  return (
    <ToolShell
      tool={tool}
      exportText={reportText}
      exportFilename="kinsembly-respite-plan.txt"
      onReset={resetInput}
      assumptions={[
        "Never recommends stepping away without confirmed coverage for every essential health, medication, and daily safety task.",
      ]}
    >
      {/* Essential Safety Banner */}
      <div
        className={`mb-6 flex items-start gap-3 rounded-xl border p-5 ${
          analysis.readyForBreak
            ? "border-[var(--color-accent)]/35 bg-[var(--color-surface-sage)] text-[var(--color-navy)]"
            : "border-[var(--color-warn-border)] bg-[var(--color-warn-bg)] text-[var(--color-warn-ink)]"
        }`}
      >
        {analysis.readyForBreak ? (
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
        ) : (
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
        )}
        <div>
          <p className="text-sm font-semibold">
            {analysis.readyForBreak
              ? "Essential safety tasks currently have assigned coverage."
              : input.tasks.length === 0
                ? "Add the tasks your parent needs covered before planning a break."
                : `Coverage gap detected: ${analysis.essentialUncovered.length} essential task(s) still need confirmed coverage before taking this break.`}
          </p>
          <p className="mt-1 text-xs leading-relaxed">
            Do not step away for respite until every essential care requirement
            has a confirmed helper, sibling, or vetted paid/community backup.
          </p>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5 no-print">
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial">
            <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
              Break Dates &amp; Helpers
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="rp-start" className="block text-xs font-semibold text-[var(--color-navy)]">
                  Break start date
                </label>
                <input
                  id="rp-start"
                  type="date"
                  value={input.startDate}
                  onChange={(e) => setInput({ ...input, startDate: e.target.value })}
                  className="mt-1 min-h-[40px] w-full rounded border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm"
                />
              </div>
              <div>
                <label htmlFor="rp-end" className="block text-xs font-semibold text-[var(--color-navy)]">
                  Break end date
                </label>
                <input
                  id="rp-end"
                  type="date"
                  value={input.endDate}
                  onChange={(e) => setInput({ ...input, endDate: e.target.value })}
                  className="mt-1 min-h-[40px] w-full rounded border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm"
                />
              </div>
            </div>
            <div className="mt-3">
              <label htmlFor="rp-helpers" className="block text-xs font-semibold text-[var(--color-navy)]">
                Available helpers &amp; windows
              </label>
              <textarea
                id="rp-helpers"
                rows={2}
                value={input.helpersSummary}
                onChange={(e) => setInput({ ...input, helpersSummary: e.target.value })}
                className="mt-1 w-full rounded border border-[var(--color-border)] bg-[var(--color-canvas)] p-2.5 text-sm"
              />
            </div>
          </div>

          <form
            onSubmit={handleAddTask}
            noValidate
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial"
          >
            <h2 className="font-display text-lg font-medium text-[var(--color-navy)]">
              Add task needing coverage
            </h2>
            <div className="mt-3 space-y-3">
              <input
                type="text"
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                placeholder="Task during break (e.g., Evening medication check)"
                aria-label="Task during break"
                className="min-h-[40px] w-full rounded border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm"
              />
              <input
                type="text"
                value={newHelper}
                onChange={(e) => setNewHelper(e.target.value)}
                placeholder="Confirmed helper (leave blank if uncovered)"
                aria-label="Confirmed helper"
                className="min-h-[40px] w-full rounded border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm"
              />
              <label className="flex items-center gap-2 text-xs text-[var(--color-ink-secondary)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={newEssential}
                  onChange={(e) => setNewEssential(e.target.checked)}
                  className="h-4 w-4 accent-[var(--color-accent)]"
                />
                <span>Essential safety / health task</span>
              </label>
              {error ? (
                <div role="alert" className="flex items-center gap-1.5 text-xs text-[#6b2626]">
                  <AlertCircle className="h-4 w-4" />
                  <span>{error}</span>
                </div>
              ) : null}
              <button
                type="submit"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded bg-[var(--color-accent)] px-4 text-sm font-semibold text-white cursor-pointer"
              >
                <Plus className="h-4 w-4" /> Add Coverage Item
              </button>
            </div>
          </form>
        </div>

        <div className="space-y-6 lg:col-span-7">
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial print-panel">
            <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
              Coverage Matrix ({analysis.coveredCount}/{input.tasks.length} covered)
            </h2>
            <ul className="mt-4 space-y-3">
              {input.tasks.map((t) => {
                const uncovered =
                  !t.assignedHelper.trim() ||
                  t.assignedHelper.trim().toLowerCase() === "unassigned";
                return (
                  <li
                    key={t.id}
                    className="flex flex-col gap-2 rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-canvas)] p-3.5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold text-[var(--color-navy)]">
                          {t.task}
                        </span>
                        {t.isEssential ? (
                          <span className="rounded bg-[var(--color-navy)] px-2 py-0.5 text-[10px] font-semibold text-white">
                            Essential
                          </span>
                        ) : null}
                        {uncovered ? (
                          <span className="rounded bg-[#faf2f2] px-2 py-0.5 text-[10px] font-semibold text-[#6b2626]">
                            Uncovered Gap
                          </span>
                        ) : null}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 no-print">
                      <input
                        type="text"
                        value={t.assignedHelper}
                        placeholder="Assign helper..."
                        aria-label={`Helper for ${t.task}`}
                        onChange={(e) =>
                          setInput((prev) => ({
                            ...prev,
                            tasks: prev.tasks.map((x) =>
                              x.id === t.id ? { ...x, assignedHelper: e.target.value } : x
                            ),
                          }))
                        }
                        className="min-h-[34px] w-40 rounded border border-[var(--color-border)] bg-white px-2.5 text-xs"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setInput((prev) => ({
                            ...prev,
                            tasks: prev.tasks.filter((x) => x.id !== t.id),
                          }))
                        }
                        aria-label={`Remove ${t.task}`}
                        className="p-1 text-[var(--color-ink-muted)] hover:text-[#6b2626] cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial print-panel">
            <h2 className="font-display text-lg font-medium text-[var(--color-navy)]">
              Respite Handoff Checklist
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-[var(--color-ink-secondary)]">
              {analysis.checklist.map((c) => (
                <li key={c} className="flex gap-2">
                  <span className="font-semibold text-[var(--color-accent)]">[ ]</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}
