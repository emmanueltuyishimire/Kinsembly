export interface ExpenseContributor {
  id: string;
  name: string;
  agreedSharePct: number;
  paymentsReceivedTowardPool: number;
}

export interface SharedCareExpense {
  id: string;
  description: string;
  amount: number;
  paidById: string;
  category: string;
}

export const DEFAULT_CONTRIBUTORS: ExpenseContributor[] = [
  { id: "c1", name: "You (Primary)", agreedSharePct: 34, paymentsReceivedTowardPool: 0 },
  { id: "c2", name: "Sibling A", agreedSharePct: 33, paymentsReceivedTowardPool: 50 },
  { id: "c3", name: "Sibling B", agreedSharePct: 33, paymentsReceivedTowardPool: 0 },
];

export const DEFAULT_EXPENSES: SharedCareExpense[] = [
  {
    id: "ex1",
    description: "Weekly groceries & household toiletries",
    amount: 240,
    paidById: "c1",
    category: "Groceries & Supplies",
  },
  {
    id: "ex2",
    description: "Prescription co-pays & medical supplies",
    amount: 95,
    paidById: "c1",
    category: "Health & Pharmacy",
  },
  {
    id: "ex3",
    description: "Biweekly home cleaning service",
    amount: 160,
    paidById: "c2",
    category: "Home Help",
  },
];

export interface ExpenseSummary {
  totalExpenses: number;
  sharePctTotal: number;
  rows: {
    id: string;
    name: string;
    agreedSharePct: number;
    agreedAmount: number;
    directPaid: number;
    paymentsSent: number;
    netBalance: number; // positive = over-contributed / owed back informally; negative = outstanding agreed amount
  }[];
}

export function computeExpenseSummary(
  contributors: ExpenseContributor[],
  expenses: SharedCareExpense[]
): ExpenseSummary {
  const totalExpenses = expenses.reduce((sum, e) => sum + Math.max(0, e.amount), 0);
  const sharePctTotal = contributors.reduce((sum, c) => sum + Math.max(0, c.agreedSharePct), 0);

  const rows = contributors.map((c) => {
    const directPaid = expenses
      .filter((e) => e.paidById === c.id)
      .reduce((sum, e) => sum + Math.max(0, e.amount), 0);
    const normalizedShare = sharePctTotal > 0 ? c.agreedSharePct / 100 : 0;
    const agreedAmount = totalExpenses * normalizedShare;
    const totalContributed = directPaid + Math.max(0, c.paymentsReceivedTowardPool);
    const netBalance = totalContributed - agreedAmount;

    return {
      id: c.id,
      name: c.name,
      agreedSharePct: c.agreedSharePct,
      agreedAmount,
      directPaid,
      paymentsSent: c.paymentsReceivedTowardPool,
      netBalance,
    };
  });

  return { totalExpenses, sharePctTotal, rows };
}

export function formatExpenseReport(summary: ExpenseSummary): string {
  return [
    "KINSEMBLY — FAMILY CARE EXPENSE SHARING SUMMARY",
    "NOTE: Informal family planning record only — NOT legally owed debt, financial, or tax advice.",
    "--------------------------------------------------",
    `Total shared expenses recorded: $${summary.totalExpenses.toFixed(2)}`,
    `Sum of agreed share percentages: ${summary.sharePctTotal.toFixed(0)}%`,
    "",
    "INDIVIDUAL SUMMARIES:",
    ...summary.rows.map(
      (r) =>
        `- ${r.name} (${r.agreedSharePct}% agreed = $${r.agreedAmount.toFixed(2)}): Paid directly $${r.directPaid.toFixed(2)} + Transfers $${r.paymentsSent.toFixed(2)} | Informal balance: ${r.netBalance >= 0 ? `+$${r.netBalance.toFixed(2)} (ahead of agreed share)` : `-$${Math.abs(r.netBalance).toFixed(2)} (remaining agreed share)`}`
    ),
  ].join("\n");
}
