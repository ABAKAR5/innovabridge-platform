import { redirect } from "next/navigation";

export default function LegacyAdminIntroductionsPage() {
  redirect("/admin/partenaires?tab=introductions");
}
