import { useMemo, useState, type FormEvent } from "react";
import { AlertCircle, Plus, Trash2 } from "lucide-react";
import { ToolShell } from "../../components/tools/ToolShell";
import { getToolBySlug } from "../../data/toolsRegistry";
import {
  DEFAULT_TIME_LOGS,
  FICTIONAL_TIME_LOGS,
  TIME_CATEGORIES,
  computeTimeReport,
  formatTimeTrackerReport,
  type TimeCategory,
  type TimeLogEntry,
} from "../logic/timeTracker";
import { useLocalStorageState } from "../utils/exportUtils";
import { localIsoDate } from "../utils/dates";

export function TimeTrackerTool() {
  const tool = getToolBySlug("caregiver-time-tracker")!;
  const [entries, setEntries, resetEntries] = useLocalStorageState<TimeLogEntry[]>(
    "kinsembly:tool:time-tracker",
    DEFAULT_TIME_LOGS
  );

  const [date, setDate] = useState(() => localIsoDate());
  const [activity, setActivity] = useState("");
  const [category, setCategory] = useState<TimeCategory>("Phone Calls & Scheduling");
  const [minutes, setMinutes] = useState("30");
  const [error, setError] = useState<string | null>(null);

  const report = useMemo(() => computeTimeReport(entries), [entries]);
  const exportText = useMemo(
    () => formatTimeTrackerReport(entries, report),
    [entries, report]
  );

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    const mins = Number(minutes);
    if (!activity.trim()) {
      setError("Please describe the activity you completed.");
      return;
    }
    if (!date) {
      setError("Please choose a valid date.");
      return;
    }
    if (!Number.isFinite(mins) || mins <= 0 || mins > 1440) {
      setError("Minutes must be between 1 and 1440.");
      return;
    }

    setEntries((prev) => [
      { id: `tl-${Date.now()}`, date, activity: activity.trim(), category, minutes: mins },
      ...prev,
    ]);
    setActivity("");
  };

  return (
    <ToolShell
      tool={tool}
      exportText={exportText}
      exportFilename="kinsembly-time-tracker-report.txt"
      onReset={resetEntries}
      onLoadExample={() => setEntries(FICTIONAL_TIME_LOGS)}
      assumptions={[
        "Groups logged dates into Monday-start weekly buckets to highlight weekly vs. category time distribution.",
        "Logged entries remain in your browser's local storage until you reset or clear site data.",
      ]}
    >
      <div className="grid gap-4 sm:grid-cols-3 print-panel">
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-editorial">
          <p className="text-xs font-semibold text-[var(--color-ink-muted)] uppercase">
            Total Logged Time
          </p>
          <p className="mt-2 font-display text-3xl font-medium text-[var(--color-navy)] tabular-nums">
            {report.totalHours.toFixed(1)} hrs
          </p>
          <p className="mt-1 text-xs text-[var(--color-ink-secondary)] tabular-nums">
            {report.totalMinutes} minutes across {entries.length} entries
          </p>
        </div>

        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-editorial">
          <p className="text-xs font-semibold text-[var(--color-ink-muted)] uppercase">
            Top Category
          </p>
          <p className="mt-2 font-display text-lg font-medium text-[var(--color-navy)]">
            {report.byCategory[0]?.category ?? "None yet"}
          </p>
          <p className="mt-1 text-xs text-[var(--color-ink-secondary)] tabular-nums">
            {report.byCategory[0]
              ? `${report.byCategory[0].hours.toFixed(1)} hrs (${report.byCategory[0].pct.toFixed(0)}%)`
              : "Log entries below"}
          </p>
        </div>

        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-editorial">
          <p className="text-xs font-semibold text-[var(--color-ink-muted)] uppercase">
            Average Session
          </p>
          <p className="mt-2 font-display text-3xl font-medium text-[var(--color-accent)] tabular-nums">
            {report.avgMinutesPerEntry.toFixed(0)} min
          </p>
          <p className="mt-1 text-xs text-[var(--color-ink-secondary)]">
            Per logged caregiving activity
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <form
            onSubmit={handleAdd}
            noValidate
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial no-print"
          >
            <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
              Log a caregiving activity
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="tt-date" className="block text-xs font-semibold text-[var(--color-navy)]">
                  Date
                </label>
                <input
                  id="tt-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="mt-1.5 min-h-[40px] w-full rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm text-[var(--color-navy)]"
                />
              </div>
              <div>
                <label htmlFor="tt-mins" className="block text-xs font-semibold text-[var(--color-navy)]">
                  Duration (minutes)
                </label>
                <input
                  id="tt-mins"
                  type="number"
                  min={1}
                  max={1440}
                  value={minutes}
                  onChange={(e) => setMinutes(e.target.value)}
                  className="mt-1.5 min-h-[40px] w-full rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm text-[var(--color-navy)] tabular-nums"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="tt-activity" className="block text-xs font-semibold text-[var(--color-navy)]">
                  Activity description
                </label>
                <input
                  id="tt-activity"
                  type="text"
                  value={activity}
                  onChange={(e) => setActivity(e.target.value)}
                  placeholder="e.g., Called pharmacy to resolve refill issue"
                  className="mt-1.5 min-h-[40px] w-full rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm text-[var(--color-navy)]"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="tt-cat" className="block text-xs font-semibold text-[var(--color-navy)]">
                  Category
                </label>
                <select
                  id="tt-cat"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as TimeCategory)}
                  className="mt-1.5 min-h-[40px] w-full rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm text-[var(--color-navy)]"
                >
                  {TIME_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            {error ? (
              <div role="alert" className="mt-3 flex items-center gap-2 text-xs text-[#6b2626]">
                <AlertCircle className="h-4 w-4" aria-hidden="true" />
                <span>{error}</span>
              </div>
            ) : null}
            <button
              type="submit"
              className="mt-4 inline-flex min-h-[40px] items-center gap-2 rounded-md bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--color-accent-hover)] cursor-pointer"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add Entry</span>
            </button>
          </form>

          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial print-panel">
            <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
              Activity Log ({entries.length})
            </h2>
            {entries.length === 0 ? (
              <p className="mt-3 text-sm text-[var(--color-ink-secondary)]">
                Nothing logged yet. Add the last caregiving thing you did, even a five-minute call.
              </p>
            ) : null}
            <ul className="mt-4 divide-y divide-[var(--color-border-subtle)]">
              {entries.map((entry) => (
                <li key={entry.id} className="flex items-center justify-between gap-3 py-3">
                  <div>
                    <p className="text-sm font-semibold text-[var(--color-navy)]">
                      {entry.activity}
                    </p>
                    <p className="text-xs text-[var(--color-ink-muted)] tabular-nums">
                      {entry.date} · {entry.category} · {entry.minutes} min
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setEntries((prev) => prev.filter((item) => item.id !== entry.id))
                    }
                    aria-label={`Delete ${entry.activity}`}
                    className="rounded p-1.5 text-[var(--color-ink-muted)] hover:text-[#6b2626] no-print cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial print-panel">
            <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
              Category Distribution
            </h2>
            <div className="mt-4 space-y-3.5">
              {report.byCategory.map((c) => (
                <div key={c.category}>
                  <div className="flex justify-between text-xs">
                    <span className="font-medium text-[var(--color-navy)]">{c.category}</span>
                    <span className="font-semibold text-[var(--color-ink-secondary)] tabular-nums">
                      {c.hours.toFixed(1)} hrs ({c.pct.toFixed(0)}%)
                    </span>
                  </div>
                  <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-[var(--color-surface-muted)]">
                    <div
                      className="h-full rounded-full bg-[var(--color-accent)]"
                      style={{ width: `${Math.min(100, Math.max(3, c.pct))}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial print-panel">
            <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
              Weekly Totals
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {report.byWeek.map((w) => (
                <li
                  key={w.weekLabel}
                  className="flex justify-between border-b border-[var(--color-border-subtle)] pb-2"
                >
                  <span className="text-[var(--color-ink-secondary)]">{w.weekLabel}</span>
                  <span className="font-semibold text-[var(--color-navy)] tabular-nums">
                    {w.hours.toFixed(1)} hrs
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}
