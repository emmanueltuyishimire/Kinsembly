export interface BoundaryInput {
  canContinue: string[];
  cannotTakeOn: string[];
  mustChange: string[];
  alternatives: string[];
  effectiveDate: string;
  parentRef: string;
}

export const DEFAULT_BOUNDARY_INPUT: BoundaryInput = {
  canContinue: [
    "Tuesday medical appointments and weekly pill-organizer checks",
    "One planned weekly update message every Sunday",
  ],
  cannotTakeOn: [
    "Last-minute weekday errands during my 9–5 workday",
    "Being the sole default on-call contact every weekend",
  ],
  mustChange: [
    "Someone else needs to own grocery deliveries and Saturday check-ins",
  ],
  alternatives: [
    "Set up recurring grocery delivery paid from our parent's food budget",
    "Rotate Saturday check-ins or arrange a vetted local companion service",
  ],
  effectiveDate: "the 1st of next month",
  parentRef: "Mum",
};

export function generateBoundaryStatements(input: BoundaryInput): {
  spokenStatement: string;
  writtenMessage: string;
  personalAnchor: string;
} {
  const parent = input.parentRef.trim() || "our parent";
  const when = input.effectiveDate.trim() || "next month";
  const keepList = input.canContinue.filter(Boolean);
  const stopList = input.cannotTakeOn.filter(Boolean);
  const changeList = input.mustChange.filter(Boolean);
  const altList = input.alternatives.filter(Boolean);

  const keepText =
    keepList.length > 0 ? keepList.join("; ") : "core scheduled routines within my capacity";
  const stopText =
    stopList.length > 0 ? stopList.join("; ") : "unplanned urgent errands during work hours";
  const changeText =
    changeList.length > 0 ? changeList.join("; ") : "how weekend and errand tasks are covered";
  const altText =
    altList.length > 0 ? altList.map((a) => `- ${a}`).join("\n") : "- Discuss shared coverage or outside delivery options";

  const spokenStatement = `I want ${parent}'s care to stay steady and sustainable. Starting ${when}, I can continue ${keepText}. What I can no longer absorb is ${stopText}. What needs to change: ${changeText}. Let's look at these practical options together.`;

  const writtenMessage = `Hi everyone,\n\nI'm sharing a clear update on what I can realistically sustain for ${parent}'s care starting ${when}.\n\nWhat I can continue covering reliably:\n${keepList.map((k) => `- ${k}`).join("\n") || "- Scheduled core tasks"}\n\nWhat I can no longer take on:\n${stopList.map((s) => `- ${s}`).join("\n") || "- Unplanned weekday/weekend overflow"}\n\nPractical alternatives we can choose from:\n${altText}\n\nPlease reply by Friday with which piece you can own or support so ${parent} has reliable coverage.`;

  const personalAnchor = `Personal Boundary Reminder: I am continuing ${keepText}. When guilt shows up around ${stopText}, I will redirect to our agreed alternatives rather than absorbing it silently.`;

  return { spokenStatement, writtenMessage, personalAnchor };
}
