"use client";

import Link from "next/link";
import { useState } from "react";

type Event = {
  id: string; title: string; eventDate: string; endDate: string | null; location: string; capacity: number;
  description: string; invitedProject: string; experts: string; coverImage: string; isPublished: boolean; registrationsCount: number;
};

const empty = { title: "", eventDate: "", endDate: "", location: "Salle de la Mairie d'Abéché", capacity: 40, description: "", invitedProject: "", experts: "", coverImage: "", isPublished: false };
type EventForm = typeof empty;

const IMAGE_ACCEPT = "image/jpeg,image/png,image/webp,image/gif";
const FIELD_CLASS = "mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-brand-deep";

function toLocalInput(iso: string | null): string {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function CoverField({
  value,
  onChange,
  onFile,
  uploading,
  message,
  messageError,
}: {
  value: string;
  onChange: (value: string) => void;
  onFile: (file: File) => void;
  uploading: boolean;
  message?: string;
  messageError?: boolean;
}) {
  return (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/60 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-sm font-semibold text-brand-deep">Image de couverture</p>
          <p className="text-xs text-slate-500">Importez une image depuis votre appareil ou collez un chemin / une URL.</p>
        </div>
        {value && (
          <button type="button" onClick={() => onChange("")} className="text-xs font-semibold text-slate-500 hover:text-red-600">
            Supprimer l&apos;image
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <label className={`inline-flex cursor-pointer items-center gap-2 rounded-full bg-brand-deep px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-brand-turquoise ${uploading ? "pointer-events-none opacity-60" : ""}`}>
          <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />
          </svg>
          {uploading ? "Import en cours…" : "Importer depuis mon appareil"}
          <input
            type="file"
            accept={IMAGE_ACCEPT}
            disabled={uploading}
            onChange={(e) => {
              const file = e.currentTarget.files?.[0];
              e.currentTarget.value = "";
              if (file) onFile(file);
            }}
            className="sr-only"
          />
        </label>
        <span className="text-[11px] text-slate-500">JPG, PNG, WebP ou GIF · 5 Mo max.</span>
      </div>
      {message && <p className={`text-xs font-medium ${messageError ? "text-red-600" : "text-brand-turquoise"}`}>{message}</p>}

      <label className="block">
        <span className="mb-1 block text-[11px] font-semibold text-slate-500">Ou utiliser un chemin / une URL</span>
        <input
          placeholder="/images/mon-weekly.jpg"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-brand-deep"
        />
      </label>

      {value ? (
        <div className="overflow-hidden rounded-lg border border-slate-200">
          <div className="bg-brand-deep px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white/80">Aperçu</div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={value} alt="Aperçu de la couverture" className="h-32 w-full object-cover" />
        </div>
      ) : (
        <div className="flex h-24 items-center justify-center rounded-lg border border-dashed border-slate-300 bg-white text-xs text-slate-400">
          Sans image, la page affichera une couverture de marque INNOVA BRIDGE.
        </div>
      )}
    </div>
  );
}

export default function EventAdmin({ events }: { events: Event[] }) {
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState<EventForm>(empty);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState(false);
  const [createCoverMsg, setCreateCoverMsg] = useState("");
  const [createCoverError, setCreateCoverError] = useState(false);
  const [uploadingCreate, setUploadingCreate] = useState(false);

  const [editId, setEditId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<EventForm>(empty);
  const [editMsg, setEditMsg] = useState("");
  const [editError, setEditError] = useState(false);
  const [editCoverMsg, setEditCoverMsg] = useState("");
  const [editCoverError, setEditCoverError] = useState(false);
  const [uploadingEdit, setUploadingEdit] = useState(false);
  const [savingEdit, setSavingEdit] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function uploadCover(file: File): Promise<string> {
    const body = new FormData();
    body.append("file", file);
    const res = await fetch("/api/admin/evenements/upload", { method: "POST", body });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(json.error || "Import de l'image impossible.");
    return json.url as string;
  }

  async function handleCreateUpload(file: File) {
    setUploadingCreate(true);
    setCreateCoverMsg("");
    setCreateCoverError(false);
    try {
      const url = await uploadCover(file);
      setForm((current) => ({ ...current, coverImage: url }));
      setCreateCoverMsg("Image importée. Elle sera utilisée à la création.");
    } catch (err) {
      setCreateCoverError(true);
      setCreateCoverMsg(err instanceof Error ? err.message : "Import de l'image impossible.");
    } finally {
      setUploadingCreate(false);
    }
  }

  async function create(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/evenements", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    const json = await res.json();
    setError(!res.ok);
    setMsg(res.ok ? "Événement créé." : json.error || "Erreur");
    if (res.ok) window.location.reload();
  }

  function openEdit(ev: Event) {
    if (editId === ev.id) {
      setEditId(null);
      return;
    }
    setEditId(ev.id);
    setEditForm({
      title: ev.title,
      eventDate: toLocalInput(ev.eventDate),
      endDate: toLocalInput(ev.endDate),
      location: ev.location,
      capacity: ev.capacity,
      description: ev.description,
      invitedProject: ev.invitedProject,
      experts: ev.experts,
      coverImage: ev.coverImage,
      isPublished: ev.isPublished,
    });
    setEditMsg("");
    setEditError(false);
    setEditCoverMsg("");
    setEditCoverError(false);
  }

  async function handleEditUpload(file: File) {
    setUploadingEdit(true);
    setEditCoverMsg("");
    setEditCoverError(false);
    try {
      const url = await uploadCover(file);
      setEditForm((current) => ({ ...current, coverImage: url }));
      setEditCoverMsg("Image importée. Enregistrez pour appliquer les modifications.");
    } catch (err) {
      setEditCoverError(true);
      setEditCoverMsg(err instanceof Error ? err.message : "Import de l'image impossible.");
    } finally {
      setUploadingEdit(false);
    }
  }

  async function saveEdit(id: string) {
    setSavingEdit(true);
    setEditMsg("Enregistrement…");
    setEditError(false);
    try {
      const res = await fetch(`/api/admin/evenements/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...editForm, coverImage: editForm.coverImage || null }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Enregistrement impossible.");
      window.location.reload();
    } catch (err) {
      setEditError(true);
      setEditMsg(err instanceof Error ? err.message : "Enregistrement impossible.");
    } finally {
      setSavingEdit(false);
    }
  }

  async function deleteEvent(ev: Event) {
    if (!window.confirm(`Supprimer définitivement « ${ev.title} » ? Les inscriptions associées seront aussi supprimées.`)) return;
    setDeletingId(ev.id);
    try {
      const res = await fetch(`/api/admin/evenements/${ev.id}`, { method: "DELETE" });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Suppression impossible.");
      window.location.reload();
    } catch (err) {
      setDeletingId(null);
      window.alert(err instanceof Error ? err.message : "Suppression impossible.");
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white px-4 py-3.5 shadow-sm">
        <div>
          <p className="text-sm font-semibold text-brand-deep">Programmation des WEEKLY</p>
          <p className="text-xs text-slate-500">
            {events.length} événement{events.length > 1 ? "s" : ""} au total. Créez une nouvelle
            édition quand vous êtes prêt.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowCreate((value) => !value)}
          aria-expanded={showCreate}
          className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition ${
            showCreate
              ? "border border-slate-200 text-slate-600 hover:bg-slate-50"
              : "bg-brand-yellow text-brand-deep shadow-sm hover:brightness-95"
          }`}
        >
          {showCreate ? (
            <>
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                strokeLinecap="round"
                className="h-3.5 w-3.5"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
              Fermer le formulaire
            </>
          ) : (
            <>
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                className="h-3.5 w-3.5"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
              Nouvel événement
            </>
          )}
        </button>
      </div>

      {showCreate && (
      <form onSubmit={create} className="space-y-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h2 className="font-heading font-bold text-brand-deep">Créer un événement</h2>
            <p className="mt-0.5 text-xs text-slate-500">Chaque WEEKLY peut avoir sa propre image de couverture, affichée sur la page publique.</p>
          </div>
          <button
            type="button"
            onClick={() => setShowCreate(false)}
            className="rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
          >
            Annuler
          </button>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          <input required placeholder="Titre" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-brand-deep" />
          <input required placeholder="Lieu" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-brand-deep" />
          <label className="text-sm text-brand-deep">Début<input required type="datetime-local" value={form.eventDate} onChange={(e) => setForm({ ...form, eventDate: e.target.value })} className={FIELD_CLASS} /></label>
          <label className="text-sm text-brand-deep">Fin<input type="datetime-local" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} className={FIELD_CLASS} /></label>
          <label className="text-sm text-brand-deep">Capacité<input type="number" min={1} value={form.capacity} onChange={(e) => setForm({ ...form, capacity: Number(e.target.value) })} className={FIELD_CLASS} /></label>
          <input placeholder="Projet invité" value={form.invitedProject} onChange={(e) => setForm({ ...form, invitedProject: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-brand-deep" />
        </div>

        <input placeholder="Experts confirmés" value={form.experts} onChange={(e) => setForm({ ...form, experts: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-brand-deep" />
        <textarea placeholder="Description" rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-brand-deep" />

        <CoverField
          value={form.coverImage}
          onChange={(coverImage) => setForm({ ...form, coverImage })}
          onFile={handleCreateUpload}
          uploading={uploadingCreate}
          message={createCoverMsg}
          messageError={createCoverError}
        />

        <label className="flex items-center gap-2 text-sm text-brand-deep"><input type="checkbox" checked={form.isPublished} onChange={(e) => setForm({ ...form, isPublished: e.target.checked })} className="accent-brand-turquoise" />Publier l&apos;événement</label>
        <button className="rounded-lg bg-brand-yellow px-4 py-2 text-sm font-bold text-brand-deep">Créer l&apos;événement</button>
        {msg && <p className={`text-sm ${error ? "text-red-700" : "text-green-700"}`}>{msg}</p>}
      </form>
      )}

      <div className="space-y-3">
        {events.length === 0 && (
          <p className="rounded-xl border border-dashed border-slate-300 bg-white px-4 py-10 text-center text-sm text-slate-500">
            Aucun événement pour le moment. Utilisez « Nouvel événement » pour créer le premier WEEKLY.
          </p>
        )}
        {events.map((ev) => (
          <div key={ev.id} className="rounded-xl border border-brand-gray bg-white p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-lg bg-brand-deep">
                  {ev.coverImage ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={ev.coverImage} alt="" className="h-full w-full object-cover" />
                  ) : (
                    <span className="flex h-full items-center justify-center text-[10px] font-bold uppercase tracking-wider text-white/70">WEEKLY</span>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="font-heading font-bold text-brand-deep">{ev.title}</p>
                  <p className="text-xs text-slate-500">{new Date(ev.eventDate).toLocaleString("fr-FR")} — {ev.location} — {ev.registrationsCount}/{ev.capacity} inscrits</p>
                  <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold ${ev.isPublished ? "bg-brand-turquoise/10 text-brand-turquoise" : "bg-slate-100 text-slate-600"}`}>{ev.isPublished ? "Publié" : "Brouillon"}</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {ev.isPublished && (
                  <a href={`/weekly#edition-${ev.id}`} target="_blank" rel="noreferrer" className="rounded-full border border-brand-turquoise/30 px-3 py-1.5 text-xs font-semibold text-brand-turquoise hover:bg-brand-turquoise/10">
                    Voir
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => openEdit(ev)}
                  className="rounded-full border border-brand-deep/15 px-3 py-1.5 text-xs font-semibold text-brand-deep hover:bg-brand-gray"
                >
                  {editId === ev.id ? "Fermer" : "Modifier"}
                </button>
                <button
                  type="button"
                  onClick={() => void deleteEvent(ev)}
                  disabled={deletingId === ev.id}
                  className="rounded-full border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                >
                  {deletingId === ev.id ? "Suppression…" : "Supprimer"}
                </button>
                <Link href={`/admin/evenements/${ev.id}`} className="rounded-full bg-brand-deep px-3 py-1.5 text-xs font-semibold text-white">Gérer / Émargement</Link>
              </div>
            </div>

            {editId === ev.id && (
              <div className="mt-4 space-y-4 border-t border-slate-100 pt-4">
                <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">Modifier l&apos;événement</p>

                <div className="grid gap-3 md:grid-cols-2">
                  <label className="text-sm text-brand-deep">Titre<input required value={editForm.title} onChange={(e) => setEditForm({ ...editForm, title: e.target.value })} className={FIELD_CLASS} /></label>
                  <label className="text-sm text-brand-deep">Lieu<input required value={editForm.location} onChange={(e) => setEditForm({ ...editForm, location: e.target.value })} className={FIELD_CLASS} /></label>
                  <label className="text-sm text-brand-deep">Début<input required type="datetime-local" value={editForm.eventDate} onChange={(e) => setEditForm({ ...editForm, eventDate: e.target.value })} className={FIELD_CLASS} /></label>
                  <label className="text-sm text-brand-deep">Fin<input type="datetime-local" value={editForm.endDate} onChange={(e) => setEditForm({ ...editForm, endDate: e.target.value })} className={FIELD_CLASS} /></label>
                  <label className="text-sm text-brand-deep">Capacité<input type="number" min={1} value={editForm.capacity} onChange={(e) => setEditForm({ ...editForm, capacity: Number(e.target.value) })} className={FIELD_CLASS} /></label>
                  <label className="text-sm text-brand-deep">Projet invité<input value={editForm.invitedProject} onChange={(e) => setEditForm({ ...editForm, invitedProject: e.target.value })} className={FIELD_CLASS} /></label>
                </div>

                <label className="block text-sm text-brand-deep">Experts confirmés<input value={editForm.experts} onChange={(e) => setEditForm({ ...editForm, experts: e.target.value })} className={FIELD_CLASS} /></label>
                <label className="block text-sm text-brand-deep">Description<textarea rows={3} value={editForm.description} onChange={(e) => setEditForm({ ...editForm, description: e.target.value })} className={FIELD_CLASS} /></label>

                <CoverField
                  value={editForm.coverImage}
                  onChange={(coverImage) => setEditForm({ ...editForm, coverImage })}
                  onFile={handleEditUpload}
                  uploading={uploadingEdit}
                  message={editCoverMsg}
                  messageError={editCoverError}
                />

                <label className="flex items-center gap-2 text-sm text-brand-deep"><input type="checkbox" checked={editForm.isPublished} onChange={(e) => setEditForm({ ...editForm, isPublished: e.target.checked })} className="accent-brand-turquoise" />Événement publié</label>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void saveEdit(ev.id)}
                    disabled={savingEdit || uploadingEdit}
                    className="rounded-lg bg-brand-turquoise px-4 py-2 text-sm font-bold text-white disabled:opacity-60"
                  >
                    {savingEdit ? "Enregistrement…" : "Enregistrer les modifications"}
                  </button>
                  <button type="button" onClick={() => setEditId(null)} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50">
                    Annuler
                  </button>
                  {editMsg && <span className={`text-xs font-semibold ${editError ? "text-red-600" : "text-slate-500"}`}>{editMsg}</span>}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
