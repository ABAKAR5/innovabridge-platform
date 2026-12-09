export type AppRole = "VISITOR" | "FOUNDER" | "PARTNER" | "ADMIN";

const ROLE_HOME: Record<AppRole, string> = {
  ADMIN: "/admin",
  PARTNER: "/partenaire",
  FOUNDER: "/dashboard",
  VISITOR: "/",
};

const ROLE_LABEL: Record<AppRole, string> = {
  ADMIN: "Administrateur",
  PARTNER: "Partenaire",
  FOUNDER: "Porteur",
  VISITOR: "Visiteur",
};

/** Landing page for each role. Used after login and for cross-role redirects. */
export function homeForRole(role?: string | null): string {
  return (role && ROLE_HOME[role as AppRole]) || "/";
}

/** Human readable French role label shown in the connected shell. */
export function roleLabel(role?: string | null): string {
  return (role && ROLE_LABEL[role as AppRole]) || "Utilisateur";
}
