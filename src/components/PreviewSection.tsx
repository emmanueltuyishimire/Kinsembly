import { Maximize2 } from "lucide-react";
import { PREVIEW_IMAGES } from "../config/siteConfig";
import { trackEvent } from "../utils/analytics";
import { SafeImage } from "./SafeImage";

export interface WorkingSamplePreview {
  id: string;
  tag: string;
  title: string;
  caption: string;
  isPlanned?: boolean;
}

export const WORKING_SAMPLE_PREVIEWS: WorkingSamplePreview[] = [
  {
    id: "workload-map",
    tag: "Tier 1 · Illustrative preview",
    title: "Caregiving Workload Map",
    caption:
      "Shows both visible tasks and behind-the-scenes calls, paperwork, and coordination in one place.",
  },
  {
    id: "weekly-time-estimate",
    tag: "Tier 1 · Illustrative example",
    title: "Weekly Time Estimate",
    caption:
      "Turns vague feelings of being stretched thin into a grounded picture of weekly hours spent.",
  },
  {
    id: "specific-ask",
    tag: "Tier 1 · Editable DOCX sample",
    title: "Specific Request for Sibling Support",
    caption:
      "Reframes broad pleas into one clear, time-bound request a sibling can actually say yes or no to.",
  },
  {
    id: "personal-limits",
    tag: "Tier 1 · Illustrative preview",
    title: "Personal Limits Statement",
    caption:
      "Puts realistic boundaries into calm, plain words alongside your work, family, and health.",
  },
  {
    id: "responsibility-ownership",
    tag: "Tier 2 concept · Planned",
    title: "Responsibility Ownership Worksheet",
    caption:
      "Draft structure for assigning complete tasks, primary owners, and backup coverage across relatives.",
    isPlanned: true,
  },
  {
    id: "family-coordination-plan",
    tag: "Tier 3 concept · Planned",
    title: "Family Coordination Plan",
    caption:
      "Draft structure for ongoing handoffs, review dates, and adapting arrangements as needs change.",
    isPlanned: true,
  },
];

