import { useMemo } from "react";
import { ToolShell } from "../../components/tools/ToolShell";
import { getToolBySlug } from "../../data/toolsRegistry";
import {
  DEFAULT_MEETING_INPUT,
  buildMeetingPlan,
  formatMeetingPlanReport,
  type MeetingPlannerInput,
} from "../logic/meetingPlanner";
import { useLocalStorageState } from "../utils/exportUtils";

export function MeetingPlannerTool() {
  const tool = getToolBySlug("sibling-meeting-planner")!;
  const [input, setInput, resetInput] = useLocalStorageState<MeetingPlannerInput>(
    "kinsembly:tool:meeting-planner",
    DEFAULT_MEETING_INPUT
  );

  const plan = useMemo(() => buildMeetingPlan(input), [input]);
  const reportText = useMemo(
    () => formatMeetingPlanReport(input, plan),
    [input, plan]
  );

  return (
    <ToolShell
      tool={tool}
      exportText={reportText}
      exportFilename="kinsembly-sibling-meeting-agenda.txt"
      onReset={resetInput}
      assumptions={[
        "Allocates meeting minutes proportionally across opening, workload review, ownership decisions, and closing recap.",
        "Keeps discussion questions focused on specific tasks, backups, and dates rather than relitigating family history.",
      ]}
    >
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial lg:col-span-5 no-print">
          <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
            Meeting details
          </h2>

          <div>
            <label htmlFor="mp-purpose" className="block text-xs font-semibold text-[var(--color-navy)]">
              Meeting purpose
            </label>
            <input
              id="mp-purpose"
              type="text"
              value={input.meetingPurpose}
              onChange={(e) => setInput({ ...input, meetingPurpose: e.target.value })}
              className="mt-1.5 min-h-[40px] w-full rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm text-[var(--color-navy)]"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="mp-duration" className="block text-xs font-semibold text-[var(--color-navy)]">
                Duration (minutes)
              </label>
              <input
                id="mp-duration"
                type="number"
                min={20}
                max={180}
                value={input.durationMinutes || ""}
                onChange={(e) =>
                  setInput({ ...input, durationMinutes: Number(e.target.value) })
                }
                onBlur={() =>
                  setInput({ ...input, durationMinutes: Math.max(20, input.durationMinutes) })
                }
                className="mt-1.5 min-h-[40px] w-full rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm text-[var(--color-navy)] tabular-nums"
              />
            </div>
            <div>
              <label htmlFor="mp-attendees" className="block text-xs font-semibold text-[var(--color-navy)]">
                Attendees
              </label>
              <input
                id="mp-attendees"
                type="text"
                value={input.attendees}
                onChange={(e) => setInput({ ...input, attendees: e.target.value })}
                className="mt-1.5 min-h-[40px] w-full rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm text-[var(--color-navy)]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="mp-concerns" className="block text-xs font-semibold text-[var(--color-navy)]">
              Key concerns (one per line)
            </label>
            <textarea
              id="mp-concerns"
              rows={3}
              value={input.topConcerns.join("\n")}
              onChange={(e) =>
                setInput({ ...input, topConcerns: e.target.value.split("\n") })
              }
              className="mt-1.5 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] p-3 text-sm text-[var(--color-navy)]"
            />
          </div>

          <div>
            <label htmlFor="mp-issues" className="block text-xs font-semibold text-[var(--color-navy)]">
              Unresolved issues (one per line)
            </label>
            <textarea
              id="mp-issues"
              rows={3}
              value={input.unresolvedIssues.join("\n")}
              onChange={(e) =>
                setInput({ ...input, unresolvedIssues: e.target.value.split("\n") })
              }
              className="mt-1.5 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] p-3 text-sm text-[var(--color-navy)]"
            />
          </div>

          <div>
            <label htmlFor="mp-outcomes" className="block text-xs font-semibold text-[var(--color-navy)]">
              Desired outcomes (one per line)
            </label>
            <textarea
              id="mp-outcomes"
              rows={3}
              value={input.desiredOutcomes.join("\n")}
              onChange={(e) =>
                setInput({ ...input, desiredOutcomes: e.target.value.split("\n") })
              }
              className="mt-1.5 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] p-3 text-sm text-[var(--color-navy)]"
            />
          </div>
        </div>

        <div className="space-y-6 lg:col-span-7">
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial print-panel">
            <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
              Personalized Meeting Agenda ({Math.max(20, input.durationMinutes)} min)
            </h2>
            <div className="mt-4 space-y-3">
              {plan.agendaItems.map((item) => (
                <div
                  key={item.topic}
                  className="rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-canvas)] p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[var(--color-navy)]">
                      {item.topic}
                    </h3>
                    <span className="rounded bg-[var(--color-accent-soft)] px-2 py-0.5 text-xs font-semibold text-[var(--color-accent)] tabular-nums">
                      {item.time}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-[var(--color-ink-secondary)]">
                    {item.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 print-panel">
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-editorial">
              <h3 className="font-display text-lg font-medium text-[var(--color-navy)]">
                Discussion Questions
              </h3>
              <ul className="mt-3 list-disc space-y-2 pl-4 text-xs leading-relaxed text-[var(--color-ink-secondary)]">
                {plan.discussionQuestions.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-editorial">
              <h3 className="font-display text-lg font-medium text-[var(--color-navy)]">
                Follow-Up Checklist
              </h3>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[var(--color-ink-secondary)]">
                {plan.followUpChecklist.map((c) => (
                  <li key={c} className="flex gap-2">
                    <span className="font-semibold text-[var(--color-accent)]">[ ]</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}
