/** Plain-language guidance shown on each tool page, keyed by tool slug. */
export interface ToolGuide {
  whoFor: string;
  youNeed: string;
  youGet: string;
  useIt: string;
  cannot: string;
}

export const TOOL_GUIDES: Record<string, ToolGuide> = {
  "caregiver-workload-calculator": {
    whoFor:
      "You, if you are doing much of the care and it is hard to explain how much.",
    youNeed:
      "Your caregiving tasks, how often each happens, roughly how long it takes, and who does it now.",
    youGet:
      "Estimated hours per week and month, each person's share, behind-the-scenes work, and tasks with no owner.",
    useIt:
      "Bring the summary to a sibling conversation, then pick one unassigned or time-heavy task to ask someone to take.",
    cannot:
      "It only counts what you enter. It cannot measure worry or emotional strain, or decide what is fair.",
  },
  "caregiver-time-tracker": {
    whoFor:
      "You, if your week disappears into small tasks and you want a record rather than an estimate.",
    youNeed:
      "A date, a short description, a category and the minutes, each time you do something.",
    youGet:
      "Total logged time, a breakdown by category, and weekly totals.",
    useIt:
      "Log for one or two ordinary weeks, then show the categories that take the most time to your family.",
    cannot:
      "It only reflects what you remember to log, and it is not proof for pay, tax or legal purposes.",
  },
  "caregiver-capacity-assessment": {
    whoFor:
      "You, if you keep saying yes and are not sure there is any room left.",
    youNeed:
      "Your weekly hours for sleep, paid work, your own household, personal time and caregiving.",
    youGet:
      "The hours left over or over your limit, and ideas for what to keep, share, reduce or get support with.",
    useIt:
      "If you are over, choose one thing to hand off or simplify before adding anything new.",
    cannot:
      "It is a time estimate, not a burnout or health assessment. If you are struggling, speak with a qualified professional.",
  },
  "sibling-contribution-comparison": {
    whoFor:
      "You, before a sibling conversation where the facts need to be on the table.",
    youNeed:
      "Each person's distance, available hours, current care hours, money contributed each month, and tasks.",
    youGet:
      "A side-by-side view of who is doing what, each person's margin, and responsibilities nobody owns.",
    useIt:
      "Use the unassigned list as the agenda: which of these can someone take, including from far away?",
    cannot:
      "It cannot judge anyone's effort or circumstances. Hours and money you enter for others are your estimate until they confirm them.",
  },
  "caregiving-task-assignment": {
    whoFor:
      "Families with at least one other person who might take something on.",
    youNeed:
      "Family members, their distance, hours and willingness, plus the tasks that need an owner.",
    youGet:
      "A draft owner and backup for each task, with a note where someone's hours are stretched.",
    useIt:
      "Send it as a proposal, and count a task as covered only when the person named says yes.",
    cannot:
      "It does not know your family's history or skills, and it cannot commit anyone.",
  },
  "sibling-meeting-planner": {
    whoFor:
      "Anyone about to get siblings on a call or around a table about a parent's care.",
    youNeed:
      "Why you are meeting, how long you have, who is coming, and your concerns, open issues and hoped-for outcomes.",
    youGet:
      "A timed agenda, discussion questions and a follow-up checklist.",
    useIt:
      "Share the agenda beforehand, then send a short written recap with owners and deadlines.",
    cannot:
      "It cannot make anyone attend or keep the discussion calm. A neutral facilitator may help if talks break down.",
  },
  "family-commitment-tracker": {
    whoFor:
      "You, if promises get lost in messages or you are the one who always has to remember.",
    youNeed:
      "Each agreed task, the person responsible, a deadline and a backup.",
    youGet:
      "Overdue, unowned and upcoming items, plus a calm follow-up message you can copy.",
    useIt:
      "Check it once a week. Move anything essential away from someone who keeps missing it.",
    cannot:
      "It does not send reminders or sync with your family. It is saved only in this browser.",
  },
  "ask-sibling-for-help": {
    whoFor:
      "You, if you know you need help but dread writing the message.",
    youNeed:
      "Your sibling's name, one complete task, a date to reply by, and the tone you want.",
    youGet:
      "A longer message and a short text you can copy and edit.",
    useIt:
      "Edit it until it sounds like you, send one request, and note the answer in the Commitment Tracker.",
    cannot:
      "It cannot predict how your sibling will respond. A clear request can still get a no.",
  },
  "caregiver-boundary-builder": {
    whoFor:
      "You, if the current arrangement is not something you can sustain.",
    youNeed:
      "What you can continue, what you cannot, what must change, possible alternatives and a start date.",
    youGet:
      "A short spoken statement and a written update to family.",
    useIt:
      "Give as much notice as you can, and arrange cover for anything essential to your parent's safety before you step back.",
    cannot:
      "It is not legal advice and does not change any legal duty you may have. It cannot make others accept your limit.",
  },
  "family-conversation-builder": {
    whoFor:
      "You, if past conversations have turned into arguments or gone nowhere.",
    youNeed:
      "The topic, your sibling's name, one factual concern, one request and the reaction you expect.",
    youGet:
      "An opening, your concern, your request, a reply to pushback and follow-up steps.",
    useIt:
      "Read it aloud once, keep the parts that sound like you, and agree a date to check back.",
    cannot:
      "It is a preparation aid, not mediation or therapy, and real conversations rarely follow a script.",
  },
  "caregiver-respite-planner": {
    whoFor:
      "You, if you need time off but are afraid something will be missed.",
    youNeed:
      "Your break dates, possible helpers, and each task that needs cover, marked essential or not.",
    youGet:
      "A list of covered and uncovered tasks and a handoff checklist.",
    useIt:
      "Get a clear yes from each helper and fill every essential gap before you go.",
    cannot:
      "It cannot confirm that a helper is able or qualified, or assess your parent's care needs.",
  },
  "backup-care-planner": {
    whoFor:
      "Families where one missed day would cause a problem.",
    youNeed:
      "Each responsibility, its usual owner, a backup person and when they are available.",
    youGet:
      "A table showing which responsibilities have a backup and which essential ones do not.",
    useIt:
      "Ask each backup to confirm, then start with the essential rows that have nobody.",
    cannot:
      "It cannot guarantee anyone will be available, and it is not an emergency plan. In an emergency, call your local emergency number.",
  },
  "caregiving-schedule-builder": {
    whoFor:
      "Families with repeating tasks that currently live in one person's head.",
    youNeed:
      "Each task, its day and time of day, who does it, how long it takes and a backup.",
    youGet:
      "A weekly view with warnings for overlaps, missing backups and heavy days.",
    useIt:
      "Share the week with the people named and move tasks off the days that are piling up on you.",
    cannot:
      "It does not sync with calendars or send reminders, and it only flags what the entries show.",
  },
  "family-care-expense-calculator": {
    whoFor:
      "Families who have informally agreed to share some costs.",
    youNeed:
      "Each shared expense, who paid it, each person's agreed percentage and any money sent.",
    youGet:
      "Total expenses and how far each person is ahead of or behind their agreed share.",
    useIt:
      "Review it together at a set time, and settle up in whatever way you agreed.",
    cannot:
      "It creates no debt and is not tax, legal or estate advice. It starts with three sample contributors whose names cannot yet be edited.",
  },
  "caregiving-responsibility-decision": {
    whoFor:
      "You, if a single responsibility is weighing on you and you do not know what to do with it.",
    youNeed:
      "The task, its weekly hours, how important it is for safety, and whether others or outside help are realistic.",
    youGet:
      "A suggested direction, the reason for it, safety cautions and next steps.",
    useIt:
      "Treat it as a starting point and take the first next step this week.",
    cannot:
      "It follows simple rules from your answers. It cannot assess your parent's health or safety.",
  },
};
