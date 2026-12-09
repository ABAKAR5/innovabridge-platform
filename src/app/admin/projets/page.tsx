import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import PageHeader from "@/components/admin/PageHeader";

const statusOptions = ["RECEIVED", "EVALUATION", "ORIENTED", "ACCOMPANIED", "INTRODUCED", "PRESENTED", "FOLLOWUP", "CLOSED"];
const poleOptions = ["INCUBATION", "INVEST", "PARTNERS", "LAB", "ACADEMY", "EVENTS"];

export default async function AdminProjectsPage({ searchParams }: { searchParams: Promise<{ q?: string; status?: string; pole?: string; domain?: string }> }) {
  const session = await auth();
  const role = (session?.user as { role?: string } | undefined)?.role;
  if (!session || role !== "ADMIN") redirect("/admin/login");

  const params = await searchParams;
  const q = params.q?.trim();
  const status = params.status;
  const pole = params.pole;
  const domain = params.domain?.trim();

  const projects = await prisma.project.findMany({
    where: {
      ...(status ? { status: status as never } : {}),
      ...(pole ? { assignedPole: pole as never } : {}),
      ...(domain ? { domain: { contains: domain, mode: "insensitive" } } : {}),
      ...(q ? { OR: [{ title: { contains: q, mode: "insensitive" } }, { owner: { fullName: { contains: q, mode: "insensitive" } } }] } : {}),
    },
    include: { owner: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <PageHeader title="Projets & Candidatures" subtitle={`${projects.length} projet(s) — filtres par statut, pôle, domaine et recherche.`} />
      <form className="mb-4 grid gap-2 rounded-xl border border-brand-gray bg-white p-4 md:grid-cols-5">
        <input name="q" defaultValue={q || ""} placeholder="Titre ou porteur" className="rounded-lg border border-slate-300 px-3 py-2 text-sm md:col-span-2" />
        <select name="status" defaultValue={status || ""} className="rounded-lg border border-slate-300 px-3 py-2 text-sm">
          <option value="">Tous les statuts</option>
          {statusOptions.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <select name="pole" defaultValue={pole || ""} className="rounded-lg border border-slate-300 px-3 py-2 text-sm">
          <option value="">Tous les pôles</option>
          {poleOptions.map((p) => <option key={p} value={p}>{p}</option>)}
        </select>
        <div className="flex gap-2">
          <input name="domain" defaultValue={domain || ""} placeholder="Domaine" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
          <button className="rounded-lg bg-brand-yellow px-3 py-2 text-sm font-bold text-brand-deep">Filtrer</button>
        </div>
      </form>

      <div className="overflow-x-auto rounded-xl border border-brand-gray bg-white">
        <table className="w-full min-w-[760px] text-sm">
          <thead className="bg-brand-gray text-left text-slate-600">
            <tr>
              <th className="p-3">Titre</th><th className="p-3">Porteur</th><th className="p-3">Domaine</th><th className="p-3">Stade</th><th className="p-3">Pôle</th><th className="p-3">Statut</th><th className="p-3">Date</th><th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((p) => (
              <tr key={p.id} className="border-t border-brand-gray">
                <td className="p-3 font-semibold text-brand-deep">{p.title}</td>
                <td className="p-3">{p.owner.fullName}</td>
                <td className="p-3">{p.domain}</td>
                <td className="p-3">{p.stage}</td>
                <td className="p-3">{p.assignedPole || "—"}</td>
                <td className="p-3"><span className="rounded-full bg-brand-turquoise/10 px-2 py-1 text-xs font-semibold text-brand-turquoise">{p.status}</span></td>
                <td className="p-3">{p.createdAt.toLocaleDateString("fr-FR")}</td>
                <td className="p-3"><Link href={`/admin/projets/${p.id}`} className="font-semibold text-brand-turquoise hover:underline">Gérer</Link></td>
              </tr>
            ))}
            {projects.length === 0 && <tr><td colSpan={8} className="p-6 text-center text-slate-500">Aucun projet trouvé.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
