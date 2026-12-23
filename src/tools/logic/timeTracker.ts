import { localIsoDate } from "../utils/dates";
export type TimeCategory =
  | "Direct Care & Meals"
  | "Appointments & Transport"
  | "Phone Calls & Scheduling"
  | "Paperwork & Billing"
  | "Errands & Home Upkeep"
  | "Sibling Updates & Coordination";

export const TIME_CATEGORIES: TimeCategory[] = [
  "Direct Care & Meals",
  "Appointments & Transport",
  "Phone Calls & Scheduling",
  "Paperwork & Billing",
  "Errands & Home Upkeep",
  "Sibling Updates & Coordination",
];

export interface TimeLogEntry {
  id: string;
  date: string;
  activity: string;
  category: TimeCategory;
  minutes: number;
}

const todayIso = () => localIsoDate();

export const DEFAULT_TIME_LOGS: TimeLogEntry[] = [
  {
    id: "tl-1",
    date: todayIso(),
    activity: "Called clinic to reschedule cardiology follow-up",
    category: "Phone Calls & Scheduling",
    minutes: 35,
  },
  {
    id: "tl-2",
    date: todayIso(),
    activity: "Weekly grocery delivery check & unpacking",
    category: "Errands & Home Upkeep",
    minutes: 75,
  },
];

export const FICTIONAL_TIME_LOGS: TimeLogEntry[] = [
  {
    id: "ex-1",
    date: todayIso(),
    activity: "Drove parent to lab test & waited",
    category: "Appointments & Transport",
    minutes: 135,
  },
  {
    id: "ex-2",
    date: todayIso(),
    activity: "Reviewed pharmacy & utility statements",
    category: "Paperwork & Billing",
    minutes: 50,
  },
  {
    id: "ex-3",
    date: todayIso(),
    activity: "Meal prep & fridge check",
    category: "Direct Care & Meals",
    minutes: 90,
  },
  {
    id: "ex-4",
    date: todayIso(),
    activity: "Sent update summary to siblings",
    category: "Sibling Updates & Coordination",
    minutes: 25,
  },
];

export interface TimeTrackerReport {
  totalMinutes: number;
  totalHours: number;
  avgMinutesPerEntry: number;
  byCategory: { category: TimeCategory; hours: number; pct: number }[];
  byWeek: { weekLabel: string; hours: number }[];
}

function getWeekStart(dateStr: string): string {
  const d = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(d.getTime())) return "Undated";
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  const monday = new Date(d.setDate(diff));
  return `Week of ${localIsoDate(monday)}`;
}

export function computeTimeReport(entries: TimeLogEntry[]): TimeTrackerReport {
  const totalMinutes = entries.reduce((sum, e) => sum + Math.max(0, e.minutes), 0);
  const totalHours = totalMinutes / 60;

  const catMap = new Map<TimeCategory, number>();
  const weekMap = new Map<string, number>();

  for (const e of entries) {
    catMap.set(e.category, (catMap.get(e.category) ?? 0) + e.minutes);
    const wk = getWeekStart(e.date);
    weekMap.set(wk, (weekMap.get(wk) ?? 0) + e.minutes);
  }

  const byCategory = Array.from(catMap.entries())
    .map(([category, mins]) => ({
      category,
      hours: mins / 60,
      pct: totalMinutes > 0 ? (mins / totalMinutes) * 100 : 0,
    }))
    .sort((a, b) => b.hours - a.hours);

  const byWeek = Array.from(weekMap.entries())
    .map(([weekLabel, mins]) => ({ weekLabel, hours: mins / 60 }))
    .sort((a, b) => b.weekLabel.localeCompare(a.weekLabel));

  return {
    totalMinutes,
    totalHours,
    avgMinutesPerEntry: entries.length > 0 ? totalMinutes / entries.length : 0,
    byCategory,
    byWeek,
  };
}

export function formatTimeTrackerReport(
  entries: TimeLogEntry[],
  report: TimeTrackerReport
): string {
  return [
    "KINSEMBLY — CAREGIVER TIME TRACKER REPORT",
    "--------------------------------------------------",
    `Logged activities: ${entries.length}`,
    `Total logged time: ${report.totalHours.toFixed(1)} hrs (${report.totalMinutes} min)`,
    "",
    "DISTRIBUTION BY CATEGORY:",
    ...report.byCategory.map(
      (c) => `- ${c.category}: ${c.hours.toFixed(1)} hrs (${c.pct.toFixed(0)}%)`
    ),
    "",
    "BY WEEK:",
    ...report.byWeek.map((w) => `- ${w.weekLabel}: ${w.hours.toFixed(1)} hrs`),
    "",
    "LOG ENTRIES:",
    ...entries.map(
      (e) => `- [${e.date}] ${e.activity} (${e.category}, ${e.minutes} min)`
    ),
  ].join("\n");
}
