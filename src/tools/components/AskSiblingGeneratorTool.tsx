import { useMemo, useState } from "react";
import { AlertCircle, Check, Copy, RefreshCw } from "lucide-react";
import { ToolShell } from "../../components/tools/ToolShell";
import { getToolBySlug } from "../../data/toolsRegistry";
import {
  DEFAULT_ASK_INPUT,
  SITUATION_LABELS,
  TONE_LABELS,
  generateSiblingMessages,
  type AskSiblingInput,
  type HelpSituation,
  type HelpTone,
} from "../logic/askSiblingGenerator";
import { copyToClipboard, useLocalStorageState } from "../utils/exportUtils";
import { trackEvent } from "../../utils/analytics";

export function AskSiblingGeneratorTool() {
  const tool = getToolBySlug("ask-sibling-for-help")!;
  const [input, setInput, resetInput] = useLocalStorageState<AskSiblingInput>(
    "kinsembly:tool:ask-sibling",
    DEFAULT_ASK_INPUT
  );
  const [variantIndex, setVariantIndex] = useState(0);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const validationError = !input.specificTask.trim()
    ? "Enter the specific task or responsibility you are asking your sibling to own."
    : null;

  const generated = useMemo(
    () => generateSiblingMessages(input, variantIndex),
    [input, variantIndex]
  );

  const exportText = [
    `Subject: ${generated.subjectLine}`,
    "",
    generated.fullMessage,
    "",
    "--- SHORT TEXT VERSION ---",
    generated.shortText,
  ].join("\n");

  const handleCopy = async (key: string, value: string) => {
    const ok = await copyToClipboard(value);
    if (ok) {
      setCopiedKey(key);
      trackEvent("tool_export", { label: `ask-sibling:${key}` });
      window.setTimeout(() => setCopiedKey(null), 2000);
    }
  };

  return (
    <ToolShell
      tool={tool}
      exportText={exportText}
      exportFilename="kinsembly-sibling-help-message.txt"
      onReset={() => {
        resetInput();
        setVariantIndex(0);
      }}
      assumptions={[
        "Uses deterministic, offline template generation right in your browser—no AI API keys or external servers are called.",
        "Focuses on one complete, time-bound request at a time so siblings can give a clear yes or no.",
      ]}
    >
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Form Inputs */}
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial lg:col-span-5 no-print">
          <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
            Customize your request
          </h2>

          <div className="mt-4 space-y-4">
            <div>
              <label htmlFor="ask-situation" className="block text-xs font-semibold text-[var(--color-navy)]">
                Situation
              </label>
              <select
                id="ask-situation"
                value={input.situation}
                onChange={(e) =>
                  setInput({ ...input, situation: e.target.value as HelpSituation })
                }
                className="mt-1.5 min-h-[42px] w-full rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm text-[var(--color-navy)]"
              >
                {Object.entries(SITUATION_LABELS).map(([k, label]) => (
                  <option key={k} value={k}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="ask-recipient" className="block text-xs font-semibold text-[var(--color-navy)]">
                  Sibling&apos;s name
                </label>
                <input
                  id="ask-recipient"
                  type="text"
                  value={input.recipientName}
                  onChange={(e) => setInput({ ...input, recipientName: e.target.value })}
                  className="mt-1.5 min-h-[40px] w-full rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm text-[var(--color-navy)]"
                />
              </div>
              <div>
                <label htmlFor="ask-parent" className="block text-xs font-semibold text-[var(--color-navy)]">
                  Parent reference
                </label>
                <input
                  id="ask-parent"
                  type="text"
                  value={input.parentRef}
                  onChange={(e) => setInput({ ...input, parentRef: e.target.value })}
                  placeholder="Mum, Dad, Mom"
                  className="mt-1.5 min-h-[40px] w-full rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm text-[var(--color-navy)]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="ask-task" className="block text-xs font-semibold text-[var(--color-navy)]">
                Specific complete task
              </label>
              <textarea
                id="ask-task"
                rows={2}
                value={input.specificTask}
                onChange={(e) => setInput({ ...input, specificTask: e.target.value })}
                placeholder="e.g., booking and confirming Mum's Tuesday clinic ride"
                className="mt-1.5 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 py-2 text-sm text-[var(--color-navy)]"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="ask-deadline" className="block text-xs font-semibold text-[var(--color-navy)]">
                  Reply / target deadline
                </label>
                <input
                  id="ask-deadline"
                  type="text"
                  value={input.deadline}
                  onChange={(e) => setInput({ ...input, deadline: e.target.value })}
                  className="mt-1.5 min-h-[40px] w-full rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm text-[var(--color-navy)]"
                />
              </div>
              <div>
                <label htmlFor="ask-sender" className="block text-xs font-semibold text-[var(--color-navy)]">
                  Your name (optional)
                </label>
                <input
                  id="ask-sender"
                  type="text"
                  value={input.senderName}
                  onChange={(e) => setInput({ ...input, senderName: e.target.value })}
                  className="mt-1.5 min-h-[40px] w-full rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm text-[var(--color-navy)]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="ask-context" className="block text-xs font-semibold text-[var(--color-navy)]">
                Neutral context (optional)
              </label>
              <input
                id="ask-context"
                type="text"
                value={input.contextNote}
                onChange={(e) => setInput({ ...input, contextNote: e.target.value })}
                placeholder="e.g., I'm already covering Tuesday appointments."
                className="mt-1.5 min-h-[40px] w-full rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm text-[var(--color-navy)]"
              />
            </div>

            <div>
              <p className="text-xs font-semibold text-[var(--color-navy)]">Preferred tone</p>
              <div className="mt-2 grid gap-2">
                {(Object.keys(TONE_LABELS) as HelpTone[]).map((tone) => (
                  <button
                    key={tone}
                    type="button"
                    onClick={() => setInput({ ...input, tone })}
                    className={`rounded-lg border p-3 text-left transition-colors cursor-pointer ${
                      input.tone === tone
                        ? "border-[var(--color-accent)] bg-[var(--color-accent-soft)]/50"
                        : "border-[var(--color-border)] bg-[var(--color-canvas)] hover:border-[var(--color-accent)]/50"
                    }`}
                  >
                    <p className="text-xs font-semibold text-[var(--color-navy)]">
                      {TONE_LABELS[tone].label}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[var(--color-ink-secondary)]">
                      {TONE_LABELS[tone].summary}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Generated Messages */}
        <div className="space-y-6 lg:col-span-7">
          {validationError ? (
            <div role="alert" className="flex items-center gap-2 rounded-xl border border-[#d6b3b3] bg-[#faf2f2] p-4 text-sm text-[#6b2626]">
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{validationError}</span>
            </div>
          ) : (
            <>
              <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial print-panel">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border-subtle)] pb-4">
                  <div>
                    <p className="text-xs font-semibold text-[var(--color-accent)] uppercase">
                      {TONE_LABELS[input.tone].label} · Email / Long Message
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[var(--color-navy)]">
                      Subject: {generated.subjectLine}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 no-print">
                    <button
                      type="button"
                      onClick={() => setVariantIndex((v) => v + 1)}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 py-1.5 text-xs font-semibold text-[var(--color-navy)] hover:border-[var(--color-accent)] cursor-pointer"
                    >
                      <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Regenerate Phrasing</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopy("full", generated.fullMessage)}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md bg-[var(--color-accent)] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[var(--color-accent-hover)] cursor-pointer"
                    >
                      {copiedKey === "full" ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                      <span>{copiedKey === "full" ? "Copied" : "Copy"}</span>
                    </button>
                  </div>
                </div>

                <pre className="mt-4 whitespace-pre-wrap font-sans text-sm leading-[1.7] text-[var(--color-navy)]">
                  {generated.fullMessage}
                </pre>
              </div>

              <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial print-panel">
                <div className="flex items-center justify-between gap-3 border-b border-[var(--color-border-subtle)] pb-3">
                  <p className="text-xs font-semibold text-[var(--color-accent)] uppercase">
                    Short Text / WhatsApp Version
                  </p>
                  <button
                    type="button"
                    onClick={() => handleCopy("short", generated.shortText)}
                    className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 py-1 text-xs font-semibold text-[var(--color-navy)] hover:border-[var(--color-accent)] no-print cursor-pointer"
                  >
                    {copiedKey === "short" ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copiedKey === "short" ? "Copied" : "Copy Text"}</span>
                  </button>
                </div>
                <p className="mt-4 text-sm leading-[1.7] text-[var(--color-navy)]">
                  {generated.shortText}
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </ToolShell>
  );
}
