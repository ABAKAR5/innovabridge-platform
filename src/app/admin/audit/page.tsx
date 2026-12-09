import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import PageHeader from "@/components/admin/PageHeader";

export default async function AdminAuditPage({
  searchParams,
}: {
  searchParams: Promise<{ userId?: string; action?: string; entityType?: string }>;
}) {
  const session = await auth();
  const role = (session?.user as { role?: string } | undefined)?.role;
  if (!session || role !== "ADMIN") redirect("/admin/login");

  const params = await searchParams;
  const userId = params.userId || "";
  const action = params.action?.trim() || "";
  const entityType = params.entityType?.trim() || "";

  const [logs, users, actions] = await Promise.all([
    prisma.auditLog.findMany({
      where: {
        ...(userId ? { userId } : {}),
        ...(action ? { action: { contains: action, mode: "insensitive" } } : {}),
        ...(entityType ? { entityType: { contains: entityType, mode: "insensitive" } } : {}),
      },
      include: { user: true },
      orderBy: { createdAt: "desc" },
      take: 200,
    }),
    prisma.user.findMany({ where: { role: "ADMIN" }, select: { id: true, fullName: true }, orderBy: { fullName: "asc" } }),
    prisma.auditLog.findMany({ distinct: ["action"], select: { action: true }, orderBy: { action: "asc" }, take: 100 }),
  ]);

  return (
    <div>
      <PageHeader
        title="Journal d'Audit"
        subtitle="Traçabilité des actions administratives : création, modification, validation, publication, export."
      />

      <form method="get" className="mb-4 grid gap-2 rounded-xl border border-brand-gray bg-white p-4 md:grid-cols-4">
        <select name="userId" defaultValue={userId} className="rounded-lg border border-slate-300 px-3 py-2 text-sm">
          <option value="">Tous les utilisateurs</option>
          {users.map((u) => <option key={u.id} value={u.id}>{u.fullName}</option>)}
        </select>
        <select name="action" defaultValue={action} className="rounded-lg border border-slate-300 px-3 py-2 text-sm">
          <option value="">Toutes les actions</option>
          {actions.map((a) => <option key={a.action} value={a.action}>{a.action}</option>)}
        </select>
        <input name="entityType" defaultValue={entityType} placeholder="Type d'entité" className="rounded-lg border border-slate-300 px-3 py-2 text-sm" />
        <button type="submit" className="rounded-lg bg-brand-yellow px-3 py-2 text-sm font-bold text-brand-deep">Filtrer</button>
      </form>

      <div className="overflow-x-auto rounded-xl border border-brand-gray bg-white">
        <table className="w-full min-w-[900px] text-sm">
          <thead className="bg-brand-gray text-left text-slate-600">
            <tr>
              <th className="p-3">Horodatage</th>
              <th className="p-3">Utilisateur</th>
              <th className="p-3">Action</th>
              <th className="p-3">Entité</th>
              <th className="p-3">ID entité</th>
              <th className="p-3">Détails</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((l) => (
              <tr key={l.id} className="border-t border-brand-gray align-top">
                <td className="p-3 whitespace-nowrap">{l.createdAt.toLocaleString("fr-FR")}</td>
                <td className="p-3">{l.user?.fullName || "Système / inconnu"}</td>
                <td className="p-3"><span className="rounded-full bg-brand-turquoise/10 px-2 py-1 text-xs font-semibold text-brand-turquoise">{l.action}</span></td>
                <td className="p-3">{l.entityType}</td>
                <td className="p-3 font-mono text-xs">{l.entityId || "—"}</td>
                <td className="max-w-[320px] p-3 text-xs text-slate-600 break-words">{l.details || "—"}</td>
              </tr>
            ))}
            {logs.length === 0 && <tr><td colSpan={6} className="p-6 text-center text-slate-500">Aucune entrée.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
