"use client";

import Link from "next/link";
import { useState } from "react";
import { NavIcon } from "@/components/connected/NavIcon";
import { formatDate, formatLongDate, projectStatusLabel } from "@/lib/project-display";

type Props = {
  kpis: {
    projectsReceived: number;
    projectsInProgress: number;
    pendingPartners: number;
    activePartners: number;
    unreadMessages: number;
  };
  nextEvent: { title: string; eventDate: string; registrations: number } | null;
  recentApplications: {
    id: string;
    title: string;
    owner: string;
    domain: string;
    status: string;
    createdAt: string;
  }[];
  pendingIntroductions: {
    id: string;
    projectTitle: string;
    orgName: string;
    reason: string | null;
    createdAt: string;
  }[];
  kpi: {
    id: string;
    partnerships: number;
    fundedProjects: number;
    jobsCreated: number;
    proofNote: string | null;
  } | null;
};

const STATUS_TONE: Record<string, string> = {
  RECEIVED: "bg-slate-100 text-slate-600 ring-slate-200",
  EVALUATION: "bg-brand-yellow/15 text-[#8a6400] ring-brand-yellow/30",
  ORIENTED: "bg-brand-turquoise/10 text-brand-turquoise ring-brand-turquoise/20",
  ACCOMPANIED: "bg-brand-turquoise/10 text-brand-turquoise ring-brand-turquoise/20",
  INTRODUCED: "bg-brand-deep/5 text-brand-deep ring-brand-deep/10",
  PRESENTED: "bg-brand-deep/5 text-brand-deep ring-brand-deep/10",
  FOLLOWUP: "bg-brand-deep/5 text-brand-deep ring-brand-deep/10",
  CLOSED: "bg-slate-100 text-slate-500 ring-slate-200",
};

