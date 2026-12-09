import Link from "next/link";
import ContactForm from "@/components/forms/ContactForm";
import PublicIcon from "@/components/public/PublicIcon";

export const metadata = {
  title: "Contact — INNOVA BRIDGE",
  description:
    "Écrivez à INNOVA BRIDGE à Abéché : projet, partenariat, presse ou question pratique. Réponse par e-mail, téléphone ou WhatsApp.",
};

const quickLinks = [
  { label: "J'ai un projet", text: "Le formulaire de soumission est le plus direct.", href: "/soumettre-projet", cta: "Soumettre" },
  { label: "Je veux devenir partenaire", text: "Créez un compte partenaire ou écrivez-nous.", href: "/inscription", cta: "Créer un compte" },
  { label: "Je cherche à comprendre", text: "Le parcours et les pôles répondent aux questions courantes.", href: "/parcours", cta: "Voir le parcours" },
];

export default function ContactPage() {
  return (
    <div className="bg-white">
      <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
        {/* Contact panel */}
        <aside className="relative overflow-hidden bg-brand-deep px-4 py-12 text-white sm:px-8 lg:px-12 lg:py-16">
          <div
            aria-hidden
            className="absolute inset-0 opacity-70"
            style={{
              backgroundImage:
                "radial-gradient(circle at 10% 12%, rgba(14,159,142,0.4) 0, transparent 40%), radial-gradient(circle at 90% 88%, rgba(245,183,0,0.22) 0, transparent 38%)",
            }}
          />
          <div aria-hidden className="absolute -right-24 top-24 h-72 w-72 rounded-full border border-white/10" />

          <div className="relative max-w-md">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-brand-yellow">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-yellow" />
              Contact
            </p>
            <h1 className="mt-5 font-heading text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl" style={{ color: "white" }}>
              Parlons de ce que vous construisez.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-white/65 sm:text-base">
              Une question sur un projet, un partenariat à proposer ou une opportunité à partager ?
              Écrivez-nous : nous lisons chaque message.
            </p>

            <ul className="mt-8 space-y-3">
              <li>
                <a href="tel:+23560449070" className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3 transition hover:border-white/25">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-turquoise/15 text-brand-turquoise">
                    <PublicIcon name="phone" className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wide text-white/40">Téléphone / WhatsApp</p>
                    <p className="text-sm font-semibold text-white">+235 60 44 90 70</p>
                  </div>
                </a>
              </li>
              <li>
                <a href="tel:+23592464515" className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3 transition hover:border-white/25">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-turquoise/15 text-brand-turquoise">
                    <PublicIcon name="phone" className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wide text-white/40">Second numéro</p>
                    <p className="text-sm font-semibold text-white">+235 92 46 45 15</p>
                  </div>
                </a>
              </li>
              <li>
                <a href="mailto:contact@innovabridge.org" className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3 transition hover:border-white/25">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-turquoise/15 text-brand-turquoise">
                    <PublicIcon name="mail" className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wide text-white/40">E-mail</p>
                    <p className="text-sm font-semibold text-white">contact@innovabridge.org</p>
                  </div>
                </a>
              </li>
            </ul>

            <a
              href="https://wa.me/23560449070"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-yellow px-5 py-2.5 text-sm font-bold text-brand-deep transition hover:-translate-y-0.5"
            >
              <PublicIcon name="chat" className="h-4 w-4" />
              Ouvrir WhatsApp
            </a>

            <p className="mt-8 flex items-start gap-2 text-xs leading-relaxed text-white/45">
              <PublicIcon name="pin" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-turquoise" />
              Abéché, Tchad. Le lieu précis d'un rendez-vous ou d'un WEEKLY est confirmé par téléphone ou WhatsApp.
            </p>
          </div>
        </aside>

        {/* Form panel */}
        <section className="px-4 py-10 sm:px-8 lg:px-12 lg:py-16">
          <div className="mx-auto max-w-xl">
            <span className="inline-block rounded-full bg-brand-gray px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-brand-deep/55">
              Formulaire
            </span>
            <h2 className="mt-4 font-heading text-2xl font-extrabold tracking-tight text-brand-deep sm:text-3xl">
              Écrivez-nous directement.
            </h2>
            <p className="mt-2 text-sm text-brand-deep/55">
              Décrivez votre demande en quelques lignes. Nous revenons vers vous avec la personne ou
              l'information adaptée.
            </p>
            <div className="mt-7">
              <ContactForm />
            </div>
          </div>
        </section>
      </div>

      {/* Quick routes */}
      <section className="border-t border-brand-deep/5 bg-brand-gray">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 py-10 md:grid-cols-3">
          {quickLinks.map((item) => (
            <div key={item.label} className="rounded-xl bg-white p-5 shadow-sm">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand-turquoise">{item.label}</p>
              <p className="mt-2 text-sm text-brand-deep/60">{item.text}</p>
              <Link href={item.href} className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-brand-deep hover:text-brand-turquoise">
                {item.cta}
                <PublicIcon name="arrowUpRight" className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
