import { redirect } from "next/navigation";

export default function LegacyAdminWeeklyPage() {
  redirect("/admin/evenements");
}