export default function AdminDashboard({
  kpis,
  nextEvent,
  recentApplications,
  pendingIntroductions,
  kpi,
}: Props) {
  const [form, setForm] = useState({
    partnerships: kpi?.partnerships || 0,
    fundedProjects: kpi?.fundedProjects || 0,
    jobsCreated: kpi?.jobsCreated || 0,
    proofNote: kpi?.proofNote || "",
  });
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMsg(null);

    try {
      const res = await fetch("/api/admin/kpi", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      setMsg(
        res.ok
          ? { ok: true, text: "Indicateurs enregistrés avec leur note de vérification." }
          : { ok: false, text: "Erreur lors de l'enregistrement." }
      );
    } catch {
      setMsg({ ok: false, text: "Erreur réseau. Réessayez." });
    } finally {
      setSaving(false);
    }
  }

  const kpiCards = [
    {
      id: "projects",
      label: "Projets reçus",
      value: kpis.projectsReceived,
      hint: `${kpis.projectsInProgress} en accompagnement`,
      icon: "projects",
      tone: "bg-brand-turquoise/10 text-brand-turquoise",
      href: "/admin/projets",
    },
    {
      id: "messages",
      label: "Messages non lus",
      value: kpis.unreadMessages,
      hint: kpis.unreadMessages > 0 ? "À traiter dans la messagerie" : "Boîte de réception à jour",
      icon: "mail",
      tone: "bg-brand-yellow/15 text-[#8a6400]",
      href: "/admin/messages",
    },
  ];

  function renderKpi(card: (typeof kpiCards)[number]) {
    return (
      <KpiCard
        key={card.id}
        label={card.label}
        value={card.value}
        hint={card.hint}
        icon={card.icon}
        tone={card.tone}
        href={card.href}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {renderKpi(kpiCards[0])}

        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">
          <div className="flex items-start justify-between gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-deep/5 text-brand-deep">
              <NavIcon name="calendar" className="h-5 w-5" />
            </span>
            <Link
              href="/admin/evenements"
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand-turquoise transition hover:text-brand-deep"
            >
              Gérer
              <NavIcon name="arrow-right" className="h-3 w-3" />
            </Link>
          </div>
          <p className="mt-3 text-xs font-semibold text-slate-500">Prochain WEEKLY</p>
          {nextEvent ? (
            <>
              <p className="mt-1 truncate font-heading text-lg font-bold text-brand-deep">
                {nextEvent.title}
              </p>
              <p className="mt-0.5 text-xs capitalize text-slate-500">
                {formatLongDate(nextEvent.eventDate)}
              </p>
              <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-brand-turquoise/10 px-2.5 py-0.5 text-[11px] font-semibold text-brand-turquoise">
                <NavIcon name="users" className="h-3 w-3" />
                {nextEvent.registrations} inscrit{nextEvent.registrations > 1 ? "s" : ""}
              </p>
            </>
          ) : (
            <p className="mt-1 text-sm text-slate-500">Aucun événement programmé.</p>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">
          <div className="flex items-start justify-between gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-turquoise/10 text-brand-turquoise">
              <NavIcon name="handshake" className="h-5 w-5" />
            </span>
            <Link
              href="/admin/partenaires?tab=organisations"
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand-turquoise transition hover:text-brand-deep"
            >
              Gérer
              <NavIcon name="arrow-right" className="h-3 w-3" />
            </Link>
          </div>
          <p className="mt-3 text-xs font-semibold text-slate-500">Partenaires</p>
          <p className="mt-1 font-heading text-2xl font-bold text-brand-deep">
            {kpis.activePartners}
            <span className="ml-1 text-sm font-semibold text-slate-400">actifs</span>
          </p>
          <p
            className={`mt-1 inline-flex items-center gap-1.5 text-xs font-semibold ${
              kpis.pendingPartners > 0 ? "text-[#8a6400]" : "text-slate-400"
            }`}
          >
            <NavIcon name="clock" className="h-3.5 w-3.5" />
            {kpis.pendingPartners} en attente de validation
          </p>
        </div>

        {renderKpi(kpiCards[1])}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="flex flex-col rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
            <div>
              <h2 className="font-heading text-sm font-bold text-brand-deep">
                Dernières candidatures reçues
              </h2>
              <p className="text-xs text-slate-500">Les 5 projets les plus récents.</p>
            </div>
            <Link
              href="/admin/projets"
              className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1.5 text-[11px] font-semibold text-slate-600 transition hover:border-brand-deep/30 hover:text-brand-deep"
            >
              Tout voir
              <NavIcon name="arrow-right" className="h-3 w-3" />
            </Link>
          </div>

          <div className="flex-1 divide-y divide-slate-100">
            {recentApplications.length === 0 && (
              <p className="px-5 py-8 text-center text-sm text-slate-500">
                Aucune candidature pour le moment.
              </p>
            )}
            {recentApplications.map((project) => (
              <Link
                key={project.id}
                href={`/admin/projets/${project.id}`}
                className="flex items-start justify-between gap-3 px-5 py-3.5 transition hover:bg-slate-50"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-brand-deep">
                    {project.title}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-slate-500">
                    {project.owner} · {project.domain}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-400">
                    Reçu le {formatDate(project.createdAt)}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ring-1 ${
                    STATUS_TONE[project.status] ?? STATUS_TONE.RECEIVED
                  }`}
                >
                  {projectStatusLabel(project.status)}
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="flex flex-col rounded-2xl border border-brand-yellow/40 bg-brand-yellow/5 shadow-sm">
          <div className="flex items-center justify-between gap-3 border-b border-brand-yellow/30 px-5 py-4">
            <div>
              <h2 className="font-heading text-sm font-bold text-brand-deep">
                Demandes de mise en relation à valider
              </h2>
              <p className="text-xs text-brand-deep/60">
                Vérifiez le motif avant d&apos;autoriser le partage.
              </p>
            </div>
            <Link
              href="/admin/partenaires?tab=introductions"
              className="inline-flex items-center gap-1 rounded-full border border-brand-yellow/50 bg-white px-3 py-1.5 text-[11px] font-semibold text-brand-deep transition hover:border-brand-yellow hover:bg-brand-yellow/10"
            >
              Tout voir
              <NavIcon name="arrow-right" className="h-3 w-3" />
            </Link>
          </div>

          <div className="flex-1 divide-y divide-brand-yellow/20">
            {pendingIntroductions.length === 0 && (
              <div className="px-5 py-8 text-center">
                <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand-turquoise shadow-sm">
                  <NavIcon name="check" className="h-5 w-5" />
                </span>
                <p className="mt-2 text-sm text-slate-500">
                  Aucune demande en attente de validation.
                </p>
              </div>
            )}
            {pendingIntroductions.map((intro) => (
              <div key={intro.id} className="px-5 py-3.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-brand-deep">
                      {intro.projectTitle}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-slate-500">
                      Demandé par {intro.orgName}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#8a6400] ring-1 ring-brand-yellow/50">
                    En attente
                  </span>
                </div>
                {intro.reason && (
                  <p className="mt-2 line-clamp-2 rounded-lg bg-white/70 px-3 py-2 text-xs text-slate-600">
                    « {intro.reason} »
                  </p>
                )}
                <p className="mt-1 text-[11px] text-slate-400">
                  Reçue le {formatDate(intro.createdAt)}
                </p>
              </div>
            ))}
          </div>

          {pendingIntroductions.length > 0 && (
            <div className="border-t border-brand-yellow/30 px-5 py-3">
              <Link
                href="/admin/partenaires?tab=introductions"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-deep transition hover:text-brand-turquoise"
              >
                <NavIcon name="handshake" className="h-3.5 w-3.5" />
                Traiter les demandes
              </Link>
            </div>
          )}
        </section>
      </div>

      <section className="rounded-2xl border border-slate-200/80 bg-white shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 px-5 py-4">
          <div>
            <h2 className="font-heading text-sm font-bold text-brand-deep">
              Indicateurs d&apos;impact vérifiés
            </h2>
            <p className="text-xs text-slate-500">
              Saisie manuelle, chaque chiffre doit être adossé à une preuve interne.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-turquoise/10 px-3 py-1 text-[11px] font-semibold text-brand-turquoise">
            <NavIcon name="lock" className="h-3 w-3" />
            Vérifié par l&apos;équipe
          </span>
        </div>

        <form onSubmit={save} className="p-5">
          <div className="grid gap-4 sm:grid-cols-3">
            <label className="block">
              <span className="text-xs font-semibold text-slate-600">Partenariats conclus</span>
              <input
                type="number"
                min={0}
                value={form.partnerships}
                onChange={(e) => setForm({ ...form, partnerships: Number(e.target.value) })}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-brand-deep outline-none transition focus:border-brand-turquoise focus:ring-2 focus:ring-brand-turquoise/20"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-600">Projets financés</span>
              <input
                type="number"
                min={0}
                value={form.fundedProjects}
                onChange={(e) => setForm({ ...form, fundedProjects: Number(e.target.value) })}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-brand-deep outline-none transition focus:border-brand-turquoise focus:ring-2 focus:ring-brand-turquoise/20"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-600">Emplois générés</span>
              <input
                type="number"
                min={0}
                value={form.jobsCreated}
                onChange={(e) => setForm({ ...form, jobsCreated: Number(e.target.value) })}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-brand-deep outline-none transition focus:border-brand-turquoise focus:ring-2 focus:ring-brand-turquoise/20"
              />
            </label>
          </div>

          <label className="mt-4 block">
            <span className="text-xs font-semibold text-slate-600">
              Note de vérification / preuve interne
            </span>
            <textarea
              rows={2}
              value={form.proofNote}
              onChange={(e) => setForm({ ...form, proofNote: e.target.value })}
              placeholder="Ex. conventions signées, rapports de suivi, source des chiffres…"
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-brand-deep outline-none transition placeholder:text-slate-400 focus:border-brand-turquoise focus:ring-2 focus:ring-brand-turquoise/20"
            />
          </label>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-full bg-brand-yellow px-5 py-2.5 text-sm font-bold text-brand-deep shadow-sm transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving && (
                <span
                  className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-brand-deep/30 border-t-brand-deep"
                  aria-hidden
                />
              )}
              Enregistrer les indicateurs
            </button>
            {msg && (
              <p
                className={`text-xs font-semibold ${
                  msg.ok ? "text-brand-turquoise" : "text-red-600"
                }`}
              >
                {msg.text}
              </p>
            )}
          </div>
        </form>
      </section>
    </div>
  );
}

function KpiCard({
  label,
  value,
  hint,
  icon,
  tone,
  href,
}: {
  label: string;
  value: number;
  hint: string;
  icon: string;
  tone: string;
  href: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${tone}`}>
          <NavIcon name={icon} className="h-5 w-5" />
        </span>
        <Link
          href={href}
          className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand-turquoise transition hover:text-brand-deep"
        >
          Voir
          <NavIcon name="arrow-right" className="h-3 w-3" />
        </Link>
      </div>
      <p className="mt-3 text-xs font-semibold text-slate-500">{label}</p>
      <p className="mt-1 font-heading text-2xl font-bold text-brand-deep">{value}</p>
      <p className="mt-0.5 text-[11px] text-slate-400">{hint}</p>
    </div>
  );
}
