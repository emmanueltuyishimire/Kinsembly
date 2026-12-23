import { useMemo, useState, type FormEvent } from "react";
import { AlertCircle, Plus, Trash2 } from "lucide-react";
import { ToolShell } from "../../components/tools/ToolShell";
import { getToolBySlug } from "../../data/toolsRegistry";
import {
  DEFAULT_CONTRIBUTORS,
  DEFAULT_EXPENSES,
  computeExpenseSummary,
  formatExpenseReport,
  type ExpenseContributor,
  type SharedCareExpense,
} from "../logic/expenseCalculator";
import { useLocalStorageState } from "../utils/exportUtils";

export function ExpenseCalculatorTool() {
  const tool = getToolBySlug("family-care-expense-calculator")!;
  const [contributors, setContributors, resetContributors] = useLocalStorageState<
    ExpenseContributor[]
  >("kinsembly:tool:exp-contributors", DEFAULT_CONTRIBUTORS);
  const [expenses, setExpenses, resetExpenses] = useLocalStorageState<
    SharedCareExpense[]
  >("kinsembly:tool:exp-items", DEFAULT_EXPENSES);

  const [desc, setDesc] = useState("");
  const [amount, setAmount] = useState("");
  const [paidById, setPaidById] = useState(contributors[0]?.id ?? "c1");
  const [error, setError] = useState<string | null>(null);

  const summary = useMemo(
    () => computeExpenseSummary(contributors, expenses),
    [contributors, expenses]
  );
  const reportText = useMemo(() => formatExpenseReport(summary), [summary]);

  const handleAddExpense = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    const val = Number(amount);
    if (!desc.trim()) {
      setError("Please describe the shared expense.");
      return;
    }
    if (!Number.isFinite(val) || val <= 0) {
      setError("Expense amount must be greater than $0.");
      return;
    }
    setExpenses((prev) => [
      ...prev,
      {
        id: `exp-${Date.now()}`,
        description: desc.trim(),
        amount: val,
        paidById,
        category: "Shared Care",
      },
    ]);
    setDesc("");
    setAmount("");
  };

  return (
    <ToolShell
      tool={tool}
      exportText={reportText}
      exportFilename="kinsembly-expense-sharing-summary.txt"
      onReset={() => {
        resetContributors();
        resetExpenses();
      }}
      assumptions={[
        "Informal family math only: compares direct payments + transfers against agreed split percentages.",
        "Results are NOT legally owed debt, tax advice, estate accounting, or financial counsel.",
      ]}
    >
      <div className="mb-6 rounded-xl border border-[var(--color-warn-border)] bg-[var(--color-warn-bg)] p-4 text-xs leading-relaxed text-[var(--color-warn-ink)]">
        <strong>Informal planning notice:</strong> This calculator tracks
        voluntary, informally agreed family cost-sharing. It does not create
        legally enforceable debts or constitute financial, legal, or tax advice.
      </div>

      <div className="grid gap-4 sm:grid-cols-2 print-panel">
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-editorial">
          <p className="text-xs font-semibold text-[var(--color-ink-muted)] uppercase">
            Total Recorded Care Expenses
          </p>
          <p className="mt-1 font-display text-3xl font-medium text-[var(--color-navy)] tabular-nums">
            ${summary.totalExpenses.toFixed(2)}
          </p>
        </div>
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-editorial">
          <p className="text-xs font-semibold text-[var(--color-ink-muted)] uppercase">
            Agreed Split Total
          </p>
          <p
            className={`mt-1 font-display text-3xl font-medium tabular-nums ${
              Math.round(summary.sharePctTotal) === 100
                ? "text-[var(--color-accent)]"
                : "text-[var(--color-warn-ink)]"
            }`}
          >
            {summary.sharePctTotal.toFixed(0)}%
          </p>
          {Math.round(summary.sharePctTotal) !== 100 ? (
            <p className="mt-1 text-xs text-[var(--color-warn-ink)]">
              Adjust contributor percentages below so they total 100%.
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-6">
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial print-panel">
            <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
              Contributors &amp; Agreed Shares
            </h2>
            <div className="mt-4 space-y-3">
              {contributors.map((c) => {
                const row = summary.rows.find((r) => r.id === c.id);
                return (
                  <div
                    key={c.id}
                    className="rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-canvas)] p-3.5 text-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-[var(--color-navy)]">
                        {c.name}
                      </span>
                      {row ? (
                        <span
                          className={`font-semibold tabular-nums ${
                            row.netBalance >= 0
                              ? "text-[var(--color-accent)]"
                              : "text-[var(--color-warn-ink)]"
                          }`}
                        >
                          {row.netBalance >= 0
                            ? `+$${row.netBalance.toFixed(2)} ahead of agreed share`
                            : `-$${Math.abs(row.netBalance).toFixed(2)} remaining agreed share`}
                        </span>
                      ) : null}
                    </div>
                    <div className="mt-2.5 grid grid-cols-2 gap-2 no-print">
                      <div>
                        <label htmlFor={`pct-${c.id}`} className="block text-[11px] text-[var(--color-ink-muted)]">
                          Agreed split %
                        </label>
                        <input
                          id={`pct-${c.id}`}
                          type="number"
                          min={0}
                          max={100}
                          value={c.agreedSharePct}
                          onChange={(e) =>
                            setContributors((prev) =>
                              prev.map((x) =>
                                x.id === c.id
                                  ? { ...x, agreedSharePct: Math.max(0, Number(e.target.value)) }
                                  : x
                              )
                            )
                          }
                          className="mt-1 min-h-[34px] w-full rounded border border-[var(--color-border)] bg-white px-2 text-xs tabular-nums"
                        />
                      </div>
                      <div>
                        <label htmlFor={`paid-${c.id}`} className="block text-[11px] text-[var(--color-ink-muted)]">
                          Payments sent ($)
                        </label>
                        <input
                          id={`paid-${c.id}`}
                          type="number"
                          min={0}
                          value={c.paymentsReceivedTowardPool}
                          onChange={(e) =>
                            setContributors((prev) =>
                              prev.map((x) =>
                                x.id === c.id
                                  ? {
                                      ...x,
                                      paymentsReceivedTowardPool: Math.max(
                                        0,
                                        Number(e.target.value)
                                      ),
                                    }
                                  : x
                              )
                            )
                          }
                          className="mt-1 min-h-[34px] w-full rounded border border-[var(--color-border)] bg-white px-2 text-xs tabular-nums"
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-6">
          <form
            onSubmit={handleAddExpense}
            noValidate
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial no-print"
          >
            <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
              Record shared expense
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <input
                type="text"
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                placeholder="Expense description"
                aria-label="Expense description"
                className="min-h-[40px] rounded border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm sm:col-span-2"
              />
              <input
                type="number"
                step="0.01"
                min="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="$ Amount"
                aria-label="Expense amount"
                className="min-h-[40px] rounded border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm tabular-nums"
              />
              <select
                value={paidById}
                onChange={(e) => setPaidById(e.target.value)}
                aria-label="Paid by"
                className="min-h-[40px] rounded border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 text-sm sm:col-span-2"
              >
                {contributors.map((c) => (
                  <option key={c.id} value={c.id}>
                    Paid by {c.name}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded bg-[var(--color-accent)] px-4 text-sm font-semibold text-white cursor-pointer"
              >
                <Plus className="h-4 w-4" /> Add
              </button>
            </div>
            {error ? (
              <div role="alert" className="mt-2 flex items-center gap-1.5 text-xs text-[#6b2626]">
                <AlertCircle className="h-4 w-4" />
                <span>{error}</span>
              </div>
            ) : null}
          </form>

          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial print-panel">
            <h2 className="font-display text-lg font-medium text-[var(--color-navy)]">
              Expense Log ({expenses.length})
            </h2>
            {expenses.length === 0 ? (
              <p className="mt-3 text-sm text-[var(--color-ink-secondary)]">
                No shared expenses recorded yet.
              </p>
            ) : null}
            <ul className="mt-3 divide-y divide-[var(--color-border-subtle)] text-sm">
              {expenses.map((exp) => {
                const payer =
                  contributors.find((c) => c.id === exp.paidById)?.name ?? "Unknown";
                return (
                  <li key={exp.id} className="flex items-center justify-between gap-2 py-2.5">
                    <div>
                      <p className="font-medium text-[var(--color-navy)]">{exp.description}</p>
                      <p className="text-xs text-[var(--color-ink-muted)]">
                        Paid by {payer}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-[var(--color-navy)] tabular-nums">
                        ${exp.amount.toFixed(2)}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setExpenses((prev) => prev.filter((x) => x.id !== exp.id))
                        }
                        aria-label={`Remove ${exp.description}`}
                        className="text-[var(--color-ink-muted)] hover:text-[#6b2626] no-print cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}
