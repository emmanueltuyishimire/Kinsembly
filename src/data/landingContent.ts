/** Every count and feature here must match the files buyers actually receive. */
import { type TierId } from "../config/siteConfig";

export const PROBLEMS = [
  "“Let me know what I can do,” and then nothing changes.",
  "You are the one who remembers the refills, the forms and the appointments.",
  "A sibling agreed to help, and it quietly came back to you.",
  "Asking turns into an argument, so you do it yourself.",
];

export const STEPS = [
  { name: "See it", text: "Put your whole workload, including the invisible parts, in one place." },
  { name: "Decide", text: "Choose what to keep, what to hand off, and exactly who to ask for what." },
  { name: "Ask", text: "Send words that are already written. Fill in the highlighted parts." },
  { name: "Hold", text: "Know what to do when the answer is no, or the help does not last." },
];

export const SAMPLE_PAGES = [
  { src: "/preview/page-6.jpg", caption: "Workload Map, filled-in example (p. 6)" },
  { src: "/preview/page-13.jpg", caption: "The Ask Menu (p. 13)" },
  { src: "/preview/page-27.jpg", caption: "Follow-Through Ladder (p. 27)" },
];

export interface Offer {
  tier: TierId;
  name: string;
  price: string;
  situation: string;
  forWhom: string;
  includes: string[];
}

export const OFFERS: Offer[] = [
  {
    tier: 1,
    name: "Caregiver Relief Starter Kit",
    price: "$29.99",
    situation: "I'm doing it mostly alone",
    forWhom: "Start here if you are carrying most of it.",
    includes: [
      "38-page printable, fillable PDF workbook",
      "28 editable scripts (Word), including 6 for a parent who resists help",
      "A 30-minute Fast Path to your first request",
      "Works even if no sibling takes part",
    ],
  },
  {
    tier: 2,
    name: "Family Responsibility Coordination System",
    price: "$49.99",
    situation: "Family will help, if we divide it",
    forWhom: "When at least one relative will share the work.",
    includes: [
      "Everything in the Starter Kit",
      "46-page coordination workbook",
      "16 more scripts and 3 templates",
      "Excel tracker for tasks, expenses, hours and respite cost",
    ],
  },
  {
    tier: 3,
    name: "Complete Family Care Coordination System",
    price: "$99.99",
    situation: "We share it, but it keeps slipping",
    forWhom: "When you need the arrangement to keep running.",
    includes: [
      "Everything in the Coordination System",
      "44-page operations handbook",
      "12 more scripts",
      "Excel tracker for routines, follow-through and review",
    ],
  },
];

export const FAQ = [
  {
    q: "What if my siblings refuse to help?",
    a: "Nothing can make them. The Starter Kit is built to be useful anyway: you get a clear picture of your load, specific requests already made, and a plan for what you will and will not keep carrying.",
  },
  {
    q: "What do I get, and what do I need to use it?",
    a: "Digital files only; nothing is shipped. The workbook is a PDF you can print or type into (typing works in most PDF readers, not all). The scripts are Word (.docx) files and the trackers in the two larger systems are Excel (.xlsx) files.",
  },
  {
    q: "I have very little time.",
    a: "Start with the 30-Minute Fast Path. It does not finish the kit, but it gets a first real request sent.",
  },
  {
    q: "If I start with the Starter Kit, can I upgrade?",
    a: "You can buy a larger system later. It includes the Starter Kit again, and there is no upgrade discount at present.",
  },
  {
    q: "Is this legal, medical or financial advice?",
    a: "No. These are organizing and communication tools. Anything you write down with family is for clarity and is not a legally binding contract. Some situations need a qualified professional.",
  },
  {
    q: "I live outside the United States.",
    a: "The worksheets and scripts can be used anywhere, but the outside-help and safety resources listed in them are for the United States.",
  },
  { q: "What is the refund policy?", a: "You can request a refund within 10 days of purchase. Approval is not automatic. The full refund policy is at the bottom of this page." },
];
