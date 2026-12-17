import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import PageHeader from "@/components/admin/PageHeader";
import UserAdmin from "@/components/admin/UserAdmin";
import CreateUserForm from "@/components/forms/CreateUserForm";

export default async function AdminUsersPage() {
  const session = await auth();
  const role = (session?.user as { role?: string } | undefined)?.role;
  if (!session || role !== "ADMIN") redirect("/admin/login");

  const currentUserId = (session.user as { id?: string }).id ?? null;

  const users = await prisma.user.findMany({
    orderBy: [{ role: "desc" }, { createdAt: "desc" }],
    include: {
      _count: { select: { projects: true, organizations: true } },
    },
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Utilisateurs & Rôles"
        subtitle="Consultez les comptes, modifiez leurs informations et gérez les rôles et accès à la plateforme."
      />

      <CreateUserForm />

      <UserAdmin
        currentUserId={currentUserId}
        users={users.map((user) => ({
          id: user.id,
          fullName: user.fullName,
          email: user.email,
          phone: user.phone,
          role: user.role,
          isActive: user.isActive,
          createdAt: user.createdAt.toISOString(),
          updatedAt: user.updatedAt.toISOString(),
          projectsCount: user._count.projects,
          organizationsCount: user._count.organizations,
        }))}
      />
    </div>
  );
}
