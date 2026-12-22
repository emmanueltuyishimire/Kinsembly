import { useMemo, useState } from "react";
import { Check, Copy } from "lucide-react";
import { ToolShell } from "../../components/tools/ToolShell";
import { getToolBySlug } from "../../data/toolsRegistry";
import {
  DEFAULT_BOUNDARY_INPUT,
  generateBoundaryStatements,
  type BoundaryInput,
} from "../logic/boundaryBuilder";
import { copyToClipboard, useLocalStorageState } from "../utils/exportUtils";

export function BoundaryBuilderTool() {
  const tool = getToolBySlug("caregiver-boundary-builder")!;
  const [input, setInput, resetInput] = useLocalStorageState<BoundaryInput>(
    "kinsembly:tool:boundary-builder",
    DEFAULT_BOUNDARY_INPUT
  );
  const [copied, setCopied] = useState(false);

  const output = useMemo(() => generateBoundaryStatements(input), [input]);
  const exportText = [
    "SPOKEN BOUNDARY STATEMENT:",
    output.spokenStatement,
    "",
    "WRITTEN MESSAGE:",
    output.writtenMessage,
    "",
    output.personalAnchor,
  ].join("\n");

  const handleCopyWritten = async () => {
    const ok = await copyToClipboard(output.writtenMessage);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <ToolShell
      tool={tool}
      exportText={exportText}
      exportFilename="kinsembly-boundary-statement.txt"
      onReset={resetInput}
      assumptions={[
        "Pairs every boundary with what you CAN continue safely and practical alternatives to discuss—protecting essential parent care.",
      ]}
    >
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial lg:col-span-5 no-print">
          <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
            Define your realistic boundaries
          </h2>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="bb-parent" className="block text-xs font-semibold text-[var(--color-navy)]">
                Parent reference
              </label>
              <input
                id="bb-parent"
                type="text"
                value={input.parentRef}
                onChange={(e) => setInput({ ...input, parentRef: e.target.value })}
                className="mt-1 min-h-[38px] w-full rounded border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm"
              />
            </div>
            <div>
              <label htmlFor="bb-date" className="block text-xs font-semibold text-[var(--color-navy)]">
                Transition / start date
              </label>
              <input
                id="bb-date"
                type="text"
                value={input.effectiveDate}
                onChange={(e) => setInput({ ...input, effectiveDate: e.target.value })}
                className="mt-1 min-h-[38px] w-full rounded border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm"
              />
            </div>
          </div>

          <div>
            <label htmlFor="bb-keep" className="block text-xs font-semibold text-[var(--color-navy)]">
              What I can continue doing safely (one per line)
            </label>
            <textarea
              id="bb-keep"
              rows={3}
              value={input.canContinue.join("\n")}
              onChange={(e) => setInput({ ...input, canContinue: e.target.value.split("\n") })}
              className="mt-1 w-full rounded border border-[var(--color-border)] bg-[var(--color-canvas)] p-2.5 text-sm"
            />
          </div>

          <div>
            <label htmlFor="bb-stop" className="block text-xs font-semibold text-[var(--color-navy)]">
              What I cannot take on (one per line)
            </label>
            <textarea
              id="bb-stop"
              rows={3}
              value={input.cannotTakeOn.join("\n")}
              onChange={(e) => setInput({ ...input, cannotTakeOn: e.target.value.split("\n") })}
              className="mt-1 w-full rounded border border-[var(--color-border)] bg-[var(--color-canvas)] p-2.5 text-sm"
            />
          </div>

          <div>
            <label htmlFor="bb-change" className="block text-xs font-semibold text-[var(--color-navy)]">
              What must change (one per line)
            </label>
            <textarea
              id="bb-change"
              rows={2}
              value={input.mustChange.join("\n")}
              onChange={(e) => setInput({ ...input, mustChange: e.target.value.split("\n") })}
              className="mt-1 w-full rounded border border-[var(--color-border)] bg-[var(--color-canvas)] p-2.5 text-sm"
            />
          </div>

          <div>
            <label htmlFor="bb-alts" className="block text-xs font-semibold text-[var(--color-navy)]">
              Practical alternatives to discuss (one per line)
            </label>
            <textarea
              id="bb-alts"
              rows={3}
              value={input.alternatives.join("\n")}
              onChange={(e) => setInput({ ...input, alternatives: e.target.value.split("\n") })}
              className="mt-1 w-full rounded border border-[var(--color-border)] bg-[var(--color-canvas)] p-2.5 text-sm"
            />
          </div>
        </div>

        <div className="space-y-6 lg:col-span-7">
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial print-panel">
            <p className="text-xs font-semibold text-[var(--color-accent)] uppercase">
              Spoken Boundary Statement
            </p>
            <p className="mt-3 text-base leading-[1.7] text-[var(--color-navy)]">
              &ldquo;{output.spokenStatement}&rdquo;
            </p>
          </div>

          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial print-panel">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--color-border-subtle)] pb-3">
              <p className="text-xs font-semibold text-[var(--color-accent)] uppercase">
                Written Email / Group Update
              </p>
              <button
                type="button"
                onClick={handleCopyWritten}
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded bg-[var(--color-accent)] px-3 text-xs font-semibold text-white no-print cursor-pointer"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? "Copied" : "Copy Message"}</span>
              </button>
            </div>
            <pre className="mt-4 whitespace-pre-wrap font-sans text-sm leading-[1.7] text-[var(--color-navy)]">
              {output.writtenMessage}
            </pre>
          </div>

          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-sage)]/55 p-5 print-panel">
            <p className="text-xs font-semibold text-[var(--color-navy)]">
              {output.personalAnchor}
            </p>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}
