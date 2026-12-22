import { useMemo, useState, type FormEvent } from "react";
import { AlertCircle, AlertTriangle, Plus, Trash2 } from "lucide-react";
import { ToolShell } from "../../components/tools/ToolShell";
import { getToolBySlug } from "../../data/toolsRegistry";
import {
  DEFAULT_SCHEDULE_TASKS,
  TIME_SLOTS,
  WEEKDAYS,
  analyzeSchedule,
  formatScheduleReport,
  type ScheduledCareTask,
  type TimeSlot,
  type Weekday,
} from "../logic/scheduleBuilder";
import { useLocalStorageState } from "../utils/exportUtils";

export function ScheduleBuilderTool() {
  const tool = getToolBySlug("caregiving-schedule-builder")!;
  const [tasks, setTasks, resetTasks] = useLocalStorageState<ScheduledCareTask[]>(
    "kinsembly:tool:schedule-builder",
    DEFAULT_SCHEDULE_TASKS
  );

  const [taskName, setTaskName] = useState("");
  const [day, setDay] = useState<Weekday>("Wed");
  const [slot, setSlot] = useState<TimeSlot>("Afternoon");
  const [owner, setOwner] = useState("You (Primary)");
  const [mins, setMins] = useState("45");
  const [backup, setBackup] = useState("");
  const [error, setError] = useState<string | null>(null);

  const analysis = useMemo(() => analyzeSchedule(tasks), [tasks]);
  const reportText = useMemo(() => formatScheduleReport(tasks), [tasks]);

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    const duration = Number(mins);
    if (!taskName.trim()) {
      setError("Please enter a recurring task name.");
      return;
    }
    if (!Number.isFinite(duration) || duration <= 0) {
      setError("Duration must be greater than 0 minutes.");
      return;
    }
    setTasks((prev) => [
      ...prev,
      {
        id: `sch-${Date.now()}`,
        task: taskName.trim(),
        day,
        slot,
        owner: owner.trim() || "Unassigned",
        durationMinutes: duration,
        backupOption: backup.trim(),
      },
    ]);
    setTaskName("");
    setBackup("");
  };

  return (
    <ToolShell
      tool={tool}
      exportText={reportText}
      exportFilename="kinsembly-weekly-schedule.txt"
      onReset={resetTasks}
      assumptions={[
        "Flags overlapping assignments when the same person is scheduled for multiple tasks in one day/time slot, tasks missing a backup, and days exceeding 4 total hours.",
      ]}
    >
      {analysis.conflicts.length > 0 ? (
        <div className="mb-6 rounded-xl border border-[var(--color-warn-border)] bg-[var(--color-warn-bg)] p-4 text-xs text-[var(--color-warn-ink)] print-panel">
          <div className="flex items-center gap-2 font-semibold">
            <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Schedule alerts &amp; conflicts ({analysis.conflicts.length})</span>
          </div>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {analysis.conflicts.map((c, i) => (
              <li key={`${c.type}-${i}`}>{c.message}</li>
            ))}
          </ul>
        </div>
      ) : null}

      <form
        onSubmit={handleAdd}
        noValidate
        className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial no-print"
      >
        <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
          Add recurring weekly task ({analysis.totalWeeklyHours.toFixed(1)} hrs/wk scheduled)
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <input
            type="text"
            value={taskName}
            onChange={(e) => setTaskName(e.target.value)}
            placeholder="Recurring task"
            aria-label="Recurring task"
            className="min-h-[40px] rounded border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm"
          />
          <div className="grid grid-cols-2 gap-2">
            <select
              value={day}
              onChange={(e) => setDay(e.target.value as Weekday)}
              aria-label="Day of week"
              className="min-h-[40px] rounded border border-[var(--color-border)] bg-[var(--color-canvas)] px-2 text-sm"
            >
              {WEEKDAYS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
            <select
              value={slot}
              onChange={(e) => setSlot(e.target.value as TimeSlot)}
              aria-label="Time slot"
              className="min-h-[40px] rounded border border-[var(--color-border)] bg-[var(--color-canvas)] px-2 text-sm"
            >
              {TIME_SLOTS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <input
            type="text"
            value={owner}
            onChange={(e) => setOwner(e.target.value)}
            placeholder="Owner"
            aria-label="Owner"
            className="min-h-[40px] rounded border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm"
          />
          <input
            type="number"
            min={5}
            value={mins}
            onChange={(e) => setMins(e.target.value)}
            placeholder="Minutes"
            aria-label="Duration minutes"
            className="min-h-[40px] rounded border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm tabular-nums"
          />
          <input
            type="text"
            value={backup}
            onChange={(e) => setBackup(e.target.value)}
            placeholder="Backup option (optional)"
            aria-label="Backup option"
            className="min-h-[40px] rounded border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm"
          />
          <button
            type="submit"
            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded bg-[var(--color-accent)] px-4 text-sm font-semibold text-white cursor-pointer"
          >
            <Plus className="h-4 w-4" /> Add to Schedule
          </button>
        </div>
        {error ? (
          <div role="alert" className="mt-3 flex items-center gap-1.5 text-xs text-[#6b2626]">
            <AlertCircle className="h-4 w-4" />
            <span>{error}</span>
          </div>
        ) : null}
      </form>

      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4 print-panel">
        {WEEKDAYS.map((d) => {
          const dayTasks = tasks.filter((t) => t.day === d);
          return (
            <div
              key={d}
              className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-editorial"
            >
              <p className="border-b border-[var(--color-border-subtle)] pb-2 font-display text-lg font-medium text-[var(--color-navy)]">
                {d}
              </p>
              {dayTasks.length === 0 ? (
                <p className="mt-3 text-xs text-[var(--color-ink-muted)]">
                  No scheduled tasks
                </p>
              ) : (
                <ul className="mt-3 space-y-2.5">
                  {dayTasks.map((t) => (
                    <li
                      key={t.id}
                      className="rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-canvas)] p-2.5 text-xs"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-semibold text-[var(--color-accent)]">
                          {t.slot} · {t.durationMinutes}m
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setTasks((prev) => prev.filter((x) => x.id !== t.id))
                          }
                          aria-label={`Remove ${t.task}`}
                          className="text-[var(--color-ink-muted)] hover:text-[#6b2626] no-print cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="mt-1 font-semibold text-[var(--color-navy)]">{t.task}</p>
                      <p className="mt-0.5 text-[var(--color-ink-secondary)]">
                        Owner: {t.owner}
                      </p>
                      <p className="text-[var(--color-ink-muted)]">
                        Backup: {t.backupOption || "Missing"}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </ToolShell>
  );
}
