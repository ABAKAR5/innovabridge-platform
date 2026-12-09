import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import PageHeader from "@/components/admin/PageHeader";
import UserAdmin from "@/components/admin/UserAdmin";
import CreateUserForm from "@/components/forms/CreateUserForm";

export default async function AdminUsersPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const session = await auth();
  const role = (session?.user as { role?: string } | undefined)?.role;
  if (!session || role !== "ADMIN") redirect("/admin/login");
  const { q } = await searchParams;

  const users = await prisma.user.findMany({
    where: q ? { OR: [{ fullName: { contains: q, mode: "insensitive" } }, { email: { contains: q, mode: "insensitive" } }] } : {},
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <PageHeader title="Utilisateurs & Rôles" subtitle="Recherche, activation/désactivation et gestion des rôles." />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <UserAdmin users={users.map((u) => ({ id: u.id, fullName: u.fullName, email: u.email, role: u.role, isActive: u.isActive, createdAt: u.createdAt.toISOString() }))} />
        </div>
        <CreateUserForm />
      </div>
    </div>
  );
}
