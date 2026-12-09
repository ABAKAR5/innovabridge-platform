import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-brand-deep text-white mt-16">
      <div className="max-w-6xl mx-auto px-4 py-10 grid gap-8 md:grid-cols-4">
        <div>
          <Image
            src="/logo/logo-white-lockup.png"
            alt="Logo INNOVA BRIDGE"
            width={538}
            height={382}
            className="mb-3 h-16 w-auto object-contain"
          />
          <p className="text-sm text-white/80 slogan">Connecting Ideas to Opportunities</p>
          <p className="text-xs text-white/60 mt-2">Abéché, Tchad</p>
        </div>
        <div>
          <h4 className="font-heading font-bold mb-3">Navigation</h4>
          <ul className="space-y-1 text-sm text-white/80">
            <li><Link href="/a-propos">À propos</Link></li>
            <li><Link href="/poles">Nos Pôles</Link></li>
            <li><Link href="/parcours">Parcours</Link></li>
            <li><Link href="/projets">Projets</Link></li>
            <li><Link href="/opportunites">Opportunités</Link></li>
            <li><Link href="/weekly">WEEKLY</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-heading font-bold mb-3">Légal</h4>
          <ul className="space-y-1 text-sm text-white/80">
            <li><Link href="/legal/mentions">Mentions légales</Link></li>
            <li><Link href="/legal/confidentialite">Confidentialité</Link></li>
            <li><Link href="/legal/cgu">Conditions d'utilisation</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-heading font-bold mb-3">Contact</h4>
          <ul className="space-y-1 text-sm text-white/80">
            <li>+235 60 44 90 70</li>
            <li>+235 92 46 45 15</li>
            <li>contact@innovabridge.org</li>
            <li>
              <a href="https://wa.me/23560449070" target="_blank" rel="noopener noreferrer" className="text-brand-turquoise">
                Nous écrire sur WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 text-center text-xs text-white/60 py-4">
        © {new Date().getFullYear()} INNOVA BRIDGE. Tous droits réservés.
      </div>
    </footer>
  );
}
