"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { roleLabel } from "@/lib/roles";

export type AdminUser = {
  id: string;
  fullName: string;
  email: string;
  phone: string | null;
  role: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  projectsCount: number;
  organizationsCount: number;
};

type Props = {
  users: AdminUser[];
  currentUserId: string | null;
};

const ROLE_OPTIONS = ["VISITOR", "FOUNDER", "PARTNER", "ADMIN"] as const;

const ROLE_TONE: Record<string, string> = {
  ADMIN: "bg-brand-deep/5 text-brand-deep ring-brand-deep/10",
  PARTNER: "bg-brand-turquoise/10 text-brand-turquoise ring-brand-turquoise/20",
  FOUNDER: "bg-brand-yellow/15 text-[#8a6400] ring-brand-yellow/30",
  VISITOR: "bg-slate-100 text-slate-600 ring-slate-200",
};

type FormState = {
  fullName: string;
  email: string;
  phone: string;
  role: string;
  isActive: boolean;
  password: string;
};

const EMPTY_FORM: FormState = {
  fullName: "",
  email: "",
  phone: "",
  role: "VISITOR",
  isActive: true,
  password: "",
};

const dateFmt = new Intl.DateTimeFormat("fr-FR", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

function formatDay(iso: string) {
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? "—" : dateFmt.format(date);
}

function initials(name: string) {
  const parts = name.split(/\s+/).filter(Boolean).slice(0, 2);
  const value = parts.map((part) => part[0]).join("").toUpperCase();
  return value || "?";
}

function toForm(user: AdminUser): FormState {
  return {
    fullName: user.fullName,
    email: user.email,
    phone: user.phone ?? "",
    role: user.role,
    isActive: user.isActive,
    password: "",
  };
}

const FIELD_CLASS =
  "mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-brand-deep outline-none transition focus:border-brand-turquoise focus:ring-2 focus:ring-brand-turquoise/20";

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-slate-100 py-2.5 last:border-0">
      <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">{label}</span>
      <span className="text-right text-sm font-medium text-brand-deep">{children}</span>
    </div>
  );
}

function RoleBadge({ role }: { role: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ring-1 ${
        ROLE_TONE[role] ?? ROLE_TONE.VISITOR
      }`}
    >
      {roleLabel(role)}
    </span>
  );
}

function StatusBadge({ active }: { active: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
        active ? "bg-brand-turquoise/10 text-brand-turquoise" : "bg-red-50 text-red-600"
      }`}
    >
      <span
        aria-hidden
        className={`h-1.5 w-1.5 rounded-full ${active ? "bg-brand-turquoise" : "bg-red-500"}`}
      />
      {active ? "Actif" : "Désactivé"}
    </span>
  );
}

