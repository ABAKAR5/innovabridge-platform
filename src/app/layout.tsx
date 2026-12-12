import type { Metadata } from "next";
import { Montserrat, Inter } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { SessionProvider } from "next-auth/react";
import { auth } from "@/lib/auth";
import "./globals.css";
import PublicChrome from "@/components/PublicChrome";
import AuthenticatedShell from "@/components/AuthenticatedShell";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "INNOVA BRIDGE- Connecting Ideas to Opportunities",
  description:
    "INNOVA BRIDGE accueille, analyse, accompagne et met en relation porteurs d'idées, inventeurs, entrepreneurs, entreprises, investisseurs et institutions à Abéché, Tchad.",
  openGraph: {
    title: "INNOVA BRIDGE -  Connecting Ideas to Opportunities",
    description:
      "Plateforme d'accompagnement et de mise en relation pour porteurs de projets à Abéché, Tchad.",
    type: "website",
    locale: "fr_FR",
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://innovabridge.org"),
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const messages = await getMessages();
  const session = await auth();
  const role = (session?.user as { role?: string } | undefined)?.role;

  if (session) {
    return (
      <html lang="fr" className={`${montserrat.variable} ${inter.variable}`}>
        <body className="min-h-screen flex flex-col bg-white text-brand-deep antialiased">
          <SessionProvider>
            <NextIntlClientProvider messages={messages}>
              <AuthenticatedShell role={role}>{children}</AuthenticatedShell>
            </NextIntlClientProvider>
          </SessionProvider>
        </body>
      </html>
    );
  }

  return (
    <html lang="fr" className={`${montserrat.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-brand-deep antialiased">
        <SessionProvider>
          <NextIntlClientProvider messages={messages}>
            <PublicChrome>{children}</PublicChrome>
          </NextIntlClientProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
