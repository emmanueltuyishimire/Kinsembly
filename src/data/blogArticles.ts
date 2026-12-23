export type BlogCategory =
  | "Sibling Dynamics"
  | "Invisible Workload"
  | "Communication & Requests"
  | "Boundaries & Sustainability";

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  calloutTitle?: string;
  calloutText?: string;
}

export interface BlogSource {
  title: string;
  organization: string;
  url: string;
  note: string;
}

export interface BlogArticle {
  slug: string;
  title: string;
  category: BlogCategory;
  readingTimeMinutes: number;
  publishedLabel: string;
  author: string;
  excerpt: string;
  seoTitle: string;
  seoDescription: string;
  sections: BlogSection[];
  sources: BlogSource[];
  relatedToolSlugs: string[];
  recommendedTierId: 1 | 2 | 3;
  relatedArticleSlugs: string[];
}

export const BLOG_CATEGORIES: BlogCategory[] = [
  "Sibling Dynamics",
  "Invisible Workload",
  "Communication & Requests",
  "Boundaries & Sustainability",
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "when-one-sibling-does-almost-everything-for-aging-parents",
    title: "When One Sibling Does Almost Everything for Aging Parents",
    category: "Sibling Dynamics",
    readingTimeMinutes: 2,
    publishedLabel: "Practical Guide",
    author: "Kinsembly Editorial",
    excerpt:
      "Why default caregiving happens gradually, why resentment builds quietly, and what a primary caregiver can do first—even before siblings agree to step up.",
    seoTitle: "When One Sibling Does Almost Everything for Aging Parents | Kinsembly",
    seoDescription:
      "Practical steps for the adult child carrying most of an aging parent's care while siblings stay on the sidelines.",
    sections: [
      {
        heading: "How one sibling ends up as the default caregiver",
        paragraphs: [
          "Rarely do families sit down and vote on who will carry 85 percent of an aging parent's care. Instead, the imbalance forms slowly: one sibling lives closer, works more flexibly, answers the phone fastest, or steps in during an initial health scare—and the temporary arrangement quietly becomes permanent.",
          "The National Institute on Aging notes that the person who lives nearby may take on most of the everyday responsibilities. Work flexibility and unspoken family roles can push the same way, leaving others only now and then involved.",
        ],
      },
      {
        heading: "Why 'just ask for help' rarely works on its own",
        paragraphs: [
          "Well-meaning friends often advise primary caregivers to simply ask siblings for help. Yet when you have been carrying the entire system in your head, asking feels exhausting. You have to explain context, hand over instructions, and wonder whether the task will actually get done.",
          "Meanwhile, siblings on the outside may genuinely underestimate the load. If they visit for two hours on a Sunday afternoon and everything looks tidy, they see the surface—not the appointments, calls, prescription tracking, and errands that kept the week steady.",
        ],
        calloutTitle: "Fictional illustration",
        calloutText:
          "Maya, who lives twenty minutes from her mother, handled Tuesday clinic visits, grocery deliveries, bill reminders, and urgent phone calls while her two brothers visited for holidays. When she finally said, 'I'm drowning, I need help,' her brothers replied, 'Just tell us whenever you need something'—leaving the burden of delegating entirely on Maya.",
      },
      {
        heading: "Three practical shifts that do not require sibling permission",
        paragraphs: [
          "You cannot force an unwilling relative to care equally, and waiting for a sudden change of heart often leads to deeper exhaustion. Start instead with actions fully inside your control:",
        ],
        bullets: [
          "Document the real weekly hours: list visible hands-on tasks alongside behind-the-scenes phone calls, paperwork, and scheduling.",
          "Separate essential safety needs from optional extras: identify what genuinely protects your parent's wellbeing versus habits you took on out of guilt.",
          "Turn general frustration into one defined, repeatable ask: a concrete task with a clear owner and timeframe is far easier to accept—or decline honestly—than a broad plea.",
        ],
      },
      {
        heading: "Planning for both outcomes",
        paragraphs: [
          "A durable plan prepares for two possibilities: a sibling steps into a specific role reliably, or they decline or drift away. In the second case, clarity still protects you—because it shows which responsibilities need to be reduced, simplified, or supported through community or paid help rather than absorbed at the cost of your own health.",
        ],
      },
    ],
    sources: [
      {
        title: "Sharing Caregiving Responsibilities",
        organization: "National Institute on Aging (NIA)",
        url: "https://www.nia.nih.gov/health/caregiving/sharing-caregiving-responsibilities",
        note: "How families can divide care, including the role of the person who lives closest.",
      },
      {
        title: "Caregiving with Your Siblings",
        organization: "Family Caregiver Alliance",
        url: "https://www.caregiver.org/resource/caregiving-with-your-siblings/",
        note: "Sibling roles, unequal effort and asking directly for specific help.",
      },
    ],
    relatedToolSlugs: [
      "caregiver-workload-calculator",
      "sibling-contribution-comparison",
      "caregiving-responsibility-decision",
    ],
    recommendedTierId: 1,
    relatedArticleSlugs: [
      "the-invisible-work-behind-caring-for-an-aging-parent",
      "how-to-ask-your-siblings-for-specific-help",
      "setting-boundaries-while-caring-for-an-aging-parent",
    ],
  },
  {
    slug: "how-to-ask-your-siblings-for-specific-help",
    title: "How to Ask Your Siblings for Specific Help",
    category: "Communication & Requests",
    readingTimeMinutes: 2,
    publishedLabel: "Communication Guide",
    author: "Kinsembly Editorial",
    excerpt:
      "Why broad requests like 'I need more help' stall out, and how to frame specific, complete, time-bound asks in calm language.",
    seoTitle: "How to Ask Your Siblings for Specific Help | Kinsembly",
    seoDescription:
      "Learn how to replace vague caregiving pleas with specific, time-bound sibling requests that clarify ownership and deadlines.",
    sections: [
      {
        heading: "Why vague requests invite vague answers",
        paragraphs: [
          "Statements like 'I can't keep doing all of this alone' express real exhaustion, yet they leave the listener without a clear action. A sibling may feel defensive, assume someone else will respond, or reply with an equally vague 'Let me know what you need.'",
          "Family Caregiver Alliance advises asking siblings directly and being specific about what you need.",
        ],
      },
      {
        heading: "The four parts of a workable caregiving ask",
        paragraphs: [
          "Before sending a text or email, test your request against four simple elements:",
        ],
        bullets: [
          "One complete task: ask someone to own an entire recurring task or errand from start to finish rather than small fragments you still have to supervise.",
          "Clear timing or deadline: name the day, frequency, or cutoff date so expectations are concrete.",
          "Context without accusation: briefly state why it helps or what it frees up without keeping score on past absences.",
          "A clear yes-or-no question: invite an explicit confirmation so you know whether the task is actually covered.",
        ],
      },
      {
        heading: "Examples across three tones",
        paragraphs: [
          "Depending on your family relationship and past history, the same request can be delivered warmly, directly, or firmly:",
        ],
        bullets: [
          "Warm: 'Could you take over Mum's Thursday grocery order each week starting next Thursday? That would take about 90 minutes off my week and keep me from rushing after work. Let me know by Tuesday if Thursdays work for you.'",
          "Direct: 'I need someone to own Dad's monthly utility and pharmacy billing review going forward. Can you take this starting the 1st and send a quick note once it's done?'",
          "Firm but respectful: 'I can no longer cover Saturday mornings on top of weekday appointments. Starting next month, I need one of you to cover Saturday check-ins or help arrange paid respite. Please reply by Friday with what you can commit to.'",
        ],
      },
    ],
    sources: [
      {
        title: "Caregiving with Your Siblings",
        organization: "Family Caregiver Alliance",
        url: "https://www.caregiver.org/resource/caregiving-with-your-siblings/",
        note: "Sibling roles, unequal effort and asking directly for specific help.",
      },
      {
        title: "Holding a Family Meeting",
        organization: "Family Caregiver Alliance",
        url: "https://www.caregiver.org/resource/holding-family-meeting/",
        note: "How to talk through care needs and write down who agreed to what.",
      },
    ],
    relatedToolSlugs: [
      "ask-sibling-for-help",
      "family-conversation-builder",
      "family-commitment-tracker",
    ],
    recommendedTierId: 1,
    relatedArticleSlugs: [
      "what-to-do-when-a-sibling-repeatedly-breaks-promises",
      "how-long-distance-siblings-can-contribute-meaningfully",
      "setting-boundaries-while-caring-for-an-aging-parent",
    ],
  },
  {
    slug: "the-invisible-work-behind-caring-for-an-aging-parent",
    title: "The Invisible Work Behind Caring for an Aging Parent",
    category: "Invisible Workload",
    readingTimeMinutes: 2,
    publishedLabel: "Workload Visibility",
    author: "Kinsembly Editorial",
    excerpt:
      "Appointments and meals are easy to see. The hidden hours spent on phone holds, scheduling, paperwork, and contingency worrying are why caregivers burn out.",
    seoTitle: "The Invisible Work Behind Caring for an Aging Parent | Kinsembly",
    seoDescription:
      "Understand the hidden administrative, emotional, and coordination tasks behind elder care and how to make them visible to family members.",
    sections: [
      {
        heading: "What people picture vs. what actually fills the week",
        paragraphs: [
          "When relatives who live out of town think about caregiving, they often picture hands-on help: driving to a doctor's appointment, dropping off groceries, or tidying the kitchen. Those visible moments might add up to three or four hours a week.",
          "What stays out of sight is the cognitive and administrative load—the calls placed during lunch breaks, insurance forms, pharmacy follow-ups, coordinating home repairs, checking weather forecasts before outings, and answering late-evening questions.",
        ],
      },
      {
        heading: "Categories of invisible caregiving work",
        paragraphs: [
          "Mapping invisible tasks into clear categories helps both you and your siblings see why 'just a few errands' feels like a part-time job:",
        ],
        bullets: [
          "Administrative & paperwork: billing questions, insurance letters, appointment portals, and updating contact records.",
          "Care logistics & waiting: calling clinics to reschedule, waiting on hold, confirming transport, and following up on test results or referrals.",
          "Household anticipation: noticing when pantry staples, toiletries, or cleaning supplies run low before an urgent run is needed.",
          "Family communication: summarizing updates, answering repetitive check-in texts, and reminding relatives of agreed commitments.",
        ],
      },
      {
        heading: "Why making invisible work visible changes the conversation",
        paragraphs: [
          "As long as invisible work remains unspoken, siblings assume you are managing fine—or assume they are helping equally because they visited once last month. Putting real weekly hours on paper shifts the conversation from hurt feelings to practical facts.",
          "Even if relatives still decline to step in, seeing your true weekly total validates why you are tired and helps you identify which tasks to simplify or hand off.",
        ],
      },
    ],
    sources: [
      {
        title: "Getting Started With Caregiving",
        organization: "National Institute on Aging (NIA)",
        url: "https://www.nia.nih.gov/health/caregiving/getting-started-caregiving",
        note: "The kinds of tasks caregiving involves, including appointments, bills and household work.",
      },
    ],
    relatedToolSlugs: [
      "caregiver-workload-calculator",
      "caregiver-time-tracker",
      "caregiver-capacity-assessment",
    ],
    recommendedTierId: 1,
    relatedArticleSlugs: [
      "when-one-sibling-does-almost-everything-for-aging-parents",
      "why-a-family-group-chat-is-not-a-caregiving-plan",
      "how-to-divide-caregiving-responsibilities-among-siblings",
    ],
  },
  {
    slug: "how-to-divide-caregiving-responsibilities-among-siblings",
    title: "How to Divide Caregiving Responsibilities Among Siblings",
    category: "Sibling Dynamics",
    readingTimeMinutes: 2,
    publishedLabel: "Coordination Guide",
    author: "Kinsembly Editorial",
    excerpt:
      "Fairness does not mean every sibling does identical tasks. Learn how to divide complete responsibilities based on location, availability, and reliability.",
    seoTitle: "How to Divide Caregiving Responsibilities Among Siblings | Kinsembly",
    seoDescription:
      "A practical approach to dividing elder care tasks fairly among local and long-distance siblings with clear ownership and backup plans.",
    sections: [
      {
        heading: "Why identical splits rarely work",
        paragraphs: [
          "Many families stall because they assume fair means everyone takes turns doing the exact same chores. If one sibling lives fifteen minutes away and another lives across the country—or one works rotating shifts while another works from home—forcing identical tasks creates friction and missed handoffs.",
          "A more sustainable standard is equitable contribution: each adult child owns distinct, complete areas of responsibility matched to their real geography, schedule, and strengths.",
        ],
      },
      {
        heading: "Divide by complete domains, not scattered favors",
        paragraphs: [
          "When you divide isolated errands ('can you grab milk Tuesday?'), the primary caregiver still remains the project manager. Instead, divide whole domains with clear boundaries:",
        ],
        bullets: [
          "On-site care & errands (typically local): weekly groceries, household safety checks, or routine local rides.",
          "Remote administration & scheduling (great for long-distance siblings): pharmacy refills, appointment booking, insurance calls, bill tracking, and service vendor research.",
          "Respite & weekend relief: planned weekend stays or covering scheduled breaks so the local caregiver can step away.",
          "Financial contribution or outside-service funding: when time or distance prevents hands-on help, contributing toward paid housecleaning, meal delivery, or respite care.",
        ],
      },
      {
        heading: "Assign both a primary owner and a backup",
        paragraphs: [
          "Every essential responsibility needs one clear primary owner—and an agreed backup if that person travels, gets sick, or has a work emergency. Documenting these agreements in writing prevents last-minute scrambling.",
        ],
      },
    ],
    sources: [
      {
        title: "Sharing Caregiving Responsibilities",
        organization: "National Institute on Aging (NIA)",
        url: "https://www.nia.nih.gov/health/caregiving/sharing-caregiving-responsibilities",
        note: "How families can divide care, including the role of the person who lives closest.",
      },
      {
        title: "Caregiving with Your Siblings",
        organization: "Family Caregiver Alliance",
        url: "https://www.caregiver.org/resource/caregiving-with-your-siblings/",
        note: "Sibling roles, unequal effort and asking directly for specific help.",
      },
    ],
    relatedToolSlugs: [
      "sibling-contribution-comparison",
      "caregiving-task-assignment",
      "caregiving-schedule-builder",
    ],
    recommendedTierId: 2,
    relatedArticleSlugs: [
      "how-long-distance-siblings-can-contribute-meaningfully",
      "why-a-family-group-chat-is-not-a-caregiving-plan",
      "how-to-ask-your-siblings-for-specific-help",
    ],
  },
  {
    slug: "what-to-do-when-a-sibling-repeatedly-breaks-promises",
    title: "What to Do When a Sibling Repeatedly Breaks Promises",
    category: "Sibling Dynamics",
    readingTimeMinutes: 2,
    publishedLabel: "Accountability & Boundaries",
    author: "Kinsembly Editorial",
    excerpt:
      "When a sibling agrees to help and then forgets, cancels late, or stops replying, endless reminders wear you down. Here is a calmer sequence.",
    seoTitle: "What to Do When a Sibling Repeatedly Breaks Promises | Kinsembly",
    seoDescription:
      "Practical steps when a sibling agrees to help with an aging parent and repeatedly cancels or fails to follow through.",
    sections: [
      {
        heading: "The cost of unreliable help",
        paragraphs: [
          "In some ways, an unreliable commitment is harder than an honest 'no.' When a sibling promises to handle Friday's transport or call the clinic and then cancels Thursday night, you absorb both the task and the scramble.",
          "Repeated broken promises also erode trust quietly—leading primary caregivers to stop asking altogether so they aren't disappointed again.",
        ],
      },
      {
        heading: "A calm four-step follow-through sequence",
        paragraphs: [
          "Rather than sending anxious last-minute texts or letting resentment boil over, follow a steady written pattern:",
        ],
        bullets: [
          "Step 1 — Confirm in writing at the start: restate the task, deadline, and what 'done' looks like in one short message.",
          "Step 2 — Check in once before the deadline: a neutral confirmation ('Checking in on tomorrow's pharmacy pickup—are we still on for 2 p.m.?').",
          "Step 3 — Name the pattern without attacking character: focus on the impact on your parent and your schedule ('When the Thursday check-in gets cancelled the night before, I have to rearrange my workday last minute').",
          "Step 4 — Shift away from critical tasks: stop placing essential, time-sensitive parent care on an unconfirmed promise. Move unreliable helpers to non-urgent, flexible tasks—or plan backup coverage directly.",
        ],
      },
      {
        heading: "Protecting essential care above family politics",
        paragraphs: [
          "You cannot control whether a sibling honors every commitment. You can control whether your parent's essential appointments, medications, or safety depend on someone who has shown they will not follow through consistently.",
        ],
      },
    ],
    sources: [
      {
        title: "Caregiving with Your Siblings",
        organization: "Family Caregiver Alliance",
        url: "https://www.caregiver.org/resource/caregiving-with-your-siblings/",
        note: "Sibling roles, unequal effort and asking directly for specific help.",
      },
      {
        title: "Holding a Family Meeting",
        organization: "Family Caregiver Alliance",
        url: "https://www.caregiver.org/resource/holding-family-meeting/",
        note: "How to talk through care needs and write down who agreed to what.",
      },
    ],
    relatedToolSlugs: [
      "family-commitment-tracker",
      "family-conversation-builder",
      "backup-care-planner",
    ],
    recommendedTierId: 1,
    relatedArticleSlugs: [
      "how-to-ask-your-siblings-for-specific-help",
      "setting-boundaries-while-caring-for-an-aging-parent",
      "when-one-sibling-does-almost-everything-for-aging-parents",
    ],
  },
  {
    slug: "why-a-family-group-chat-is-not-a-caregiving-plan",
    title: "Why a Family Group Chat Is Not a Caregiving Plan",
    category: "Communication & Requests",
    readingTimeMinutes: 2,
    publishedLabel: "Coordination Systems",
    author: "Kinsembly Editorial",
    excerpt:
      "Group texts are fine for quick photos and day-of updates, yet terrible for tracking owners, deadlines, and recurring responsibilities.",
    seoTitle: "Why a Family Group Chat Is Not a Caregiving Plan | Kinsembly",
    seoDescription:
      "Why relying on a family group text creates confusion, dropped tasks, and caregiver burnout—and what simple structure works instead.",
    sections: [
      {
        heading: "How group chats hide unanswered questions",
        paragraphs: [
          "Family group threads mix everything together: birthday photos, casual jokes, urgent clinic updates, and half-formed offers to help. When a caregiving request appears in the middle of twenty unrelated texts, everyone assumes someone else saw it—or it scrolls off screen within an hour.",
          "Even worse, a lively chat creates the illusion of active teamwork while one person is still doing all the scheduling behind the scenes.",
        ],
      },
      {
        heading: "What a real caregiving plan has that a chat lacks",
        paragraphs: [
          "You do not need expensive software to replace a chaotic chat. Even a shared one-page document or printed planner solves four things text threads cannot:",
        ],
        bullets: [
          "Named ownership: every recurring task has one person's name beside it, not 'whoever is free.'",
          "Visible deadlines & status: anyone can see at a glance what is pending, completed, or overdue without scrolling back 200 messages.",
          "Defined backup coverage: what happens if the primary owner cannot make it.",
          "A scheduled review rhythm: a short monthly check-in so updates aren't only triggered by crises.",
        ],
      },
      {
        heading: "Keep the chat for updates—move commitments out of it",
        paragraphs: [
          "Use the group chat for what it does well: quick positive updates, sharing photos from visits, or day-of arrival times. Keep task owners, meeting agendas, and backup contacts in a simple written plan everyone can reference.",
        ],
      },
    ],
    sources: [
      {
        title: "Sharing Caregiving Responsibilities",
        organization: "National Institute on Aging (NIA)",
        url: "https://www.nia.nih.gov/health/caregiving/sharing-caregiving-responsibilities",
        note: "How families can divide care, including the role of the person who lives closest.",
      },
    ],
    relatedToolSlugs: [
      "sibling-meeting-planner",
      "family-commitment-tracker",
      "backup-care-planner",
    ],
    recommendedTierId: 2,
    relatedArticleSlugs: [
      "how-to-divide-caregiving-responsibilities-among-siblings",
      "what-to-do-when-a-sibling-repeatedly-breaks-promises",
      "the-invisible-work-behind-caring-for-an-aging-parent",
    ],
  },
  {
    slug: "setting-boundaries-while-caring-for-an-aging-parent",
    title: "Setting Boundaries While Caring for an Aging Parent",
    category: "Boundaries & Sustainability",
    readingTimeMinutes: 2,
    publishedLabel: "Sustainability Guide",
    author: "Kinsembly Editorial",
    excerpt:
      "Boundaries are not about abandoning your parent—they are about making sure care remains safe and sustainable without destroying your own health.",
    seoTitle: "Setting Boundaries While Caring for an Aging Parent | Kinsembly",
    seoDescription:
      "How family caregivers can set realistic, compassionate boundaries around time, work, and health without compromising essential parent safety.",
    sections: [
      {
        heading: "Why caregivers hesitate to set limits",
        paragraphs: [
          "Guilt often convinces primary caregivers that saying 'I cannot do that anymore' means letting their parent down. Yet operating indefinitely past your physical, emotional, and work capacity puts both you and your parent at risk.",
          "The National Institute on Aging and Family Caregiver Alliance both describe the health risks of long-term caregiver strain and the value of taking breaks.",
        ],
      },
      {
        heading: "Boundaries vs. abandonment",
        paragraphs: [
          "A responsible caregiving boundary never leaves an essential safety need unaddressed without an alternative. Instead, it names clearly what you can sustain safely—and triggers planning for what you cannot cover alone:",
        ],
        bullets: [
          "Protect non-negotiable anchors: core work hours, sleep, medical appointments for yourself, and immediate household commitments.",
          "Distinguish urgent safety from preference: daily safety and medication stability come before optional errands or extra visits.",
          "Pair every 'no' with a transition window: give family members clear lead time to step in or help arrange outside support.",
        ],
      },
      {
        heading: "Putting your boundary into calm, plain words",
        paragraphs: [
          "You do not need a dramatic speech or an apology tour. State what you can continue, what you can no longer absorb, and the practical alternatives on the table: 'I can continue handling Tuesday clinic visits and weekly grocery delivery. I cannot take unplanned weekday errands during work hours anymore, so let's decide whether one of you can cover those or whether we set up delivery and a local helper.'",
        ],
      },
    ],
    sources: [
      {
        title: "Taking Care of YOU: Self-Care for Family Caregivers",
        organization: "Family Caregiver Alliance",
        url: "https://www.caregiver.org/resource/taking-care-you-self-care-family-caregivers/",
        note: "Caregiver stress, asking for help and taking breaks.",
      },
      {
        title: "Taking Care of Yourself: Tips for Caregivers",
        organization: "National Institute on Aging (NIA)",
        url: "https://www.nia.nih.gov/health/caregiving/taking-care-yourself-tips-caregivers",
        note: "Warning signs of strain, health risks and ways to take a break.",
      },
    ],
    relatedToolSlugs: [
      "caregiver-boundary-builder",
      "caregiver-capacity-assessment",
      "caregiving-responsibility-decision",
    ],
    recommendedTierId: 1,
    relatedArticleSlugs: [
      "when-one-sibling-does-almost-everything-for-aging-parents",
      "how-to-ask-your-siblings-for-specific-help",
      "how-long-distance-siblings-can-contribute-meaningfully",
    ],
  },
  {
    slug: "how-long-distance-siblings-can-contribute-meaningfully",
    title: "How Long-Distance Siblings Can Contribute Meaningfully",
    category: "Sibling Dynamics",
    readingTimeMinutes: 2,
    publishedLabel: "Long-Distance Care",
    author: "Kinsembly Editorial",
    excerpt:
      "Living in another city does not mean a sibling cannot carry real weight. Here are high-value tasks remote relatives can own completely.",
    seoTitle: "How Long-Distance Siblings Can Contribute Meaningfully | Kinsembly",
    seoDescription:
      "Practical remote caregiving tasks, respite planning, and financial coordination ideas for siblings who live far from aging parents.",
    sections: [
      {
        heading: "Distance is a real constraint—not a total exemption",
        paragraphs: [
          "Siblings who live hours away or in another time zone often genuinely cannot drop by on a Tuesday afternoon to fix a leaky faucet or drive to a lab test. Still, the National Institute on Aging's guidance on long-distance caregiving describes real ways to help from afar, including managing money, arranging in-home care and giving the primary caregiver a break.",
          "When remote relatives take full ownership of administrative and coordination work, it directly relieves the local caregiver's mental load.",
        ],
      },
      {
        heading: "Concrete tasks a long-distance sibling can own 100%",
        paragraphs: [
          "Instead of waiting for occasional holiday visits, match remote siblings with self-contained responsibilities:",
        ],
        bullets: [
          "Medical & service scheduling: booking appointments, confirming reminder calls, and coordinating transportation rides.",
          "Bills, insurance & paperwork: organizing monthly statements, checking insurance claims, and calling utility or service providers.",
          "Recurring deliveries: managing weekly grocery deliveries, household supplies, and prescription mail-order renewals.",
          "Research & backup vetting: researching local home-care agencies, meal programs, or handyman services so the local sibling doesn't spend weekends searching.",
          "Planned respite coverage: flying or driving in for a set weekend each quarter—or contributing financially toward paid respite—so the primary caregiver gets uninterrupted time off.",
        ],
      },
      {
        heading: "Agreeing on shared expenses transparently",
        paragraphs: [
          "When one sibling contributes time locally and another contributes financially toward shared supplies or outside help, agree on expectations calmly and record shared expenses openly so informal contributions never become a source of silent resentment.",
        ],
      },
    ],
    sources: [
      {
        title: "Long-Distance Caregiving",
        organization: "National Institute on Aging (NIA)",
        url: "https://www.nia.nih.gov/health/caregiving/long-distance-caregiving",
        note: "What family members who live farther away can take on.",
      },
    ],
    relatedToolSlugs: [
      "family-care-expense-calculator",
      "caregiver-respite-planner",
      "sibling-contribution-comparison",
    ],
    recommendedTierId: 2,
    relatedArticleSlugs: [
      "how-to-divide-caregiving-responsibilities-among-siblings",
      "the-invisible-work-behind-caring-for-an-aging-parent",
      "how-to-ask-your-siblings-for-specific-help",
    ],
  },
];

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((article) => article.slug === slug);
}