export default function UserAdmin({ users, currentUserId }: Props) {
  const router = useRouter();

  const [query, setQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const [selected, setSelected] = useState<AdminUser | null>(null);
  const [mode, setMode] = useState<"view" | "edit">("view");
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const [deleteTarget, setDeleteTarget] = useState<AdminUser | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  const stats = useMemo(
    () => ({
      total: users.length,
      active: users.filter((user) => user.isActive).length,
      admins: users.filter((user) => user.role === "ADMIN").length,
      inactive: users.filter((user) => !user.isActive).length,
    }),
    [users]
  );

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return users.filter((user) => {
      const matchesQuery =
        !needle ||
        `${user.fullName} ${user.email} ${user.phone ?? ""}`.toLowerCase().includes(needle);
      const matchesRole = roleFilter === "all" || user.role === roleFilter;
      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "active" ? user.isActive : !user.isActive);
      return matchesQuery && matchesRole && matchesStatus;
    });
  }, [users, query, roleFilter, statusFilter]);

  function openUser(user: AdminUser, nextMode: "view" | "edit" = "view") {
    setSelected(user);
    setMode(nextMode);
    setForm(toForm(user));
    setFeedback(null);
  }

  function closeDrawer() {
    if (saving) return;
    setSelected(null);
    setMode("view");
    setFeedback(null);
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!selected) return;
    setSaving(true);
    setFeedback(null);

    try {
      const res = await fetch(`/api/admin/utilisateurs/${selected.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          email: form.email.trim().toLowerCase(),
          phone: form.phone.trim() || null,
          role: form.role,
          isActive: form.isActive,
          password: form.password || undefined,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(json.error || "Enregistrement impossible.");

      const updated: AdminUser = {
        ...selected,
        fullName: form.fullName.trim(),
        email: form.email.trim().toLowerCase(),
        phone: form.phone.trim() || null,
        role: form.role,
        isActive: form.isActive,
        updatedAt: new Date().toISOString(),
      };

      setSelected(updated);
      setForm(toForm(updated));
      setMode("view");
      setFeedback({ ok: true, text: "Utilisateur mis à jour." });
      router.refresh();
    } catch (err) {
      setFeedback({
        ok: false,
        text: err instanceof Error ? err.message : "Enregistrement impossible.",
      });
    } finally {
      setSaving(false);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    setDeleteError("");

    try {
      const res = await fetch(`/api/admin/utilisateurs/${deleteTarget.id}`, { method: "DELETE" });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(json.error || "Suppression impossible.");

      if (selected?.id === deleteTarget.id) {
        setSelected(null);
        setMode("view");
      }
      setDeleteTarget(null);
      router.refresh();
    } catch (err) {
      setDeleteError(err instanceof Error ? err.message : "Suppression impossible.");
    } finally {
      setDeleting(false);
    }
  }

  const isSelf = selected?.id === currentUserId;
  const deleteIsSelf = deleteTarget?.id === currentUserId;

  return (
    <div className="space-y-5">
      {/* Counters */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Comptes", value: stats.total, dot: "bg-brand-deep" },
          { label: "Actifs", value: stats.active, dot: "bg-brand-turquoise" },
          { label: "Administrateurs", value: stats.admins, dot: "bg-brand-yellow" },
          { label: "Désactivés", value: stats.inactive, dot: "bg-red-500" },
        ].map((card) => (
          <div
            key={card.label}
            className="rounded-xl border border-slate-200/80 bg-white px-4 py-3 shadow-sm"
          >
            <div className="flex items-center gap-1.5">
              <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${card.dot}`} />
              <span className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                {card.label}
              </span>
            </div>
            <p className="mt-1 font-heading text-2xl font-extrabold leading-none text-brand-deep">
              {card.value}
            </p>
          </div>
        ))}
      </div>

      {/* Directory */}
      <section className="rounded-2xl border border-slate-200/80 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-4 py-3.5">
          <div>
            <h2 className="font-heading text-sm font-bold text-brand-deep">Annuaire des comptes</h2>
            <p className="text-xs text-slate-500">
              Cliquez sur un utilisateur pour consulter sa fiche, le modifier ou le supprimer.
            </p>
          </div>
          <span className="rounded-full bg-brand-gray px-2.5 py-1 text-[11px] font-semibold text-slate-600">
            {filtered.length} / {users.length} affiché{filtered.length > 1 ? "s" : ""}
          </span>
        </div>

        <div className="flex flex-col gap-2 border-b border-slate-100 bg-slate-50/60 px-4 py-3 md:flex-row md:items-center">
          <div className="relative flex-1">
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="round"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher un nom, un e-mail ou un téléphone"
              className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-brand-deep outline-none transition focus:border-brand-turquoise focus:ring-2 focus:ring-brand-turquoise/20"
            />
          </div>
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-brand-deep"
            aria-label="Filtrer par rôle"
          >
            <option value="all">Tous les rôles</option>
            {ROLE_OPTIONS.map((role) => (
              <option key={role} value={role}>
                {roleLabel(role)}
              </option>
            ))}
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-brand-deep"
            aria-label="Filtrer par statut"
          >
            <option value="all">Tous les statuts</option>
            <option value="active">Actifs</option>
            <option value="inactive">Désactivés</option>
          </select>
        </div>

        <div className="divide-y divide-slate-100">
          {filtered.map((user) => (
            <button
              key={user.id}
              type="button"
              onClick={() => openUser(user)}
              className="group flex w-full items-center gap-3 px-4 py-3 text-left transition hover:bg-slate-50"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-deep/5 font-heading text-sm font-bold text-brand-deep">
                {initials(user.fullName)}
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <p className="truncate text-sm font-semibold text-brand-deep">{user.fullName}</p>
                  {user.id === currentUserId && (
                    <span className="rounded-full bg-brand-yellow/20 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-[#8a6400]">
                      Vous
                    </span>
                  )}
                </div>
                <p className="truncate text-xs text-slate-500">
                  {user.email}
                  {user.phone ? ` · ${user.phone}` : ""}
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-1.5 md:hidden">
                  <RoleBadge role={user.role} />
                  <StatusBadge active={user.isActive} />
                </div>
              </div>

              <div className="hidden shrink-0 flex-col items-end gap-1 sm:flex">
                <div className="flex items-center gap-1.5">
                  <RoleBadge role={user.role} />
                  <StatusBadge active={user.isActive} />
                </div>
                <p className="text-[11px] text-slate-400">
                  {user.projectsCount} projet{user.projectsCount > 1 ? "s" : ""} ·{" "}
                  {user.organizationsCount} organisation{user.organizationsCount > 1 ? "s" : ""}
                </p>
              </div>

              <svg
                aria-hidden
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 shrink-0 text-slate-300 transition group-hover:text-brand-turquoise"
              >
                <path d="m9 6 6 6-6 6" />
              </svg>
            </button>
          ))}

          {filtered.length === 0 && (
            <div className="px-4 py-12 text-center">
              <p className="text-sm font-semibold text-brand-deep">Aucun utilisateur trouvé</p>
              <p className="mt-1 text-xs text-slate-500">
                Ajustez la recherche ou les filtres pour élargir les résultats.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* View / edit drawer */}
      {selected && (
        <div className="fixed inset-0 z-50 flex">
          <button
            type="button"
            aria-label="Fermer le panneau"
            onClick={closeDrawer}
            className="absolute inset-0 bg-brand-deep/40 backdrop-blur-[2px]"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="user-drawer-title"
            className="relative ml-auto flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
          >
            <div className="flex items-start gap-3 border-b border-slate-100 px-5 py-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-deep/5 font-heading text-base font-bold text-brand-deep">
                {initials(selected.fullName)}
              </span>
              <div className="min-w-0 flex-1">
                <h2
                  id="user-drawer-title"
                  className="truncate font-heading text-base font-bold text-brand-deep"
                >
                  {selected.fullName}
                </h2>
                <p className="truncate text-xs text-slate-500">{selected.email}</p>
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  <RoleBadge role={selected.role} />
                  <StatusBadge active={selected.isActive} />
                  {isSelf && (
                    <span className="rounded-full bg-brand-yellow/20 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-[#8a6400]">
                      Votre compte
                    </span>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Fermer"
                className="rounded-full p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-brand-deep"
              >
                <svg
                  aria-hidden
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  className="h-5 w-5"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {feedback && (
                <p
                  role="status"
                  className={`mb-4 rounded-lg border px-3 py-2 text-xs font-semibold ${
                    feedback.ok
                      ? "border-brand-turquoise/30 bg-brand-turquoise/10 text-brand-turquoise"
                      : "border-red-200 bg-red-50 text-red-700"
                  }`}
                >
                  {feedback.text}
                </p>
              )}

              {mode === "view" ? (
                <div>
                  <Detail label="Rôle">{roleLabel(selected.role)}</Detail>
                  <Detail label="Statut">{selected.isActive ? "Actif" : "Désactivé"}</Detail>
                  <Detail label="Téléphone">{selected.phone || "—"}</Detail>
                  <Detail label="E-mail">{selected.email}</Detail>
                  <Detail label="Projets">
                    {selected.projectsCount} dossier{selected.projectsCount > 1 ? "s" : ""}
                  </Detail>
                  <Detail label="Organisations">
                    {selected.organizationsCount} fiche{selected.organizationsCount > 1 ? "s" : ""}
                  </Detail>
                  <Detail label="Créé le">{formatDay(selected.createdAt)}</Detail>
                  <Detail label="Modifié le">{formatDay(selected.updatedAt)}</Detail>

                  {isSelf && (
                    <p className="mt-4 rounded-lg border border-brand-yellow/40 bg-brand-yellow/10 px-3 py-2 text-xs text-[#7a5b00]">
                      Il s&apos;agit de votre compte : le rôle et l&apos;activation ne peuvent pas être
                      modifiés depuis cette fiche.
                    </p>
                  )}
                </div>
              ) : (
                <form id="user-edit-form" onSubmit={save} className="space-y-4">
                  <label className="block text-xs font-semibold text-slate-600">
                    Nom complet
                    <input
                      required
                      minLength={2}
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className={FIELD_CLASS}
                    />
                  </label>

                  <label className="block text-xs font-semibold text-slate-600">
                    Adresse e-mail
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className={FIELD_CLASS}
                    />
                  </label>

                  <label className="block text-xs font-semibold text-slate-600">
                    Téléphone <span className="font-normal text-slate-400">(optionnel)</span>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+235 ..."
                      className={FIELD_CLASS}
                    />
                  </label>

                  <label className="block text-xs font-semibold text-slate-600">
                    Rôle
                    <select
                      value={form.role}
                      onChange={(e) => setForm({ ...form, role: e.target.value })}
                      disabled={isSelf}
                      className={`${FIELD_CLASS} disabled:cursor-not-allowed disabled:bg-slate-100`}
                    >
                      {ROLE_OPTIONS.map((role) => (
                        <option key={role} value={role}>
                          {roleLabel(role)}
                        </option>
                      ))}
                    </select>
                    {isSelf && (
                      <span className="mt-1 block text-[11px] font-normal text-slate-400">
                        Vous ne pouvez pas modifier votre propre rôle.
                      </span>
                    )}
                  </label>

                  <label className="flex items-start gap-2 rounded-lg border border-slate-200 px-3 py-2.5">
                    <input
                      type="checkbox"
                      checked={form.isActive}
                      onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                      disabled={isSelf}
                      className="mt-0.5 accent-brand-turquoise"
                    />
                    <span className="text-xs text-slate-600">
                      <span className="block font-semibold text-brand-deep">Compte actif</span>
                      Un compte désactivé ne peut plus se connecter à la plateforme.
                    </span>
                  </label>

                  <label className="block text-xs font-semibold text-slate-600">
                    Nouveau mot de passe <span className="font-normal text-slate-400">(optionnel)</span>
                    <input
                      type="password"
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                      minLength={8}
                      autoComplete="new-password"
                      placeholder="Laisser vide pour conserver l'actuel"
                      className={FIELD_CLASS}
                    />
                  </label>
                </form>
              )}
            </div>

            <div className="flex items-center gap-2 border-t border-slate-100 px-5 py-4">
              {mode === "view" ? (
                <>
                  <button
                    type="button"
                    onClick={closeDrawer}
                    className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
                  >
                    Fermer
                  </button>
                  <div className="ml-auto flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setDeleteTarget(selected);
                        setDeleteError("");
                      }}
                      disabled={isSelf}
                      title={isSelf ? "Vous ne pouvez pas supprimer votre propre compte." : undefined}
                      className="rounded-full border border-red-200 px-4 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Supprimer
                    </button>
                    <button
                      type="button"
                      onClick={() => openUser(selected, "edit")}
                      className="rounded-full bg-brand-deep px-4 py-2 text-xs font-bold text-white transition hover:bg-brand-turquoise"
                    >
                      Modifier
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => setMode("view")}
                    disabled={saving}
                    className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    form="user-edit-form"
                    disabled={saving}
                    className="ml-auto inline-flex items-center gap-2 rounded-full bg-brand-yellow px-4 py-2 text-xs font-bold text-brand-deep transition hover:brightness-95 disabled:opacity-60"
                  >
                    {saving && (
                      <span
                        aria-hidden
                        className="h-3 w-3 animate-spin rounded-full border-2 border-brand-deep/30 border-t-brand-deep"
                      />
                    )}
                    {saving ? "Enregistrement…" : "Enregistrer"}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Delete confirmation */}
      {deleteTarget && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
          <button
            type="button"
            aria-label="Annuler la suppression"
            onClick={() => !deleting && setDeleteTarget(null)}
            className="absolute inset-0 bg-brand-deep/50 backdrop-blur-[2px]"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="user-delete-title"
            className="relative w-full max-w-sm rounded-2xl bg-white p-5 shadow-2xl"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-red-600">
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <path d="M3 6h18" />
                <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                <path d="M10 11v6M14 11v6" />
              </svg>
            </span>
            <h2 id="user-delete-title" className="mt-3 font-heading text-base font-bold text-brand-deep">
              Supprimer définitivement ce compte ?
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              <span className="font-semibold text-brand-deep">{deleteTarget.fullName}</span> (
              {deleteTarget.email}) sera supprimé. Cette action est irréversible.
            </p>

            {(deleteTarget.projectsCount > 0 || deleteTarget.organizationsCount > 0) && (
              <p className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                Seront également supprimés :{" "}
                {deleteTarget.projectsCount > 0 && (
                  <>
                    <strong>
                      {deleteTarget.projectsCount} projet{deleteTarget.projectsCount > 1 ? "s" : ""}
                    </strong>
                    {deleteTarget.organizationsCount > 0 ? " et " : ""}
                  </>
                )}
                {deleteTarget.organizationsCount > 0 && (
                  <strong>
                    {deleteTarget.organizationsCount} organisation
                    {deleteTarget.organizationsCount > 1 ? "s" : ""}
                  </strong>
                )}
                .
              </p>
            )}

            {deleteIsSelf && (
              <p className="mt-3 rounded-lg border border-brand-yellow/40 bg-brand-yellow/10 px-3 py-2 text-xs text-[#7a5b00]">
                Vous ne pouvez pas supprimer votre propre compte.
              </p>
            )}

            {deleteError && (
              <p role="alert" className="mt-3 text-xs font-semibold text-red-600">
                {deleteError}
              </p>
            )}

            <div className="mt-5 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                disabled={deleting}
                className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={() => void confirmDelete()}
                disabled={deleting || deleteIsSelf}
                className="inline-flex items-center gap-2 rounded-full bg-red-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {deleting && (
                  <span
                    aria-hidden
                    className="h-3 w-3 animate-spin rounded-full border-2 border-white/40 border-t-white"
                  />
                )}
                {deleting ? "Suppression…" : "Supprimer définitivement"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
