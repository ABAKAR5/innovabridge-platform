import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import PageHeader from "@/components/admin/PageHeader";
import PartnerAdmin from "@/components/admin/PartnerAdmin";

export default async function AdminPartnersPage({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  const session = await auth();
  const role = (session?.user as { role?: string } | undefined)?.role;
  if (!session || role !== "ADMIN") redirect("/admin/login");
  const { tab } = await searchParams;

  const [orgs, intros] = await Promise.all([
    prisma.organization.findMany({ include: { user: true }, orderBy: { createdAt: "desc" } }),
    prisma.introduction.findMany({ include: { project: true, organization: true }, orderBy: { createdAt: "desc" } }),
  ]);

  return (
    <div>
      <PageHeader title="Partenaires & Mises en relation" subtitle="Validation, consentement d'affichage et workflow de mise en relation." />
      <div className="mb-5 flex gap-2">
        <a href="/admin/partenaires?tab=organisations" className={`rounded-full px-4 py-2 text-sm font-semibold ${tab !== "introductions" ? "bg-brand-deep text-white" : "bg-white text-brand-deep"}`}>Organisations partenaires</a>
        <a href="/admin/partenaires?tab=introductions" className={`rounded-full px-4 py-2 text-sm font-semibold ${tab === "introductions" ? "bg-brand-deep text-white" : "bg-white text-brand-deep"}`}>Demandes de mise en relation</a>
      </div>
      <PartnerAdmin
        tab={tab === "introductions" ? "introductions" : "organisations"}
        orgs={orgs.map((o) => ({ id: o.id, name: o.name, type: o.type, email: o.user.email, isValidated: o.isValidated, displayConsent: o.displayConsent }))}
        intros={intros.map((i) => ({ id: i.id, projectTitle: i.project.title, orgName: i.organization.name, status: i.status, reason: i.reason || "", rejectionReason: i.rejectionReason || "", createdAt: i.createdAt.toISOString() }))}
      />
    </div>
  );
}
