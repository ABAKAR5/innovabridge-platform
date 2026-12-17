export type OpportunityTone = "open" | "soon" | "closed";

export type OpportunityItem = {
  id: string;
  title: string;
  type: string;
  typeLabel: string;
  description: string;
  link: string | null;
  deadlineDay: string | null;
  deadlineMonth: string | null;
  deadlineLabel: string | null;
  statusLabel: string;
  statusTone: OpportunityTone;
};

export const OPPORTUNITY_TYPE_LABELS: Record<string, string> = {
  CALL_FOR_PROJECTS: "Appel à projets",
  CONTEST: "Concours",
  TRAINING: "Formation",
  OTHER: "Opportunité",
};

export const OPPORTUNITY_TYPE_STYLES: Record<string, string> = {
  CALL_FOR_PROJECTS: "bg-brand-turquoise/10 text-brand-turquoise",
  CONTEST: "bg-brand-yellow/20 text-[#8a6400]",
  TRAINING: "bg-brand-deep/5 text-brand-deep",
  OTHER: "bg-brand-gray text-brand-deep/60",
};

export function formatOpportunityDay(date: Date) {
  return new Intl.DateTimeFormat("fr-FR", { day: "2-digit" }).format(date);
}

export function formatOpportunityMonth(date: Date) {
  return new Intl.DateTimeFormat("fr-FR", { month: "short" })
    .format(date)
    .replace(".", "")
    .toUpperCase();
}

export function formatOpportunityFullDate(date: Date) {
  const value = new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export function opportunityDeadlineState(deadline: Date | null, now = Date.now()) {
  if (!deadline) return { label: "Candidature ouverte", tone: "open" as const };
  const days = Math.ceil((deadline.getTime() - now) / 86_400_000);
  if (days < 0) return { label: "Date limite dépassée", tone: "closed" as const };
  if (days === 0) return { label: "Dernier jour", tone: "soon" as const };
  if (days <= 7) return { label: `Plus que ${days} jour${days > 1 ? "s" : ""}`, tone: "soon" as const };
  return { label: "Candidature ouverte", tone: "open" as const };
}

type OpportunityInput = {
  id: string;
  title: string;
  type: string;
  description: string;
  deadline: Date | null;
  link: string | null;
};

export function toOpportunityItem(opportunity: OpportunityInput, now = Date.now()): OpportunityItem {
  const state = opportunityDeadlineState(opportunity.deadline, now);
  return {
    id: opportunity.id,
    title: opportunity.title,
    type: opportunity.type,
    typeLabel: OPPORTUNITY_TYPE_LABELS[opportunity.type] ?? "Opportunité",
    description: opportunity.description,
    link: opportunity.link,
    deadlineDay: opportunity.deadline ? formatOpportunityDay(opportunity.deadline) : null,
    deadlineMonth: opportunity.deadline ? formatOpportunityMonth(opportunity.deadline) : null,
    deadlineLabel: opportunity.deadline
      ? `Clôture le ${formatOpportunityFullDate(opportunity.deadline)}`
      : null,
    statusLabel: state.label,
    statusTone: state.tone,
  };
}
