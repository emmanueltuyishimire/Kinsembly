export type HelpSituation =
  | "routine_task"
  | "appointment_errand"
  | "long_distance_remote"
  | "respite_break"
  | "missed_commitment";

export type HelpTone = "warm" | "direct" | "firm";

export interface AskSiblingInput {
  recipientName: string;
  senderName: string;
  parentRef: string;
  situation: HelpSituation;
  specificTask: string;
  deadline: string;
  tone: HelpTone;
  contextNote: string;
}

export const SITUATION_LABELS: Record<HelpSituation, string> = {
  routine_task: "Take ownership of a recurring weekly task",
  appointment_errand: "Cover a specific appointment or errand",
  long_distance_remote: "Long-distance remote/administrative task",
  respite_break: "Respite / planned time-off coverage",
  missed_commitment: "Follow up on an unfulfilled offer or task",
};

export const TONE_LABELS: Record<HelpTone, { label: string; summary: string }> = {
  warm: {
    label: "Warm & Collaborative",
    summary: "Inviting, appreciative, low-friction phrasing for constructive siblings.",
  },
  direct: {
    label: "Direct & Clear",
    summary: "Neutral, concise, matter-of-fact wording focused on ownership and dates.",
  },
  firm: {
    label: "Firm & Respectful",
    summary: "Clear limit-setting when previous requests drifted or capacity is at its limit.",
  },
};

export const DEFAULT_ASK_INPUT: AskSiblingInput = {
  recipientName: "Alex",
  senderName: "Jordan",
  parentRef: "Mum",
  situation: "routine_task",
  specificTask: "ordering Mum's weekly groceries and confirming delivery",
  deadline: "Thursday at 5:00 PM",
  tone: "warm",
  contextNote: "I'm managing Tuesday clinic visits and weekday work hours are tight.",
};

export function generateSiblingMessages(
  input: AskSiblingInput,
  variantIndex: number
): { fullMessage: string; shortText: string; subjectLine: string } {
  const to = input.recipientName.trim() || "there";
  const from = input.senderName.trim() || "";
  const parent = input.parentRef.trim() || "our parent";
  const task = input.specificTask.trim() || "this caregiving task";
  const when = input.deadline.trim() || "this Friday";
  const context = input.contextNote.trim();
  const signOff = from ? `\n\nThanks,\n${from}` : "";

  const subjectBySituation: Record<HelpSituation, string> = {
    routine_task: `Coordinating ${parent}'s weekly care — one specific request`,
    appointment_errand: `Can you cover ${parent}'s upcoming task (${when})?`,
    long_distance_remote: `Remote task that would really help with ${parent}`,
    respite_break: `Planning coverage for ${parent} (${when})`,
    missed_commitment: `Checking in on ${parent}'s task (${when})`,
  };

  const contextSentence = context ? ` ${context}` : "";

  const templates: Record<HelpTone, string[]> = {
    warm: [
      `Hi ${to},\n\nI'm trying to get ${parent}'s weekly routine onto a steadier footing.${contextSentence} Would you be willing to take full ownership of ${task} going forward, starting by ${when}?\n\nHaving that completely off my plate would make a real difference. Please let me know by ${when} if this works on your schedule so I can plan accordingly.${signOff}`,
      `Hey ${to},\n\nQuick question about ${parent}'s schedule.${contextSentence} Could you take charge of ${task} and confirm once it's set by ${when}? Knowing you've got that piece handled start-to-finish would really help lighten the weekly load.${signOff}`,
    ],
    direct: [
      `Hi ${to},\n\nTo keep ${parent}'s care organized, I need someone else to own ${task}.${contextSentence}\n\nCan you take this on and confirm completion by ${when}? Please reply yes or no so I know whether it is covered or if we need another arrangement.${signOff}`,
      `Hi ${to},\n\nI'm reviewing ${parent}'s weekly responsibilities and cannot continue covering ${task}.${contextSentence} Are you able to handle ${task} by ${when}? Let me know either way so we don't leave a gap.${signOff}`,
    ],
    firm: [
      `Hi ${to},\n\nI've reached my realistic limit with what I can cover alone for ${parent}.${contextSentence} I cannot continue absorbing ${task}.\n\nStarting by ${when}, I need you to take ownership of ${task} or help arrange an outside alternative. Please reply by ${when} with what you can reliably commit to.${signOff}`,
      `Hi ${to},\n\nTo protect ${parent}'s routine and keep things sustainable on my end, I have to step back from ${task}.${contextSentence} Can you step in to own ${task} reliably starting ${when}? If not, we'll need to look at paid or outside support for that piece.${signOff}`,
    ],
  };

  const situationLead: Record<HelpSituation, string> = {
    routine_task: "",
    appointment_errand: "",
    long_distance_remote: "Even from a distance, owning ",
    respite_break: "I need to take a planned break and ensure safe coverage. ",
    missed_commitment: "Following up on our earlier plan—",
  };

  const options = templates[input.tone];
  let fullMessage = options[variantIndex % options.length];

  if (input.situation === "respite_break" && variantIndex % 2 === 0) {
    fullMessage = `Hi ${to},\n\n${situationLead.respite_break}${contextSentence} Could you cover ${task} by ${when} so ${parent} is safely supported while I step away?\n\nPlease confirm by ${when} so I know whether backup is solid.${signOff}`;
  } else if (input.situation === "missed_commitment") {
    fullMessage = `Hi ${to},\n\n${situationLead.missed_commitment}we had discussed ${task} for ${parent}.${contextSentence} Could you confirm by ${when} whether you are still able to complete it, or let me know if I need to make another plan?${signOff}`;
  }

  const shortText =
    input.tone === "warm"
      ? `Hi ${to} — could you take ownership of ${task} for ${parent} by ${when}? Let me know if that works for you!`
      : input.tone === "direct"
        ? `Hi ${to}, can you own ${task} for ${parent} and confirm by ${when}? Please let me know yes or no so it's covered.`
        : `Hi ${to}, I can no longer cover ${task} for ${parent}. Can you take this on reliably by ${when}, or should we arrange outside help?`;

  return {
    subjectLine: subjectBySituation[input.situation],
    fullMessage,
    shortText,
  };
}
