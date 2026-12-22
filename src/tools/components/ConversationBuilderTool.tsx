import { useMemo } from "react";
import { ToolShell } from "../../components/tools/ToolShell";
import { getToolBySlug } from "../../data/toolsRegistry";
import {
  DEFAULT_CONVERSATION_INPUT,
  PUSHBACK_LABELS,
  TOPIC_LABELS,
  generateConversationScript,
  type ConversationInput,
  type ConversationTopic,
  type PushbackType,
} from "../logic/conversationBuilder";
import { useLocalStorageState } from "../utils/exportUtils";

export function ConversationBuilderTool() {
  const tool = getToolBySlug("family-conversation-builder")!;
  const [input, setInput, resetInput] = useLocalStorageState<ConversationInput>(
    "kinsembly:tool:conversation-builder",
    DEFAULT_CONVERSATION_INPUT
  );

  const script = useMemo(() => generateConversationScript(input), [input]);
  const exportText = [
    `KINSEMBLY — DIFFICULT CONVERSATION OUTLINE (${TOPIC_LABELS[input.topic]})`,
    "--------------------------------------------------",
    `1. OPENING:\n${script.opening}`,
    "",
    `2. GROUNDED CONCERNS:\n${script.concerns}`,
    "",
    `3. SPECIFIC REQUEST:\n${script.request}`,
    "",
    `4. SUGGESTED RESPONSE TO PUSHBACK:\n${script.pushbackResponse}`,
    "",
    "5. FOLLOW-UP STEPS:",
    ...script.followUpSteps.map((s) => `- ${s}`),
  ].join("\n");

  return (
    <ToolShell
      tool={tool}
      exportText={exportText}
      exportFilename="kinsembly-conversation-outline.txt"
      onReset={resetInput}
      assumptions={[
        "Structures difficult sibling talks around calm openings, factual workload concerns, one clear ask, and pre-planned responses to common pushback.",
      ]}
    >
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial lg:col-span-5 no-print">
          <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
            Conversation setup
          </h2>

          <div>
            <label htmlFor="cb-topic" className="block text-xs font-semibold text-[var(--color-navy)]">
              Conversation focus
            </label>
            <select
              id="cb-topic"
              value={input.topic}
              onChange={(e) => setInput({ ...input, topic: e.target.value as ConversationTopic })}
              className="mt-1 min-h-[40px] w-full rounded border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm"
            >
              {Object.entries(TOPIC_LABELS).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="cb-sib" className="block text-xs font-semibold text-[var(--color-navy)]">
                Sibling name
              </label>
              <input
                id="cb-sib"
                type="text"
                value={input.siblingName}
                onChange={(e) => setInput({ ...input, siblingName: e.target.value })}
                className="mt-1 min-h-[38px] w-full rounded border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm"
              />
            </div>
            <div>
              <label htmlFor="cb-parent" className="block text-xs font-semibold text-[var(--color-navy)]">
                Parent reference
              </label>
              <input
                id="cb-parent"
                type="text"
                value={input.parentRef}
                onChange={(e) => setInput({ ...input, parentRef: e.target.value })}
                className="mt-1 min-h-[38px] w-full rounded border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm"
              />
            </div>
          </div>

          <div>
            <label htmlFor="cb-concern" className="block text-xs font-semibold text-[var(--color-navy)]">
              Factual concern to share
            </label>
            <textarea
              id="cb-concern"
              rows={3}
              value={input.groundedConcern}
              onChange={(e) => setInput({ ...input, groundedConcern: e.target.value })}
              className="mt-1 w-full rounded border border-[var(--color-border)] bg-[var(--color-canvas)] p-2.5 text-sm"
            />
          </div>

          <div>
            <label htmlFor="cb-request" className="block text-xs font-semibold text-[var(--color-navy)]">
              Specific request
            </label>
            <textarea
              id="cb-request"
              rows={2}
              value={input.specificRequest}
              onChange={(e) => setInput({ ...input, specificRequest: e.target.value })}
              className="mt-1 w-full rounded border border-[var(--color-border)] bg-[var(--color-canvas)] p-2.5 text-sm"
            />
          </div>

          <div>
            <label htmlFor="cb-pushback" className="block text-xs font-semibold text-[var(--color-navy)]">
              Most likely pushback
            </label>
            <select
              id="cb-pushback"
              value={input.anticipatedPushback}
              onChange={(e) =>
                setInput({ ...input, anticipatedPushback: e.target.value as PushbackType })
              }
              className="mt-1 min-h-[40px] w-full rounded border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm"
            >
              {Object.entries(PUSHBACK_LABELS).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-7 print-panel">
          {[
            { step: "1. Calm Opening", body: script.opening },
            { step: "2. Grounded Concerns", body: script.concerns },
            { step: "3. Specific Request", body: script.request },
            { step: "4. Prepared Response to Pushback", body: script.pushbackResponse },
          ].map((block) => (
            <div
              key={block.step}
              className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-editorial"
            >
              <p className="text-xs font-semibold text-[var(--color-accent)] uppercase">
                {block.step}
              </p>
              <p className="mt-2 whitespace-pre-line text-sm leading-[1.7] text-[var(--color-navy)]">
                {block.body}
              </p>
            </div>
          ))}

          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-sage)]/55 p-5 shadow-editorial">
            <p className="text-xs font-semibold text-[var(--color-navy)] uppercase">
              5. Follow-Up Steps
            </p>
            <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm text-[var(--color-ink-secondary)]">
              {script.followUpSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}
