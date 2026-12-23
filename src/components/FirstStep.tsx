import { useState } from "react";

/** A free first step. Nothing typed or ticked here is sent or saved. */
const JOBS = [
  { label: "Booking and driving to appointments", ask: "booking and driving to appointments" },
  { label: "Prescriptions and pharmacy pickups", ask: "the prescriptions and pharmacy pickups" },
  { label: "Bills, forms and insurance paperwork", ask: "the bills, forms and insurance paperwork" },
  { label: "Groceries and errands", ask: "the groceries and errands" },
  { label: "Regular check-in calls", ask: "some of the regular check-in calls" },
  { label: "Meals and jobs around the house", ask: "the meals and jobs around the house" },
  { label: "Keeping the family updated", ask: "keeping the family updated" },
  { label: "Being the one who gets called first", ask: "being the first person called" },
];

export function FirstStep() {
  const [ticked, setTicked] = useState<string[]>([]);
  const [chosen, setChosen] = useState("");
  const [status, setStatus] = useState("");

  const mine = JOBS.filter((job) => ticked.includes(job.label));
  const job = mine.find((item) => item.label === chosen) ?? mine[0];
  const message = job
    ? `I need help with our parent's care. Could you take on ${job.ask} for the next four weeks? Please tell me by Friday, yes or no, so I can plan.`
    : "";

  const toggle = (label: string) => {
    setStatus("");
    setTicked((list) => (list.includes(label) ? list.filter((item) => item !== label) : [...list, label]));
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setStatus("Copied. Change any words you like before you send it.");
    } catch {
      setStatus("Copying did not work here. Select the message and copy it.");
    }
  };

  return (
    <div className="mt-8 grid gap-6 md:grid-cols-2">
      <fieldset className="rounded-xl border border-[var(--color-border)] bg-white p-5">
        <legend className="sr-only">Jobs you are doing now</legend>
        <p className="font-semibold text-[var(--color-navy)]">1. Tick what you are doing now</p>
        {JOBS.map((item) => (
          <label key={item.label} className="flex min-h-[44px] cursor-pointer items-center gap-3 text-sm">
            <input type="checkbox" className="h-5 w-5 accent-[var(--color-accent)]" checked={ticked.includes(item.label)} onChange={() => toggle(item.label)} />
            {item.label}
          </label>
        ))}
      </fieldset>

      <div className="rounded-xl border border-[var(--color-border)] bg-white p-5">
        <p className="font-semibold text-[var(--color-navy)]">2. Ask for one thing</p>
        {job ? (
          <>
            <p className="mt-3 text-sm text-[var(--color-ink-secondary)]">You ticked {mine.length} of {JOBS.length}. Which would you hand off first?</p>
            <select aria-label="Job to hand off" className="mt-2 w-full rounded-md border border-[var(--color-border)] bg-white p-3 text-sm" value={job.label} onChange={(event) => { setChosen(event.target.value); setStatus(""); }}>
              {mine.map((item) => <option key={item.label}>{item.label}</option>)}
            </select>
            <p className="mt-4 rounded-md bg-[var(--color-surface-sage)] p-4 leading-relaxed">{message}</p>
            <button type="button" onClick={copy} className="mt-4 min-h-[44px] rounded-md bg-[var(--color-accent)] px-5 text-sm font-semibold text-white">Copy message</button>
            <p role="status" className="mt-2 text-sm text-[var(--color-ink-secondary)]">{status}</p>
          </>
        ) : (
          <p className="mt-3 text-sm text-[var(--color-ink-secondary)]">Tick at least one job and a message you can send appears here.</p>
        )}
        <p className="mt-3 text-xs text-[var(--color-ink-muted)]">Nothing you tick here is sent to us or saved.</p>
      </div>
    </div>
  );
}
