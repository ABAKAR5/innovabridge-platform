export const PROJECT_STATUS_ORDER = [
  "RECEIVED",
  "EVALUATION",
  "ORIENTED",
  "ACCOMPANIED",
  "INTRODUCED",
  "PRESENTED",
  "FOLLOWUP",
  "CLOSED",
] as const;

export type ProjectStatusKey = (typeof PROJECT_STATUS_ORDER)[number];

export const PROJECT_STATUS_LABELS: Record<ProjectStatusKey, string> = {
  RECEIVED: "Reçu",
  EVALUATION: "En évaluation",
  ORIENTED: "Orienté",
  ACCOMPANIED: "En accompagnement",
  INTRODUCED: "Mis en relation",
  PRESENTED: "Présenté",
  FOLLOWUP: "Suivi",
  CLOSED: "Clos",
};

export const PROJECT_STATUS_SHORT: Record<ProjectStatusKey, string> = {
  RECEIVED: "Reçu",
  EVALUATION: "Évaluation",
  ORIENTED: "Orienté",
  ACCOMPANIED: "Accompagné",
  INTRODUCED: "Relation",
  PRESENTED: "Présenté",
  FOLLOWUP: "Suivi",
  CLOSED: "Clos",
};

export const POLE_LABELS: Record<string, string> = {
  INCUBATION: "INNOVA INCUBATION",
  INVEST: "INNOVA INVEST",
  PARTNERS: "INNOVA PARTNERS",
  LAB: "INNOVA LAB",
  ACADEMY: "INNOVA ACADEMY",
  EVENTS: "INNOVA EVENTS",
};

export const STAGE_LABELS: Record<string, string> = {
  IDEA: "Idée",
  PROTOTYPE: "Prototype",
  IN_PROGRESS: "Activité en cours",
};

export type ProjectVisibility = "PRIVATE" | "PARTNERS_ONLY" | "PUBLIC";

export const VISIBILITY_LABELS: Record<ProjectVisibility, string> = {
  PRIVATE: "Privé",
  PARTNERS_ONLY: "Partenaires",
  PUBLIC: "Public",
};

export function projectStatusIndex(status: string): number {
  const index = PROJECT_STATUS_ORDER.indexOf(status as ProjectStatusKey);
  return index === -1 ? 0 : index;
}

export function projectStatusLabel(status: string): string {
  return PROJECT_STATUS_LABELS[status as ProjectStatusKey] ?? status;
}

export function poleLabel(pole?: string | null): string | null {
  if (!pole) return null;
  return POLE_LABELS[pole] ?? pole;
}

/**
 * Derived visibility badge for a project card.
 *
 * A project is considered public only when it has an active publication
 * consent, at least one PUBLIC field and has been published by the team.
 * Otherwise the most open field visibility is shown.
 */
export function projectVisibility(project: {
  isPublished: boolean;
  fields: { visibility: string }[];
  consents: { consentType: string }[];
}): ProjectVisibility {
  const hasPublicationConsent = project.consents.some((c) => c.consentType === "PUBLICATION");
  const hasPublicField = project.fields.some((f) => f.visibility === "PUBLIC");
  const hasPartnerField = project.fields.some((f) => f.visibility === "PARTNERS_ONLY");

  if (project.isPublished && hasPublicationConsent && hasPublicField) return "PUBLIC";
  if (hasPartnerField || (hasPublicationConsent && hasPublicField)) return "PARTNERS_ONLY";
  return "PRIVATE";
}

export function formatDate(value: Date | string): string {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

export function formatLongDate(value: Date | string): string {
  return new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}
