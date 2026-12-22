export type Weekday = "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun";
export type TimeSlot = "Morning" | "Afternoon" | "Evening";

export const WEEKDAYS: Weekday[] = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
export const TIME_SLOTS: TimeSlot[] = ["Morning", "Afternoon", "Evening"];

export interface ScheduledCareTask {
  id: string;
  task: string;
  day: Weekday;
  slot: TimeSlot;
  owner: string;
  durationMinutes: number;
  backupOption: string;
}

export const DEFAULT_SCHEDULE_TASKS: ScheduledCareTask[] = [
  {
    id: "sch-1",
    task: "Weekly pill-box check & clinic call",
    day: "Mon",
    slot: "Morning",
    owner: "You (Primary)",
    durationMinutes: 45,
    backupOption: "Sibling A",
  },
  {
    id: "sch-2",
    task: "Online grocery order & delivery slot",
    day: "Thu",
    slot: "Evening",
    owner: "Sibling A",
    durationMinutes: 40,
    backupOption: "Auto-reorder list",
  },
  {
    id: "sch-3",
    task: "Errands & household safety walk-through",
    day: "Sat",
    slot: "Morning",
    owner: "You (Primary)",
    durationMinutes: 120,
    backupOption: "",
  },
];

export interface ScheduleConflict {
  type: "same_slot_overlap" | "missing_backup" | "heavy_day";
  message: string;
}

export function analyzeSchedule(tasks: ScheduledCareTask[]): {
  conflicts: ScheduleConflict[];
  totalWeeklyHours: number;
} {
  const conflicts: ScheduleConflict[] = [];
  const slotOwnerMap = new Map<string, ScheduledCareTask[]>();
  const dayMinutesMap = new Map<Weekday, number>();

  for (const t of tasks) {
    const key = `${t.day}::${t.slot}::${t.owner.trim().toLowerCase()}`;
    const list = slotOwnerMap.get(key) ?? [];
    list.push(t);
    slotOwnerMap.set(key, list);

    dayMinutesMap.set(t.day, (dayMinutesMap.get(t.day) ?? 0) + t.durationMinutes);

    if (!t.backupOption.trim()) {
      conflicts.push({
        type: "missing_backup",
        message: `"${t.task}" (${t.day} ${t.slot}) has no backup option listed.`,
      });
    }
  }

  for (const [, list] of slotOwnerMap.entries()) {
    if (list.length > 1) {
      conflicts.push({
        type: "same_slot_overlap",
        message: `${list[0].owner} has ${list.length} overlapping tasks on ${list[0].day} ${list[0].slot}.`,
      });
    }
  }

  for (const [day, mins] of dayMinutesMap.entries()) {
    if (mins > 240) {
      conflicts.push({
        type: "heavy_day",
        message: `${day} has ${(mins / 60).toFixed(1)} hours of scheduled care—consider spreading tasks across the week.`,
      });
    }
  }

  const totalWeeklyHours =
    tasks.reduce((sum, t) => sum + Math.max(0, t.durationMinutes), 0) / 60;

  return { conflicts, totalWeeklyHours };
}

export function formatScheduleReport(tasks: ScheduledCareTask[]): string {
  return [
    "KINSEMBLY — WEEKLY CAREGIVING SCHEDULE",
    "--------------------------------------------------",
    ...WEEKDAYS.flatMap((day) => {
      const dayTasks = tasks.filter((t) => t.day === day);
      if (dayTasks.length === 0) return [];
      return [
        `${day.toUpperCase()}:`,
        ...dayTasks.map(
          (t) =>
            `  - [${t.slot}] ${t.task} (${t.durationMinutes} min) | Owner: ${t.owner} | Backup: ${t.backupOption || "None"}`
        ),
      ];
    }),
  ].join("\n");
}
