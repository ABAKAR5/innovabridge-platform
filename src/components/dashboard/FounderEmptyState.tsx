import Link from "next/link";
import { NavIcon } from "@/components/connected/NavIcon";

const STEPS = [
  "Réception du projet",
  "Évaluation de sa maturité et de ses besoins",
  "Orientation vers le bon pôle",
  "Accompagnement adapté",
  "Mise en relation avec partenaires, experts ou financeurs",
  "Présentation lors d'un événement (avec l'accord écrit du porteur)",
  "Suivi et documentation des résultats",
];

export default function FounderEmptyState() {
  return (
    <section className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
      <div className="relative px-6 py-10 sm:px-10 sm:py-12">
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand-turquoise/10 blur-2xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-brand-yellow/10 blur-2xl"
          aria-hidden
        />

        <div className="relative text-center">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-deep text-white shadow-sm">
            <NavIcon name="spark" className="h-7 w-7" />
          </span>
          <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-turquoise">
            Votre parcours commence ici
          </p>
          <h1 className="mx-auto mt-2 max-w-2xl font-heading text-2xl font-bold text-brand-deep sm:text-3xl">
            Démarrez votre parcours avec INNOVA BRIDGE
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600">
            Vous avez une idée, un prototype ou une activité en cours ? Soumettez votre projet :
            notre équipe l&apos;étudie, l&apos;oriente vers le bon pôle et vous accompagne
            étape par étape.
          </p>
        </div>

        <div className="relative mt-8">
          <p className="text-center text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
            Les 7 étapes d&apos;accompagnement
          </p>
          <ol className="mt-4 grid gap-3 sm:grid-cols-2">
            {STEPS.map((step, index) => (
              <li
                key={step}
                className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-deep text-xs font-bold text-white">
                  {index + 1}
                </span>
                <span className="pt-0.5 text-sm leading-snug text-slate-700">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="relative mt-6 flex items-start gap-3 rounded-xl border border-brand-turquoise/20 bg-brand-turquoise/5 p-4">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-brand-turquoise shadow-sm">
            <NavIcon name="lock" className="h-4 w-4" />
          </span>
          <p className="text-sm leading-relaxed text-slate-600">
            <span className="font-semibold text-brand-deep">
              Votre confidentialité est protégée.
            </span>{" "}
            Vous choisissez, champ par champ, ce qui reste privé, ce qui est partagé avec les
            partenaires validés ou rendu public.
          </p>
        </div>

        <div className="relative mt-7 text-center">
          <Link
            href="/dashboard/soumettre-projet"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-yellow px-7 py-3 text-sm font-bold text-brand-deep shadow-sm transition hover:brightness-95"
          >
            <NavIcon name="plus" className="h-4 w-4" />
            Soumettre mon premier projet
          </Link>
          <p className="mt-2 text-[11px] text-slate-400">
            Gratuit · Réponse de l&apos;équipe sous quelques jours
          </p>
        </div>
      </div>
    </section>
  );
}
