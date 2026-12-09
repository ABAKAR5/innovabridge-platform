"use client";

import { useState } from "react";
import { PasswordInput, authInputClass } from "@/components/auth/AuthScreen";

export default function ProfileForm({ fullName, email, phone }: { fullName: string; email: string; phone: string }) {
  const [name, setName] = useState(fullName);
  const [phoneValue, setPhone] = useState(phone);
  const [profileMsg, setProfileMsg] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordMsg, setPasswordMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  async function saveProfile(e: React.FormEvent) {
    e.preventDefault();
    setProfileMsg("");
    setErrorMsg("");
    const res = await fetch("/api/admin/profil", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fullName: name, phone: phoneValue }),
    });
    const json = await res.json();
    if (res.ok) setProfileMsg("Profil mis à jour.");
    else setErrorMsg(json.error || "Erreur");
  }

  async function savePassword(e: React.FormEvent) {
    e.preventDefault();
    setPasswordMsg("");
    setErrorMsg("");
    if (newPassword !== confirmPassword) {
      setErrorMsg("Les mots de passe ne correspondent pas.");
      return;
    }
    const res = await fetch("/api/admin/profil/password", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ currentPassword, newPassword }),
    });
    const json = await res.json();
    if (res.ok) {
      setPasswordMsg("Mot de passe modifié avec succès.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } else {
      setErrorMsg(json.error || "Erreur");
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <form onSubmit={saveProfile} className="space-y-3 rounded-xl border border-brand-gray bg-white p-5">
        <h2 className="font-heading font-bold text-brand-deep">Mes informations</h2>
        <label className="block text-sm font-semibold text-slate-700">Nom complet
          <input value={name} onChange={(e) => setName(e.target.value)} required className={`${authInputClass} mt-1`} />
        </label>
        <label className="block text-sm font-semibold text-slate-700">E-mail (non modifiable)
          <input value={email} readOnly className={`${authInputClass} mt-1 bg-brand-gray`} />
        </label>
        <label className="block text-sm font-semibold text-slate-700">Téléphone
          <input value={phoneValue} onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))} inputMode="numeric" pattern="[0-9]*" className={`${authInputClass} mt-1`} />
        </label>
        <button type="submit" className="rounded-lg bg-brand-yellow px-4 py-2 text-sm font-bold text-brand-deep">Enregistrer</button>
        {profileMsg && <p className="text-sm text-green-700">{profileMsg}</p>}
      </form>

      <form onSubmit={savePassword} className="space-y-3 rounded-xl border border-brand-gray bg-white p-5">
        <h2 className="font-heading font-bold text-brand-deep">Changer le mot de passe</h2>
        <label className="block text-sm font-semibold text-slate-700">Mot de passe actuel
          <span className="mt-1 block"><PasswordInput value={currentPassword} onChange={setCurrentPassword} /></span>
        </label>
        <label className="block text-sm font-semibold text-slate-700">Nouveau mot de passe (8 caractères minimum)
          <span className="mt-1 block"><PasswordInput value={newPassword} onChange={setNewPassword} minLength={8} /></span>
        </label>
        <label className="block text-sm font-semibold text-slate-700">Confirmer le nouveau mot de passe
          <span className="mt-1 block"><PasswordInput value={confirmPassword} onChange={setConfirmPassword} minLength={8} /></span>
        </label>
        <button type="submit" className="rounded-lg bg-brand-yellow px-4 py-2 text-sm font-bold text-brand-deep">Modifier le mot de passe</button>
        {passwordMsg && <p className="text-sm text-green-700">{passwordMsg}</p>}
      </form>

      {errorMsg && <p role="alert" className="lg:col-span-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{errorMsg}</p>}
    </div>
  );
}
