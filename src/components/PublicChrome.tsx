"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

// Auth and admin screens are full-height split layouts: the public header and
// footer would break them, so they render without this chrome.
const CHROMELESS_ROUTES = ["/admin", "/connexion", "/inscription", "/mot-de-passe-oublie"];

export default function PublicChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const chromeless = CHROMELESS_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );

  if (chromeless) return <>{children}</>;

  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
