export type ConversationTopic =
  | "unequal_workload"
  | "missed_promises"
  | "respite_break"
  | "shared_expenses"
  | "setting_limits";

export type PushbackType =
  | "too_far"
  | "too_busy"
  | "exaggerating"
  | "silent_avoidance";

export interface ConversationInput {
  topic: ConversationTopic;
  siblingName: string;
  parentRef: string;
  groundedConcern: string;
  specificRequest: string;
  anticipatedPushback: PushbackType;
}

export const TOPIC_LABELS: Record<ConversationTopic, string> = {
  unequal_workload: "Addressing unequal caregiving workload",
  missed_promises: "Addressing repeatedly broken promises",
  respite_break: "Requesting respite / planned time off",
  shared_expenses: "Discussing shared out-of-pocket expenses",
  setting_limits: "Communicating a new personal boundary",
};

export const PUSHBACK_LABELS: Record<PushbackType, string> = {
  too_far: '"I live too far away to help"',
  too_busy: '"I\'m overwhelmed with my own job and kids"',
  exaggerating: '"You\'re making it sound worse than it is"',
  silent_avoidance: "Changing the subject or going silent",
};

export const DEFAULT_CONVERSATION_INPUT: ConversationInput = {
  topic: "unequal_workload",
  siblingName: "Sam",
  parentRef: "Dad",
  groundedConcern:
    "I'm spending about 15 hours a week on Dad's appointments, calls, groceries, and bills on top of my full-time job.",
  specificRequest:
    "I need you to take complete ownership of Dad's monthly bills and prescription refills starting next month.",
  anticipatedPushback: "too_far",
};

export function generateConversationScript(input: ConversationInput): {
  opening: string;
  concerns: string;
  request: string;
  pushbackResponse: string;
  followUpSteps: string[];
} {
  const sibling = input.siblingName.trim() || "there";
  const parent = input.parentRef.trim() || "our parent";

  const pushbackMap: Record<PushbackType, string> = {
    too_far: `Suggested response if ${sibling} says they live too far away:\n"I completely understand you can't drop by on a weekday afternoon. That's why I'm specifically asking for remote work—phone calls, online ordering, or bill tracking—so distance doesn't block you from owning a real piece."`,
    too_busy: `Suggested response if ${sibling} says they are too busy:\n"I know your work and family plate is full—mine is too. This isn't about finding spare hours; it's about neither of us carrying everything alone. Which smaller piece or outside support contribution is realistic for you?"`,
    exaggerating: `Suggested response if ${sibling} minimizes the workload:\n"I'm glad visits look calm from the outside. I wrote down the exact weekly calls, errands, and hours so we can look at the same facts rather than guessing. Here is the breakdown."`,
    silent_avoidance: `Suggested response if ${sibling} goes quiet or changes the subject:\n"I don't want to put pressure on the moment, so let's pause here. Please take 48 hours to look over the request and reply by Friday with a yes, a no, or a counter-proposal so ${parent}'s plan doesn't stay in limbo."`,
  };

  return {
    opening: `Hi ${sibling}, thanks for making time to talk. My goal isn't to rehash past frustrations—I want to make sure ${parent}'s care stays safe and sustainable for everyone.`,
    concerns: input.groundedConcern.trim() || `The weekly calls, errands, and admin for ${parent} have grown beyond what one person can sustain.`,
    request: input.specificRequest.trim() || `Can you take clear ownership of one defined task starting next week?`,
    pushbackResponse: pushbackMap[input.anticipatedPushback],
    followUpSteps: [
      "Summarize any agreed task, owner, and start date in a short follow-up text within 2 hours.",
      "If they decline or remain noncommittal, confirm calmly that you will move forward with adjusting expectations or exploring outside support.",
      "Log the outcome in the Family Commitment Tracker so you don't carry silent assumptions.",
    ],
  };
}
