import { useMemo } from "react";
import { ShieldAlert } from "lucide-react";
import { ToolShell } from "../../components/tools/ToolShell";
import { getToolBySlug } from "../../data/toolsRegistry";
import {
  DEFAULT_DECISION_INPUT,
  evaluateResponsibilityDecision,
  formatDecisionReport,
  type DecisionInput,
  type SafetyCriticality,
  type SiblingFeasibility,
} from "../logic/responsibilityDecision";
import { useLocalStorageState } from "../utils/exportUtils";

export function ResponsibilityDecisionTool() {
  const tool = getToolBySlug("caregiving-responsibility-decision")!;
  const [input, setInput, resetInput] = useLocalStorageState<DecisionInput>(
    "kinsembly:tool:decision",
    DEFAULT_DECISION_INPUT
  );

  const result = useMemo(() => evaluateResponsibilityDecision(input), [input]);
  const reportText = useMemo(
    () => formatDecisionReport(input, result),
    [input, result]
  );

  return (
    <ToolShell
      tool={tool}
      exportText={reportText}
      exportFilename="kinsembly-responsibility-decision.txt"
      onReset={resetInput}
      assumptions={[
        "Prioritizes parent safety first: essential safety tasks are never recommended to be reduced or stopped without verified alternative coverage.",
        "Helps translate overwhelm into one of four concrete actions: Keep, Delegate, Reduce, or Support Through Another Arrangement.",
      ]}
    >
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial lg:col-span-5 no-print">
          <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
            Evaluate one responsibility
          </h2>

          <div className="mt-4 space-y-4">
            <div>
              <label htmlFor="dec-task" className="block text-xs font-semibold text-[var(--color-navy)]">
                Responsibility or task
              </label>
              <input
                id="dec-task"
                type="text"
                value={input.taskName}
                onChange={(e) => setInput({ ...input, taskName: e.target.value })}
                className="mt-1.5 min-h-[40px] w-full rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm text-[var(--color-navy)]"
              />
            </div>

            <div>
              <label htmlFor="dec-hours" className="block text-xs font-semibold text-[var(--color-navy)]">
                Estimated weekly hours
              </label>
              <input
                id="dec-hours"
                type="number"
                min={0.5}
                step="0.5"
                value={input.weeklyHours}
                onChange={(e) =>
                  setInput({ ...input, weeklyHours: Math.max(0, Number(e.target.value)) })
                }
                className="mt-1.5 min-h-[40px] w-full rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm text-[var(--color-navy)] tabular-nums"
              />
            </div>

            <div>
              <label htmlFor="dec-crit" className="block text-xs font-semibold text-[var(--color-navy)]">
                Safety &amp; care criticality
              </label>
              <select
                id="dec-crit"
                value={input.criticality}
                onChange={(e) =>
                  setInput({ ...input, criticality: e.target.value as SafetyCriticality })
                }
                className="mt-1.5 min-h-[42px] w-full rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm text-[var(--color-navy)]"
              >
                <option value="essential_safety">Essential safety / daily health</option>
                <option value="important_routine">Important routine / household support</option>
                <option value="optional_preference">Helpful preference / non-essential</option>
              </select>
            </div>

            <div>
              <label htmlFor="dec-sib" className="block text-xs font-semibold text-[var(--color-navy)]">
                Sibling feasibility &amp; reliability
              </label>
              <select
                id="dec-sib"
                value={input.siblingFeasibility}
                onChange={(e) =>
                  setInput({
                    ...input,
                    siblingFeasibility: e.target.value as SiblingFeasibility,
                  })
                }
                className="mt-1.5 min-h-[42px] w-full rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm text-[var(--color-navy)]"
              >
                <option value="willing_reliable">A sibling is available &amp; reliable</option>
                <option value="uncertain_untested">Untested / unclear if a sibling will step in</option>
                <option value="unavailable_unreliable">Siblings declined or are unreliable</option>
              </select>
            </div>

            <div className="space-y-2.5 pt-1 text-xs text-[var(--color-ink-secondary)]">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={input.withinMyCapacity}
                  onChange={(e) =>
                    setInput({ ...input, withinMyCapacity: e.target.checked })
                  }
                  className="h-4 w-4 accent-[var(--color-accent)]"
                />
                <span>Fits comfortably inside my realistic weekly capacity</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={input.canBeRemote}
                  onChange={(e) => setInput({ ...input, canBeRemote: e.target.checked })}
                  className="h-4 w-4 accent-[var(--color-accent)]"
                />
                <span>Can be handled remotely by phone or online</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={input.outsideSupportFeasible}
                  onChange={(e) =>
                    setInput({ ...input, outsideSupportFeasible: e.target.checked })
                  }
                  className="h-4 w-4 accent-[var(--color-accent)]"
                />
                <span>Delivery, automation, or outside paid/community support is possible</span>
              </label>
            </div>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-7">
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial print-panel">
            <p className="text-xs font-semibold tracking-wider text-[var(--color-accent)] uppercase">
              RECOMMENDED DIRECTION
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium text-[var(--color-navy)]">
              {result.outcome}
            </h2>
            <p className="mt-3 text-base leading-[1.68] text-[var(--color-ink-secondary)]">
              {result.rationale}
            </p>

            {result.safetyConsiderations.length > 0 ? (
              <div className="mt-5 rounded-lg border border-[var(--color-warn-border)] bg-[var(--color-warn-bg)] p-4 text-xs leading-relaxed text-[var(--color-warn-ink)]">
                <div className="flex items-center gap-2 font-semibold">
                  <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Unresolved safety considerations</span>
                </div>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  {result.safetyConsiderations.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="mt-6 border-t border-[var(--color-border-subtle)] pt-5">
              <h3 className="text-sm font-semibold text-[var(--color-navy)]">
                Personalized next steps
              </h3>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-[var(--color-ink-secondary)]">
                {result.nextSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}