export function WorkingSampleSheet({
  id,
  enlarged = false,
}: {
  id: string;
  enlarged?: boolean;
}) {
  const pad = enlarged ? "p-6 text-sm" : "p-4 text-[11px]";

  if (id === "workload-map") {
    return (
      <div className={`paper-grid h-full bg-[#fefdfb] text-[var(--color-navy)] ${pad}`}>
        <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-2">
          <span className="font-semibold">Caregiving Workload Map</span>
          <span className="text-[10px] text-[var(--color-ink-muted)]">Sample row layout</span>
        </div>
        <div className="mt-3 space-y-2">
          {[
            ["Appointments & transport", "Weekly", "Visible"],
            ["Clinic & provider phone calls", "2–3x / wk", "Invisible"],
            ["Paperwork, mail & bills", "Ongoing", "Invisible"],
            ["Groceries & household supplies", "Weekly", "Visible"],
            ["Updates & checking follow-through", "Ongoing", "Invisible"],
          ].map(([task, freq, kind]) => (
            <div
              key={task}
              className="grid grid-cols-[1fr_auto_auto] items-center gap-2 border-b border-[var(--color-border-subtle)] pb-1.5"
            >
              <span className="truncate font-medium">{task}</span>
              <span className="text-[var(--color-ink-muted)] tabular-nums">{freq}</span>
              <span
                className={
                  kind === "Invisible"
                    ? "font-semibold text-[var(--color-accent)]"
                    : "text-[var(--color-ink-secondary)]"
                }
              >
                {kind}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (id === "weekly-time-estimate") {
    return (
      <div className={`h-full bg-[#fefdfb] text-[var(--color-navy)] ${pad}`}>
        <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-2">
          <span className="font-semibold">Weekly Time Estimate</span>
          <span className="text-[10px] text-[var(--color-ink-muted)]">Example only</span>
        </div>
        <div className="mt-3.5 space-y-2.5">
          {[
            ["Errands, meals & home help", "4.5 hrs", "75%"],
            ["Appointments & wait times", "3.0 hrs", "50%"],
            ["Calls, scheduling & admin", "2.5 hrs", "42%"],
            ["Relative updates & reminders", "1.5 hrs", "25%"],
          ].map(([label, hrs, pct]) => (
            <div key={label}>
              <div className="flex justify-between gap-2">
                <span className="text-[var(--color-ink-secondary)]">{label}</span>
                <span className="font-semibold tabular-nums">{hrs}</span>
              </div>
              <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[var(--color-surface-muted)]">
                <div
                  className="h-full rounded-full bg-[var(--color-accent)]"
                  style={{ width: pct }}
                />
              </div>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[10px] text-[var(--color-ink-muted)]">
          Illustrative example — replace with your own weekly hours.
        </p>
      </div>
    );
  }

  if (id === "specific-ask") {
    return (
      <div className={`h-full bg-[#fefdfb] text-[var(--color-navy)] ${pad}`}>
        <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-2">
          <span className="font-semibold">Draft Message · DOCX</span>
          <span className="text-[10px] text-[var(--color-accent)]">Editable template</span>
        </div>
        <div className="mt-3 space-y-2.5 leading-relaxed">
          <div className="rounded bg-[var(--color-surface-cream)] p-2.5 text-[var(--color-ink-secondary)]">
            <span className="block text-[10px] font-semibold text-[var(--color-ink-muted)]">
              INSTEAD OF:
            </span>
            &ldquo;I&apos;m overwhelmed. Can someone please help more with Mum?&rdquo;
          </div>
          <div className="rounded border border-[var(--color-accent)]/25 bg-[var(--color-surface-sage)]/60 p-2.5 text-[var(--color-navy)]">
            <span className="block text-[10px] font-semibold text-[var(--color-accent)]">
              SPECIFIC REQUEST:
            </span>
            &ldquo;Could you take ownership of booking and confirming Tuesday&apos;s
            transport before Friday, and let me know once it&apos;s set?&rdquo;
          </div>
        </div>
      </div>
    );
  }

  if (id === "personal-limits") {
    return (
      <div className={`h-full bg-[#fefdfb] text-[var(--color-navy)] ${pad}`}>
        <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-2">
          <span className="font-semibold">Personal Limits Statement</span>
          <span className="text-[10px] text-[var(--color-ink-muted)]">Worksheet prompt</span>
        </div>
        <div className="mt-3 space-y-2.5 text-[var(--color-ink-secondary)]">
          <div>
            <p className="text-[10px] font-semibold text-[var(--color-navy)]">
              WHAT I CAN CONTINUE SAFELY:
            </p>
            <p className="mt-1 border-b border-dashed border-[var(--color-border)] pb-1.5">
              Weekday morning check-ins and one planned grocery run each week.
            </p>
          </div>
          <div>
            <p className="text-[10px] font-semibold text-[var(--color-navy)]">
              WHAT NEEDS ANOTHER PLAN:
            </p>
            <p className="mt-1 border-b border-dashed border-[var(--color-border)] pb-1.5">
              Last-minute weekday errands during work hours and weekend cover.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (id === "responsibility-ownership") {
    return (
      <div className={`paper-grid h-full bg-[#fefdfb] text-[var(--color-navy)] ${pad}`}>
        <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-2">
          <span className="font-semibold">Responsibility Ownership</span>
          <span className="text-[10px] font-medium text-[var(--color-warn-ink)]">
            Planned concept
          </span>
        </div>
        <div className="mt-3 space-y-2">
          <div className="grid grid-cols-[1.2fr_0.7fr_0.7fr] gap-2 border-b border-[var(--color-border)] pb-1 text-[10px] font-semibold text-[var(--color-ink-muted)]">
            <span>Task area</span>
            <span>Owner</span>
            <span>Backup</span>
          </div>
          {[
            ["Weekly groceries", "Sibling A", "Outside delivery"],
            ["Appointment calls", "Sibling B (remote)", "Sibling A"],
            ["Home maintenance", "Unassigned", "Review needed"],
            ["Monthly summary", "Sibling B (remote)", "Shared doc"],
          ].map(([task, owner, backup]) => (
            <div
              key={task}
              className="grid grid-cols-[1.2fr_0.7fr_0.7fr] gap-2 border-b border-[var(--color-border-subtle)] pb-1.5"
            >
              <span className="truncate font-medium">{task}</span>
              <span
                className={
                  owner === "Unassigned"
                    ? "font-semibold text-[var(--color-warn-ink)]"
                    : "text-[var(--color-ink-secondary)]"
                }
              >
                {owner}
              </span>
              <span className="truncate text-[var(--color-ink-muted)]">{backup}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={`h-full bg-[#fefdfb] text-[var(--color-navy)] ${pad}`}>
      <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-2">
        <span className="font-semibold">Family Coordination Plan</span>
        <span className="text-[10px] font-medium text-[var(--color-warn-ink)]">
          Planned concept
        </span>
      </div>
      <div className="mt-3 space-y-2">
        {[
          ["Monthly check-in", "Review completed & missed tasks"],
          ["Handoff checklist", "Confirm open items before time off"],
          ["Backup sequence", "Who steps in if primary is unwell"],
          ["Quarterly review", "Update plan as parent needs evolve"],
        ].map(([step, note]) => (
          <div
            key={step}
            className="flex items-start justify-between gap-3 border-b border-[var(--color-border-subtle)] pb-1.5"
          >
            <span className="font-semibold">{step}</span>
            <span className="text-right text-[var(--color-ink-muted)]">{note}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

interface PreviewSectionProps {
  onSelectSample: (sample: WorkingSamplePreview) => void;
}

export function PreviewSection({ onSelectSample }: PreviewSectionProps) {
  return (
    <section
      id="preview"
      className="border-b border-[var(--color-border-subtle)] bg-[var(--color-canvas)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[var(--color-accent)]">
              ILLUSTRATIVE DOCUMENT PREVIEWS
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.85rem,3vw,2.6rem)] font-medium leading-[1.15] tracking-tight text-[var(--color-navy)]">
              Practical tools for real caregiving situations.
            </h2>
          </div>
          <p className="max-w-[44ch] text-sm leading-[1.6] text-[var(--color-ink-secondary)]">
            These working-document previews are illustrative examples. Final PDF
            layouts and editable DOCX files may be refined; planned Tier 2 and
            Tier 3 sheets remain in development.
          </p>
        </div>

        {/* Six working document cards */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WORKING_SAMPLE_PREVIEWS.map((sample) => (
            <figure
              key={sample.id}
              className="flex flex-col rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-3 shadow-editorial"
            >
              <button
                type="button"
                onClick={() => {
                  trackEvent("preview_open", { label: sample.title });
                  onSelectSample(sample);
                }}
                aria-label={`Inspect larger illustrative preview of ${sample.title}`}
                className="group relative flex-1 overflow-hidden rounded-lg border border-[var(--color-border-subtle)] text-left transition-colors hover:border-[var(--color-accent)] cursor-pointer"
              >
                <div className="min-h-[205px]">
                  <WorkingSampleSheet id={sample.id} />
                </div>
                <span className="absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--color-border)] bg-white/95 text-[var(--color-navy)] opacity-90 transition-opacity group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </button>
              <figcaption className="px-2 pb-1.5 pt-3.5">
                <p
                  className={`text-[11px] font-medium ${
                    sample.isPlanned
                      ? "text-[var(--color-warn-ink)]"
                      : "text-[var(--color-accent)]"
                  }`}
                >
                  {sample.tag}
                </p>
                <h3 className="mt-1 font-display text-base font-medium text-[var(--color-navy)]">
                  {sample.title}
                </h3>
                <p className="mt-1 text-xs leading-[1.6] text-[var(--color-ink-secondary)]">
                  {sample.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Authentic lifestyle photo illustrating calm sibling conversation */}
        <div className="mt-14 overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
          <div className="grid items-center lg:grid-cols-12">
            <div className="order-2 p-6 sm:p-9 lg:order-1 lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.12em] text-[var(--color-brass)]">
                CLEARER CONVERSATIONS
              </p>
              <h3 className="mt-2 font-display text-xl font-medium leading-snug text-[var(--color-navy)] sm:text-2xl">
                Bring practical facts to the table instead of carrying everything
                alone.
              </h3>
              <p className="mt-3 text-sm leading-[1.68] text-[var(--color-ink-secondary)]">
                Having a neutral written summary and specific task requests
                helps keep difficult sibling discussions grounded in everyday
                care needs — rather than memory, guilt, or frustration.
              </p>
            </div>
            <div className="order-1 lg:order-2 lg:col-span-7">
              <SafeImage
                src={PREVIEW_IMAGES.lifestyleSiblings}
                alt="Two adult siblings having a calm, respectful caregiving conversation over notebooks at a wooden dining table"
                fallbackLabel="Adult siblings discussing caregiving responsibilities calmly"
                className="aspect-[4/3] h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
