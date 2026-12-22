import { Suspense, lazy, useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { SeoHead } from "../components/SeoHead";
import { Link } from "../router/Router";
import { trackEvent } from "../utils/analytics";

const WorkloadCalculatorTool = lazy(() =>
  import("../tools/components/WorkloadCalculatorTool").then((m) => ({
    default: m.WorkloadCalculatorTool,
  }))
);
const TimeTrackerTool = lazy(() =>
  import("../tools/components/TimeTrackerTool").then((m) => ({
    default: m.TimeTrackerTool,
  }))
);
const CapacityAssessmentTool = lazy(() =>
  import("../tools/components/CapacityAssessmentTool").then((m) => ({
    default: m.CapacityAssessmentTool,
  }))
);
const SiblingComparisonTool = lazy(() =>
  import("../tools/components/SiblingComparisonTool").then((m) => ({
    default: m.SiblingComparisonTool,
  }))
);
const TaskAssignmentTool = lazy(() =>
  import("../tools/components/TaskAssignmentTool").then((m) => ({
    default: m.TaskAssignmentTool,
  }))
);
const MeetingPlannerTool = lazy(() =>
  import("../tools/components/MeetingPlannerTool").then((m) => ({
    default: m.MeetingPlannerTool,
  }))
);
const CommitmentTrackerTool = lazy(() =>
  import("../tools/components/CommitmentTrackerTool").then((m) => ({
    default: m.CommitmentTrackerTool,
  }))
);
const AskSiblingGeneratorTool = lazy(() =>
  import("../tools/components/AskSiblingGeneratorTool").then((m) => ({
    default: m.AskSiblingGeneratorTool,
  }))
);
const BoundaryBuilderTool = lazy(() =>
  import("../tools/components/BoundaryBuilderTool").then((m) => ({
    default: m.BoundaryBuilderTool,
  }))
);
const ConversationBuilderTool = lazy(() =>
  import("../tools/components/ConversationBuilderTool").then((m) => ({
    default: m.ConversationBuilderTool,
  }))
);
const RespitePlannerTool = lazy(() =>
  import("../tools/components/RespitePlannerTool").then((m) => ({
    default: m.RespitePlannerTool,
  }))
);
const BackupCarePlannerTool = lazy(() =>
  import("../tools/components/BackupCarePlannerTool").then((m) => ({
    default: m.BackupCarePlannerTool,
  }))
);
const ScheduleBuilderTool = lazy(() =>
  import("../tools/components/ScheduleBuilderTool").then((m) => ({
    default: m.ScheduleBuilderTool,
  }))
);
const ExpenseCalculatorTool = lazy(() =>
  import("../tools/components/ExpenseCalculatorTool").then((m) => ({
    default: m.ExpenseCalculatorTool,
  }))
);
const ResponsibilityDecisionTool = lazy(() =>
  import("../tools/components/ResponsibilityDecisionTool").then((m) => ({
    default: m.ResponsibilityDecisionTool,
  }))
);

function ToolLoadingFallback() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8 text-sm text-[var(--color-ink-secondary)]">
        Loading interactive tool...
      </div>
    </div>
  );
}

export function ToolDetailPage({ slug }: { slug: string }) {
  useEffect(() => {
    trackEvent("page_view", { destination: `/tools/${slug}` });
  }, [slug]);

  const renderTool = () => {
    switch (slug) {
      case "caregiver-workload-calculator":
        return <WorkloadCalculatorTool />;
      case "caregiver-time-tracker":
        return <TimeTrackerTool />;
      case "caregiver-capacity-assessment":
        return <CapacityAssessmentTool />;
      case "sibling-contribution-comparison":
        return <SiblingComparisonTool />;
      case "caregiving-task-assignment":
        return <TaskAssignmentTool />;
      case "sibling-meeting-planner":
        return <MeetingPlannerTool />;
      case "family-commitment-tracker":
        return <CommitmentTrackerTool />;
      case "ask-sibling-for-help":
        return <AskSiblingGeneratorTool />;
      case "caregiver-boundary-builder":
        return <BoundaryBuilderTool />;
      case "family-conversation-builder":
        return <ConversationBuilderTool />;
      case "caregiver-respite-planner":
        return <RespitePlannerTool />;
      case "backup-care-planner":
        return <BackupCarePlannerTool />;
      case "caregiving-schedule-builder":
        return <ScheduleBuilderTool />;
      case "family-care-expense-calculator":
        return <ExpenseCalculatorTool />;
      case "caregiving-responsibility-decision":
        return <ResponsibilityDecisionTool />;
      default:
        return null;
    }
  };

  const toolElement = renderTool();
  if (!toolElement) {
    return (
      <>
        <SeoHead
          title="Tool Not Found | Kinsembly"
          description="The requested caregiving tool could not be found."
          path={`/tools/${slug}`}
          noIndex
        />
        <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-medium text-[var(--color-navy)]">
          Tool not found
        </h1>
        <p className="mt-3 text-base text-[var(--color-ink-secondary)]">
          We could not find a caregiving tool at that address.
        </p>
        <Link
          to="/tools"
          className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Browse All 15 Free Tools</span>
        </Link>
      </section>
      </>
    );
  }

  return <Suspense fallback={<ToolLoadingFallback />}>{toolElement}</Suspense>;
}
