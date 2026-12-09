"use client";

import { usePathname } from "next/navigation";
import ConnectedShell from "@/components/connected/ConnectedShell";
import PublicChrome from "@/components/PublicChrome";

const CONNECTED_ROUTES = ["/dashboard", "/partenaire", "/admin"];

function isConnectedRoute(pathname: string): boolean {
  if (pathname === "/admin/login") return false;
  return CONNECTED_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );
}

/**
 * Decides between the public site chrome and the connected workspace. Member
 * sidebar destinations live under /dashboard and /partenaire, so public pages
 * remain public and the "Voir le site public" link stays meaningful.
 */
export default function AuthenticatedShell({
  children,
  role,
}: {
  children: React.ReactNode;
  role?: string;
}) {
  const pathname = usePathname();

  if (!isConnectedRoute(pathname)) {
    return <PublicChrome>{children}</PublicChrome>;
  }

  return <ConnectedShell role={role}>{children}</ConnectedShell>;
}
