import { useMemo, useState, type FormEvent } from "react";
import { AlertCircle, Plus, Trash2 } from "lucide-react";
import { ToolShell } from "../../components/tools/ToolShell";
import { getToolBySlug } from "../../data/toolsRegistry";
import {
  DEFAULT_SIBLINGS,
  DEFAULT_UNASSIGNED,
  FICTIONAL_SIBLING_EXAMPLE,
  PROXIMITY_LABELS,
  computeSiblingComparison,
  formatSiblingComparisonReport,
  type ProximityType,
  type SiblingMember,
  type UnassignedResponsibility,
} from "../logic/siblingComparison";
import { useLocalStorageState } from "../utils/exportUtils";

export function SiblingComparisonTool() {
  const tool = getToolBySlug("sibling-contribution-comparison")!;
  const [members, setMembers, resetMembers] = useLocalStorageState<SiblingMember[]>(
    "kinsembly:tool:sibling-members",
    DEFAULT_SIBLINGS
  );
  const [unassigned, setUnassigned, resetUnassigned] = useLocalStorageState<
    UnassignedResponsibility[]
  >("kinsembly:tool:sibling-unassigned", DEFAULT_UNASSIGNED);

  const [newName, setNewName] = useState("");
  const [newProximity, setNewProximity] = useState<ProximityType>("long-distance");
  const [newAvail, setNewAvail] = useState("4");
  const [newHours, setNewHours] = useState("1.5");
  const [newMoney, setNewMoney] = useState("0");
  const [newTasks, setNewTasks] = useState("");
  const [memberError, setMemberError] = useState<string | null>(null);

  const [unTask, setUnTask] = useState("");
  const [unHours, setUnHours] = useState("1.5");
  const [unRemote, setUnRemote] = useState(true);
  const [unError, setUnError] = useState<string | null>(null);

  const result = useMemo(
    () => computeSiblingComparison(members, unassigned),
    [members, unassigned]
  );

  const reportText = useMemo(
    () => formatSiblingComparisonReport(result, unassigned),
    [result, unassigned]
  );

  const handleAddMember = (e: FormEvent) => {
    e.preventDefault();
    setMemberError(null);
    if (!newName.trim()) {
      setMemberError("Please enter a family member name.");
      return;
    }
    const avail = Number(newAvail);
    const hrs = Number(newHours);
    const money = Number(newMoney);
    if (
      !Number.isFinite(avail) ||
      avail < 0 ||
      !Number.isFinite(hrs) ||
      hrs < 0 ||
      !Number.isFinite(money) ||
      money < 0
    ) {
      setMemberError("Hours and financial amounts must be 0 or greater.");
      return;
    }

    setMembers((prev) => [
      ...prev,
      {
        id: `sib-${Date.now()}`,
        name: newName.trim(),
        proximity: newProximity,
        weeklyHoursAvailable: avail,
        assignedWeeklyHours: hrs,
        monthlyFinancialContribution: money,
        keyTasks: newTasks.trim(),
      },
    ]);
    setNewName("");
    setNewTasks("");
  };

  const handleAddUnassigned = (e: FormEvent) => {
    e.preventDefault();
    setUnError(null);
    const hrs = Number(unHours);
    if (!unTask.trim()) {
      setUnError("Please describe the unassigned task.");
      return;
    }
    if (!Number.isFinite(hrs) || hrs <= 0) {
      setUnError("Estimated weekly hours must be greater than 0.");
      return;
    }
    setUnassigned((prev) => [
      ...prev,
      {
        id: `un-${Date.now()}`,
        task: unTask.trim(),
        estimatedWeeklyHours: hrs,
        canBeRemote: unRemote,
      },
    ]);
    setUnTask("");
  };

  return (
    <ToolShell
      tool={tool}
      exportText={reportText}
      exportFilename="kinsembly-sibling-comparison.txt"
      onReset={() => {
        resetMembers();
        resetUnassigned();
      }}
      onLoadExample={() => {
        setMembers(FICTIONAL_SIBLING_EXAMPLE.members);
        setUnassigned(FICTIONAL_SIBLING_EXAMPLE.unassigned);
      }}
      assumptions={[
        "Fairness in family caregiving does not mean identical tasks or equal hours when siblings have different proximity, work demands, or resources.",
        "This comparison highlights current workload balance, financial contributions, and unassigned tasks so discussions stay practical rather than accusatory.",
      ]}
    >
      {/* Guiding fairness callout */}
      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-sage)]/55 p-4 text-sm text-[var(--color-navy)]">
        <strong>Equitable does not always mean identical:</strong> A sibling
        living 500 miles away may contribute through remote administration,
        planned weekend respite, or funding outside services rather than weekly
        local errands.
      </div>

      {/* Side-by-side comparison cards */}
      <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3 print-panel">
        {result.membersWithStats.map((m) => (
          <article
            key={m.id}
            className="flex flex-col justify-between rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-editorial"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="font-display text-lg font-medium text-[var(--color-navy)]">
                    {m.name}
                  </h2>
                  <p className="text-xs text-[var(--color-ink-muted)]">
                    {PROXIMITY_LABELS[m.proximity]}
                  </p>
                </div>
                {members.length > 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setMembers((prev) => prev.filter((item) => item.id !== m.id))
                    }
                    aria-label={`Remove ${m.name}`}
                    className="rounded p-1.5 text-[var(--color-ink-muted)] hover:text-[#6b2626] no-print cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : null}
              </div>

              <div className="mt-4 space-y-3 border-t border-[var(--color-border-subtle)] pt-3 text-xs">
                <div>
                  <div className="flex justify-between">
                    <span className="text-[var(--color-ink-secondary)]">
                      Current care load
                    </span>
                    <span className="font-semibold text-[var(--color-navy)] tabular-nums">
                      {m.assignedWeeklyHours.toFixed(1)} hrs/wk ({m.timeSharePct.toFixed(0)}%)
                    </span>
                  </div>
                  <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-[var(--color-surface-muted)]">
                    <div
                      className="h-full rounded-full bg-[var(--color-accent)]"
                      style={{ width: `${Math.min(100, Math.max(3, m.timeSharePct))}%` }}
                    />
                  </div>
                </div>

                <div className="flex justify-between">
                  <span className="text-[var(--color-ink-secondary)]">
                    Stated availability
                  </span>
                  <span className="font-medium text-[var(--color-navy)] tabular-nums">
                    {m.weeklyHoursAvailable.toFixed(1)} hrs/wk
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-[var(--color-ink-secondary)]">
                    Capacity margin
                  </span>
                  <span
                    className={`font-semibold tabular-nums ${
                      m.capacityDelta < 0
                        ? "text-[#8b2c2c]"
                        : "text-[var(--color-accent)]"
                    }`}
                  >
                    {m.capacityDelta >= 0 ? "+" : ""}
                    {m.capacityDelta.toFixed(1)} hrs/wk
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-[var(--color-ink-secondary)]">
                    Monthly financial share
                  </span>
                  <span className="font-semibold text-[var(--color-navy)] tabular-nums">
                    ${m.monthlyFinancialContribution.toFixed(0)}/mo
                  </span>
                </div>
              </div>

              <p className="mt-3 rounded bg-[var(--color-canvas)] p-2.5 text-xs text-[var(--color-ink-secondary)]">
                <strong className="text-[var(--color-navy)]">Tasks:</strong>{" "}
                {m.keyTasks || "None listed"}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Add Family Member + Unassigned Tasks */}
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <form
          onSubmit={handleAddMember}
          noValidate
          className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial no-print"
        >
          <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
            Add family member
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="sc-name" className="block text-xs font-semibold text-[var(--color-navy)]">
                Name / Label
              </label>
              <input
                id="sc-name"
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g., Sibling B"
                className="mt-1 min-h-[40px] w-full rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm text-[var(--color-navy)]"
              />
            </div>
            <div>
              <label htmlFor="sc-prox" className="block text-xs font-semibold text-[var(--color-navy)]">
                Proximity
              </label>
              <select
                id="sc-prox"
                value={newProximity}
                onChange={(e) => setNewProximity(e.target.value as ProximityType)}
                className="mt-1 min-h-[40px] w-full rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm text-[var(--color-navy)]"
              >
                {Object.entries(PROXIMITY_LABELS).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="sc-avail" className="block text-xs font-semibold text-[var(--color-navy)]">
                Weekly availability (hrs)
              </label>
              <input
                id="sc-avail"
                type="number"
                step="0.5"
                min={0}
                value={newAvail}
                onChange={(e) => setNewAvail(e.target.value)}
                className="mt-1 min-h-[40px] w-full rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm text-[var(--color-navy)] tabular-nums"
              />
            </div>
            <div>
              <label htmlFor="sc-hrs" className="block text-xs font-semibold text-[var(--color-navy)]">
                Current care hours / wk
              </label>
              <input
                id="sc-hrs"
                type="number"
                step="0.5"
                min={0}
                value={newHours}
                onChange={(e) => setNewHours(e.target.value)}
                className="mt-1 min-h-[40px] w-full rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm text-[var(--color-navy)] tabular-nums"
              />
            </div>
            <div>
              <label htmlFor="sc-money" className="block text-xs font-semibold text-[var(--color-navy)]">
                Monthly financial ($ USD)
              </label>
              <input
                id="sc-money"
                type="number"
                min={0}
                value={newMoney}
                onChange={(e) => setNewMoney(e.target.value)}
                className="mt-1 min-h-[40px] w-full rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm text-[var(--color-navy)] tabular-nums"
              />
            </div>
            <div>
              <label htmlFor="sc-tasks" className="block text-xs font-semibold text-[var(--color-navy)]">
                Current tasks
              </label>
              <input
                id="sc-tasks"
                type="text"
                value={newTasks}
                onChange={(e) => setNewTasks(e.target.value)}
                placeholder="e.g., Monthly bills, phone check-in"
                className="mt-1 min-h-[40px] w-full rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm text-[var(--color-navy)]"
              />
            </div>
          </div>

          {memberError ? (
            <div role="alert" className="mt-3 flex items-center gap-2 text-xs text-[#6b2626]">
              <AlertCircle className="h-4 w-4" aria-hidden="true" />
              <span>{memberError}</span>
            </div>
          ) : null}

          <button
            type="submit"
            className="mt-4 inline-flex min-h-[40px] items-center gap-2 rounded-md bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--color-accent-hover)] cursor-pointer"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add Family Member</span>
          </button>
        </form>

        {/* Unassigned Tasks Panel */}
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial print-panel">
          <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
            Unassigned responsibilities ({result.totalUnassignedHours.toFixed(1)} hrs/wk)
          </h2>
          {unassigned.length === 0 ? (
            <p className="mt-3 text-sm text-[var(--color-ink-secondary)]">
              Nothing is listed as unassigned. Add anything that has no clear owner.
            </p>
          ) : null}
          <ul className="mt-4 space-y-2.5">
            {unassigned.map((u) => (
              <li
                key={u.id}
                className="flex items-center justify-between gap-3 rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-canvas)] p-3 text-xs"
              >
                <div>
                  <p className="font-semibold text-[var(--color-navy)]">{u.task}</p>
                  <p className="mt-0.5 text-[var(--color-ink-muted)]">
                    ~{u.estimatedWeeklyHours.toFixed(1)} hrs/wk ·{" "}
                    {u.canBeRemote ? "Can be done remotely" : "Requires local presence"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setUnassigned((prev) => prev.filter((item) => item.id !== u.id))
                  }
                  aria-label={`Remove ${u.task}`}
                  className="rounded p-1 text-[var(--color-ink-muted)] hover:text-[#6b2626] no-print cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>

          <form onSubmit={handleAddUnassigned} noValidate className="mt-5 border-t border-[var(--color-border-subtle)] pt-4 no-print">
            <p className="text-xs font-semibold text-[var(--color-navy)]">
              Add unassigned task
            </p>
            <div className="mt-2 grid gap-2 sm:grid-cols-3">
              <input
                type="text"
                value={unTask}
                onChange={(e) => setUnTask(e.target.value)}
                placeholder="Task name"
                aria-label="Unassigned task name"
                className="min-h-[38px] rounded border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-xs sm:col-span-2"
              />
              <input
                type="number"
                step="0.5"
                min="0.5"
                value={unHours}
                onChange={(e) => setUnHours(e.target.value)}
                aria-label="Estimated weekly hours"
                className="min-h-[38px] rounded border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-xs tabular-nums"
              />
            </div>
            <label className="mt-2 flex items-center gap-2 text-xs text-[var(--color-ink-secondary)] cursor-pointer">
              <input
                type="checkbox"
                checked={unRemote}
                onChange={(e) => setUnRemote(e.target.checked)}
                className="h-4 w-4 accent-[var(--color-accent)]"
              />
              <span>Suitable for a long-distance sibling (remote)</span>
            </label>
            {unError ? (
              <p role="alert" className="mt-2 text-xs text-[#6b2626]">
                {unError}
              </p>
            ) : null}
            <button
              type="submit"
              className="mt-3 inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-3.5 py-1.5 text-xs font-semibold text-[var(--color-navy)] hover:border-[var(--color-accent)] cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Add Unassigned Task</span>
            </button>
          </form>
        </div>
      </div>
    </ToolShell>
  );
}
