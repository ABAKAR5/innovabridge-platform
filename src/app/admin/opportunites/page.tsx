import { redirect } from "next/navigation";
import Link from "next/link";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import PageHeader from "@/components/admin/PageHeader";
import OpportunityForm from "@/components/forms/OpportunityForm";
import OpportunityActions from "@/components/admin/OpportunityActions";

export default async function AdminOpportunitiesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string; edit?: string }>;
}) {
  const session = await auth();
  const role = (session?.user as { role?: string } | undefined)?.role;
  if (!session || role !== "ADMIN") redirect("/admin/login");

  const params = await searchParams;
  const q = params.q?.trim();
  const status = params.status === "published" || params.status === "draft" ? params.status : "all";

  const opps = await prisma.opportunity.findMany({
    where: {
      ...(status === "published" ? { isPublished: true } : status === "draft" ? { isPublished: false } : {}),
      ...(q ? { title: { contains: q, mode: "insensitive" } } : {}),
    },
    orderBy: { createdAt: "desc" },
  });

  const editing = params.edit ? opps.find((o) => o.id === params.edit) || await prisma.opportunity.findUnique({ where: { id: params.edit } }) : null;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Opportunités & Actualités"
        subtitle="Création, modification, publication et suppression. Seules les opportunités publiées apparaissent sur le site public."
      />

      {editing ? (
        <div>
          <Link href="/admin/opportunites" className="mb-3 inline-block text-sm font-semibold text-brand-turquoise hover:underline">← Nouvelle opportunité</Link>
          <OpportunityForm initial={{
            id: editing.id,
            title: editing.title,
            type: editing.type,
            description: editing.description,
            deadline: editing.deadline?.toISOString() || null,
            link: editing.link,
            isPublished: editing.isPublished,
          }} />
        </div>
      ) : (
        <OpportunityForm />
      )}

      <form method="get" className="grid gap-2 rounded-xl border border-brand-gray bg-white p-4 md:grid-cols-4">
        <input name="q" defaultValue={q || ""} placeholder="Rechercher un titre" className="rounded-lg border border-slate-300 px-3 py-2 text-sm md:col-span-2" />
        <select name="status" defaultValue={status} className="rounded-lg border border-slate-300 px-3 py-2 text-sm">
          <option value="all">Toutes</option>
          <option value="published">Publiées</option>
          <option value="draft">Brouillons</option>
        </select>
        <button type="submit" className="rounded-lg bg-brand-yellow px-3 py-2 text-sm font-bold text-brand-deep">Filtrer</button>
      </form>

      <div className="space-y-3">
        {opps.map((o) => (
          <div key={o.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-brand-gray bg-white p-4">
            <div>
              <h3 className="font-heading font-bold text-brand-deep">{o.title}</h3>
              <p className="text-xs text-slate-500">
                {o.type} — {o.deadline ? `échéance ${o.deadline.toLocaleDateString("fr-FR")}` : "sans échéance"} — {o.createdAt.toLocaleDateString("fr-FR")}
              </p>
              <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold ${o.isPublished ? "bg-brand-turquoise/10 text-brand-turquoise" : "bg-slate-100 text-slate-600"}`}>
                {o.isPublished ? "Publiée" : "Brouillon"}
              </span>
            </div>
            <OpportunityActions id={o.id} isPublished={o.isPublished} />
          </div>
        ))}
        {opps.length === 0 && <p className="text-sm text-slate-500">Aucune opportunité.</p>}
      </div>
    </div>
  );
}
