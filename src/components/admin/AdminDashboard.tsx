"use client";

import Link from "next/link";
import { useState } from "react";
import { NavIcon } from "@/components/connected/NavIcon";
import { formatDate, poleLabel, projectStatusLabel } from "@/lib/project-display";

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
    domain: string;
    pole: string | null;
    status: string;
    createdAt: string;
  }[];
  pendingIntroductionsCount: number;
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
  pendingIntroductionsCount,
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
          ? { ok: true, text: "Indicateurs enregistrés et journalisés." }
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
      key: "projects",
      label: "Projets reçus",
      value: kpis.projectsReceived,
      unit: undefined as string | undefined,
      hint: `${kpis.projectsInProgress} en accompagnement`,
      icon: "projects",
      tone: "bg-brand-turquoise/10 text-brand-turquoise",
      href: "/admin/projets",
      action: "Voir",
    },
    {
      key: "weekly",
      label: "Prochain WEEKLY",
      value: nextEvent ? nextEvent.registrations : "—",
      unit: nextEvent ? "inscrits" : undefined,
      hint: nextEvent
        ? `${nextEvent.title} · ${formatDate(nextEvent.eventDate)}`
        : "Aucun événement programmé.",
      icon: "calendar",
      tone: "bg-brand-deep/5 text-brand-deep",
      href: "/admin/evenements",
      action: "Gérer",
    },
    {
      key: "partners",
      label: "Partenaires",
      value: kpis.activePartners,
      unit: "actifs",
      hint:
        kpis.pendingPartners > 0
          ? `${kpis.pendingPartners} en attente de validation`
          : "Tous les partenaires sont validés",
      icon: "handshake",
      tone: "bg-brand-yellow/15 text-[#8a6400]",
      href: "/admin/partenaires?tab=organisations",
      action: "Gérer",
    },
    {
      key: "messages",
      label: "Messages non lus",
      value: kpis.unreadMessages,
      unit: undefined,
      hint:
        kpis.unreadMessages > 0
          ? "À traiter dans la messagerie"
          : "Boîte de réception à jour",
      icon: "mail",
      tone: "bg-brand-turquoise/10 text-brand-turquoise",
      href: "/admin/messages",
      action: "Voir",
    },
  ];

  const queue = [
    {
      key: "partners",
      label: "Partenaires à valider",
      count: kpis.pendingPartners,
      hint: "Organisations en attente de validation",
      icon: "handshake",
      tone: "bg-brand-yellow/15 text-[#8a6400]",
      href: "/admin/partenaires?tab=organisations",
    },
    {
      key: "introductions",
      label: "Mises en relation à approuver",
      count: pendingIntroductionsCount,
      hint: "Demandes à vérifier avant partage",
      icon: "link",
      tone: "bg-brand-turquoise/10 text-brand-turquoise",
      href: "/admin/partenaires?tab=introductions",
    },
    {
      key: "messages",
      label: "Messages non lus",
      count: kpis.unreadMessages,
      hint: "Demandes reçues via le formulaire de contact",
      icon: "mail",
      tone: "bg-brand-deep/5 text-brand-deep",
      href: "/admin/messages",
    },
  ];

  const queueTotal = queue.reduce((total, item) => total + item.count, 0);

  return (
    <div className="space-y-5">
      {/* KPI cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpiCards.map((card) => (
          <div
            key={card.key}
            className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-3">
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${card.tone}`}
              >
                <NavIcon name={card.icon} className="h-5 w-5" />
              </span>
              <Link
                href={card.href}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand-turquoise transition hover:text-brand-deep"
              >
                {card.action}
                <NavIcon name="arrow-right" className="h-3 w-3" />
              </Link>
            </div>
            <p className="mt-3 font-heading text-3xl font-extrabold leading-none text-[#0B1F4B]">
              {card.value}
              {card.unit && (
                <span className="ml-1.5 text-xs font-semibold text-slate-400">{card.unit}</span>
              )}
            </p>
            <p className="mt-1.5 text-xs font-semibold text-slate-500">{card.label}</p>
            <p className="mt-0.5 line-clamp-1 text-[11px] text-slate-400">{card.hint}</p>
          </div>
        ))}
      </div>

      {/* Main columns */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Latest projects */}
        <section className="flex flex-col rounded-2xl border border-slate-200/80 bg-white shadow-sm lg:col-span-7">
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
            <div>
              <h2 className="font-heading text-sm font-bold text-brand-deep">
                Derniers projets reçus
              </h2>
              <p className="text-xs text-slate-500">Les 5 dossiers les plus récents.</p>
            </div>
            <Link
              href="/admin/projets"
              className="inline-flex shrink-0 items-center gap-1 rounded-full border border-slate-200 px-3 py-1.5 text-[11px] font-semibold text-slate-600 transition hover:border-brand-deep/30 hover:text-brand-deep"
            >
              Tout voir
              <NavIcon name="arrow-right" className="h-3 w-3" />
            </Link>
          </div>

          <div className="flex-1 divide-y divide-slate-100">
            {recentApplications.length === 0 && (
              <p className="px-5 py-10 text-center text-sm text-slate-500">
                Aucun projet reçu pour le moment.
              </p>
            )}

            {recentApplications.map((project) => {
              const pole = poleLabel(project.pole);
              return (
                <div
                  key={project.id}
                  className="flex flex-col gap-3 px-5 py-4 transition hover:bg-slate-50 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-brand-deep">
                      {project.title}
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <NavIcon name="catalog" className="h-3 w-3 text-slate-400" />
                        {project.domain}
                      </span>
                      {pole && (
                        <>
                          <span aria-hidden className="text-slate-300">
                            •
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <span
                              aria-hidden
                              className="h-1.5 w-1.5 rounded-full bg-brand-turquoise"
                            />
                            {pole}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ring-1 ${
                        STATUS_TONE[project.status] ?? STATUS_TONE.RECEIVED
                      }`}
                    >
                      {projectStatusLabel(project.status)}
                    </span>
                    <Link
                      href={`/admin/projets/${project.id}`}
                      className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1.5 text-[11px] font-semibold text-slate-600 transition hover:border-brand-turquoise hover:text-brand-turquoise"
                    >
                      Examiner
                      <NavIcon name="arrow-right" className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Queue + impact */}
        <div className="flex flex-col gap-6 lg:col-span-5">
          <section className="rounded-2xl border border-slate-200/80 bg-white shadow-sm">
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
              <div>
                <h2 className="font-heading text-sm font-bold text-brand-deep">
                  À traiter en priorité
                </h2>
                <p className="text-xs text-slate-500">Ce qui bloque l&apos;activité aujourd&apos;hui.</p>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                  queueTotal > 0
                    ? "bg-brand-yellow/15 text-[#8a6400]"
                    : "bg-brand-turquoise/10 text-brand-turquoise"
                }`}
              >
                <NavIcon name={queueTotal > 0 ? "alert" : "check"} className="h-3 w-3" />
                {queueTotal > 0 ? `${queueTotal} en attente` : "À jour"}
              </span>
            </div>

            <div className="divide-y divide-slate-100">
              {queue.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  className="group flex items-center gap-3 px-5 py-3.5 transition hover:bg-slate-50"
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${item.tone}`}
                  >
                    <NavIcon name={item.icon} className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-brand-deep">{item.label}</p>
                    <p className="truncate text-[11px] text-slate-500">{item.hint}</p>
                  </div>
                  <span
                    className={`font-heading text-lg font-extrabold leading-none ${
                      item.count > 0 ? "text-[#0B1F4B]" : "text-slate-300"
                    }`}
                  >
                    {item.count}
                  </span>
                  <NavIcon
                    name="arrow-right"
                    className="h-3.5 w-3.5 shrink-0 text-slate-300 transition group-hover:text-brand-turquoise"
                  />
                </Link>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200/80 bg-white shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 px-5 py-4">
              <div>
                <h2 className="font-heading text-sm font-bold text-brand-deep">
                  Indicateurs d&apos;impact vérifiés
                </h2>
                <p className="text-xs text-slate-500">
                  Chaque chiffre doit être adossé à une preuve interne.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-brand-turquoise/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-brand-turquoise">
                <NavIcon name="lock" className="h-3 w-3" />
                Vérifié
              </span>
            </div>

            <form onSubmit={save} className="p-5">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <label className="block">
                  <span className="text-[11px] font-semibold text-slate-600">Partenariats</span>
                  <input
                    type="number"
                    min={0}
                    value={form.partnerships}
                    onChange={(e) => setForm({ ...form, partnerships: Number(e.target.value) })}
                    className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-brand-deep outline-none transition focus:border-brand-turquoise focus:ring-2 focus:ring-brand-turquoise/20"
                  />
                </label>
                <label className="block">
                  <span className="text-[11px] font-semibold text-slate-600">Projets financés</span>
                  <input
                    type="number"
                    min={0}
                    value={form.fundedProjects}
                    onChange={(e) => setForm({ ...form, fundedProjects: Number(e.target.value) })}
                    className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-brand-deep outline-none transition focus:border-brand-turquoise focus:ring-2 focus:ring-brand-turquoise/20"
                  />
                </label>
                <label className="block">
                  <span className="text-[11px] font-semibold text-slate-600">Emplois générés</span>
                  <input
                    type="number"
                    min={0}
                    value={form.jobsCreated}
                    onChange={(e) => setForm({ ...form, jobsCreated: Number(e.target.value) })}
                    className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-brand-deep outline-none transition focus:border-brand-turquoise focus:ring-2 focus:ring-brand-turquoise/20"
                  />
                </label>
              </div>

              <label className="mt-3 block">
                <span className="text-[11px] font-semibold text-slate-600">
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
                  className="inline-flex items-center gap-2 rounded-full bg-brand-yellow px-4 py-2 text-xs font-bold text-brand-deep shadow-sm transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving && (
                    <span
                      className="h-3 w-3 animate-spin rounded-full border-2 border-brand-deep/30 border-t-brand-deep"
                      aria-hidden
                    />
                  )}
                  Enregistrer
                </button>
                <p aria-live="polite" className="text-[11px] text-slate-400">
                  {msg ? (
                    <span
                      className={`font-semibold ${
                        msg.ok ? "text-brand-turquoise" : "text-red-600"
                      }`}
                    >
                      {msg.text}
                    </span>
                  ) : (
                    <>
                      Journalisé dans{" "}
                      <Link href="/admin/audit" className="font-semibold text-brand-turquoise hover:underline">
                        l&apos;audit
                      </Link>
                      .
                    </>
                  )}
                </p>
              </div>
            </form>
          </section>
        </div>
      </div>
    </div>
  );
}
