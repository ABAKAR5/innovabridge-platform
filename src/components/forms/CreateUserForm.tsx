"use client";

import { useState } from "react";

export default function CreateUserForm() {
  const [form, setForm] = useState({ fullName: "", email: "", password: "", role: "VISITOR" });
  const [msg, setMsg] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/utilisateurs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const json = await res.json();
    setMsg(res.ok ? "Utilisateur créé." : json.error || "Erreur");
    if (res.ok) window.location.reload();
  }

  return (
    <form onSubmit={submit} className="bg-brand-gray rounded-xl p-4 space-y-3">
      <h2 className="font-heading font-bold text-brand-deep">Créer un utilisateur</h2>
      <input value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} placeholder="Nom complet" required className="w-full border border-brand-gray rounded-lg px-3 py-2 bg-white" />
      <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="E-mail" required className="w-full border border-brand-gray rounded-lg px-3 py-2 bg-white" />
      <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Mot de passe" required minLength={8} className="w-full border border-brand-gray rounded-lg px-3 py-2 bg-white" />
      <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="w-full border border-brand-gray rounded-lg px-3 py-2 bg-white">
        <option value="VISITOR">VISITOR</option>
        <option value="FOUNDER">FOUNDER</option>
        <option value="PARTNER">PARTNER</option>
        <option value="ADMIN">ADMIN</option>
      </select>
      <button type="submit" className="bg-brand-yellow text-brand-deep font-bold px-4 py-2 rounded-full text-sm">Créer</button>
      {msg && <p className="text-green-700 text-sm">{msg}</p>}
    </form>
  );
}
