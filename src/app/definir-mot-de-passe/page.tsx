import SetPasswordForm from "@/components/forms/SetPasswordForm";

export const metadata = {
  title: "Définir mon mot de passe — INNOVA BRIDGE",
  description: "Activez votre compte ou réinitialisez votre mot de passe INNOVA BRIDGE.",
};

export default async function SetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;
  return <SetPasswordForm token={token || ""} />;
}
