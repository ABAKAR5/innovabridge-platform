import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import PageHeader from "@/components/admin/PageHeader";
import ProfileForm from "@/components/admin/ProfileForm";

export default async function AdminProfilePage() {
  const session = await auth();
  const user = session?.user as { id?: string; role?: string } | undefined;
  if (!user?.id || user.role !== "ADMIN") redirect("/admin/login");

  const admin = await prisma.user.findUnique({ where: { id: user.id } });
  if (!admin) redirect("/admin/login");

  return (
    <div>
      <PageHeader
        title="Mon profil"
        subtitle={`Administrateur · membre depuis ${admin.createdAt.toLocaleDateString("fr-FR")}`}
      />
      <ProfileForm fullName={admin.fullName} email={admin.email} phone={admin.phone || ""} />
    </div>
  );
}
