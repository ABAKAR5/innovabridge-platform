import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";
import { SESSION_COOKIE_NAME, SESSION_COOKIE_SECURE } from "@/lib/session-cookie";
import { homeForRole } from "@/lib/roles";

/**
 * Strict role gate for the three connected spaces:
 *   ADMIN -> /admin, PARTNER -> /partenaire, FOUNDER -> /dashboard.
 * A valid session with the wrong role is always sent to its own home, never to
 * a crossed space. Unauthenticated visitors go to the matching login page.
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isAdminPage = pathname === "/admin" || pathname.startsWith("/admin/");
  const isAdminApi = pathname.startsWith("/api/admin/");
  const isFounderPage = pathname === "/dashboard" || pathname.startsWith("/dashboard/");
  const isPartnerPage = pathname === "/partenaire" || pathname.startsWith("/partenaire/");

  if (!isAdminPage && !isAdminApi && !isFounderPage && !isPartnerPage) {
    return NextResponse.next();
  }

  if (pathname === "/admin/login") return NextResponse.next();

  const secret = process.env.NEXTAUTH_SECRET || process.env.AUTH_SECRET;
  const token = secret
    ? await getToken({
        req: request,
        secret,
        cookieName: SESSION_COOKIE_NAME,
        secureCookie: SESSION_COOKIE_SECURE,
      })
    : null;
  const role = token?.role as string | undefined;

  if (!token) {
    if (isAdminApi) {
      return NextResponse.json({ error: "Accès réservé aux administrateurs." }, { status: 403 });
    }
    const url = new URL(isAdminPage ? "/admin/login" : "/connexion", request.url);
    url.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(url);
  }

  if (isAdminPage || isAdminApi) {
    if (role !== "ADMIN") {
      if (isAdminApi) {
        return NextResponse.json({ error: "Accès réservé aux administrateurs." }, { status: 403 });
      }
      return NextResponse.redirect(new URL(homeForRole(role), request.url));
    }
  } else if (isFounderPage && role !== "FOUNDER") {
    return NextResponse.redirect(new URL(homeForRole(role), request.url));
  } else if (isPartnerPage && role !== "PARTNER") {
    return NextResponse.redirect(new URL(homeForRole(role), request.url));
  }

  // CSRF for state-changing admin API requests (same-origin only).
  if (isAdminApi && !["GET", "HEAD", "OPTIONS"].includes(request.method)) {
    const origin = request.headers.get("origin");
    const host = request.headers.get("host");
    if (origin && host) {
      try {
        const originHost = new URL(origin).host;
        if (originHost !== host) {
          return NextResponse.json({ error: "Origine non autorisée." }, { status: 403 });
        }
      } catch {
        return NextResponse.json({ error: "Origine invalide." }, { status: 403 });
      }
    }
  }

  const response = NextResponse.next();
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  return response;
}

export const config = {
  matcher: [
    "/admin",
    "/admin/:path*",
    "/api/admin/:path*",
    "/dashboard",
    "/dashboard/:path*",
    "/partenaire",
    "/partenaire/:path*",
  ],
};
