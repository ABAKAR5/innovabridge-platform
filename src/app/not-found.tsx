import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 text-center">
      <h1 className="text-3xl font-heading font-bold mb-4">Page introuvable</h1>
      <p className="text-brand-deep/70">La page que vous cherchez n'existe pas.</p>
      <Link href="/" className="mt-4 inline-block text-brand-turquoise font-semibold">Retour à l'accueil</Link>
    </div>
  );
}
