"use client";

import { useState } from "react";
import Link from "next/link";
import AuthScreen, { AuthField, authInputClass } from "@/components/auth/AuthScreen";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <AuthScreen
      title="Mot de passe oublié ?"
      subtitle="Saisissez votre e-mail pour recevoir un lien de réinitialisation."
      panelKicker="Accès au compte"
      panelTitle="Un accès simple, sécurisé, sans détour."
      panelText="Recevez un lien de réinitialisation et retrouvez votre espace, vos projets et vos échanges."
      footer={<Link href="/connexion" className="font-semibold text-brand-turquoise hover:underline">← Retour à la connexion</Link>}
    >
      {sent ? (
        <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-700">
          Si un compte existe pour cette adresse, un lien de réinitialisation a été envoyé.
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            console.log(`[PASSWORD RESET] ${email}`);
            setSent(true);
          }}
          className="space-y-4"
        >
          <AuthField label="E-mail">
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className={authInputClass} autoComplete="email" />
          </AuthField>
          <button type="submit" className="w-full rounded-lg bg-brand-yellow px-5 py-3 font-bold text-brand-deep transition hover:brightness-95">
            Envoyer le lien
          </button>
        </form>
      )}
    </AuthScreen>
  );
}
