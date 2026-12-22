import { useMemo } from "react";
import { AlertCircle } from "lucide-react";
import { ToolShell } from "../../components/tools/ToolShell";
import { getToolBySlug } from "../../data/toolsRegistry";
import {
  DEFAULT_CAPACITY_INPUT,
  FICTIONAL_CAPACITY_EXAMPLE,
  evaluateCapacity,
  formatCapacityReport,
  type CapacityInput,
} from "../logic/capacityAssessment";
import { useLocalStorageState } from "../utils/exportUtils";

export function CapacityAssessmentTool() {
  const tool = getToolBySlug("caregiver-capacity-assessment")!;
  const [input, setInput, resetInput] = useLocalStorageState<CapacityInput>(
    "kinsembly:tool:capacity",
    DEFAULT_CAPACITY_INPUT
  );

  const result = useMemo(() => evaluateCapacity(input), [input]);
  const reportText = useMemo(
    () => formatCapacityReport(input, result),
    [input, result]
  );

  const updateField = (field: keyof CapacityInput, raw: string) => {
    const val = Number(raw);
    if (!Number.isFinite(val) || val < 0 || val > 168) return;
    setInput((prev) => ({ ...prev, [field]: val }));
  };

  const zoneStyles =
    result.zone === "Critical Deficit"
      ? "border-[#d6b3b3] bg-[#faf2f2] text-[#6b2626]"
      : result.zone === "Overextended"
        ? "border-[var(--color-warn-border)] bg-[var(--color-warn-bg)] text-[var(--color-warn-ink)]"
        : "border-[var(--color-accent)]/30 bg-[var(--color-surface-sage)] text-[var(--color-navy)]";

  return (
    <ToolShell
      tool={tool}
      exportText={reportText}
      exportFilename="kinsembly-capacity-assessment.txt"
      onReset={resetInput}
      onLoadExample={() => setInput(FICTIONAL_CAPACITY_EXAMPLE)}
      assumptions={[
        "Uses a standard 168-hour week minus sleep, paid work/commute, household duties, and baseline personal recovery.",
        "Planning estimate only—this is NOT a medical, clinical, or psychological assessment.",
      ]}
    >
      <div className="mb-6 flex items-start gap-2.5 rounded-xl border border-[var(--color-warn-border)] bg-[var(--color-warn-bg)] p-4 text-xs text-[var(--color-warn-ink)]">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <p>
          <strong>Important boundary:</strong> These numbers provide a time-planning
          estimate, not a medical or clinical burnout evaluation.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial lg:col-span-5 no-print">
          <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
            Your weekly hours (168 total)
          </h2>

          <div className="mt-4 space-y-4">
            {[
              { key: "weeklySleepHours", label: "Sleep & rest hours / week" },
              { key: "paidWorkAndCommuteHours", label: "Paid work & commute / week" },
              { key: "householdAndFamilyHours", label: "Own household, kids & errands / week" },
              { key: "personalHealthAndRestHours", label: "Personal health, meals & downtime / week" },
              { key: "currentCaregivingHours", label: "Hands-on caregiving hours / week" },
              { key: "invisibleAdminHours", label: "Calls, scheduling & invisible admin / week" },
            ].map((item) => {
              const fieldKey = item.key as keyof CapacityInput;
              return (
                <div key={item.key}>
                  <label
                    htmlFor={`cap-${item.key}`}
                    className="block text-xs font-semibold text-[var(--color-navy)]"
                  >
                    {item.label}
                  </label>
                  <input
                    id={`cap-${item.key}`}
                    type="number"
                    min={0}
                    max={168}
                    step="0.5"
                    value={input[fieldKey]}
                    onChange={(e) => updateField(fieldKey, e.target.value)}
                    className="mt-1 min-h-[40px] w-full rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm text-[var(--color-navy)] tabular-nums"
                  />
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-6 lg:col-span-7">
          <div className={`rounded-xl border p-6 shadow-editorial print-panel ${zoneStyles}`}>
            <p className="text-xs font-semibold tracking-wider uppercase">
              CAPACITY ESTIMATE · {result.zone}
            </p>
            <p className="mt-2 font-display text-3xl font-medium tabular-nums">
              {result.balanceHours >= 0 ? "+" : ""}
              {result.balanceHours.toFixed(1)} hrs / week margin
            </p>
            <p className="mt-2 text-sm leading-relaxed">
              Realistic weekly hours left for caregiving:{" "}
              <strong className="tabular-nums">
                {result.availableForCaregiving.toFixed(1)} hrs
              </strong>{" "}
              vs. current total caregiving load:{" "}
              <strong className="tabular-nums">
                {result.totalCaregivingLoad.toFixed(1)} hrs
              </strong>
              .
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 print-panel">
            {[
              { label: "KEEP", title: "What fits safely", body: result.actions.keep },
              { label: "SHARE", title: "What to ask siblings for", body: result.actions.share },
              { label: "REDUCE", title: "What can be simplified", body: result.actions.reduce },
              { label: "ARRANGE OTHER SUPPORT", title: "Outside or automated help", body: result.actions.support },
            ].map((card) => (
              <div
                key={card.label}
                className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-editorial"
              >
                <p className="text-[11px] font-semibold tracking-wider text-[var(--color-accent)]">
                  {card.label}
                </p>
                <h3 className="mt-1 font-display text-lg font-medium text-[var(--color-navy)]">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                  {card.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ToolShell>
  );
}
