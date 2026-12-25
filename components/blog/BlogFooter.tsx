import Link from 'next/link';

export default function BlogFooter() {
  return (
    <footer className="mt-20 border-t border-slate-100 bg-slate-50 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-slate-400 sm:flex-row">
        <nav aria-label="Liens de pied de page" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          <Link href="/" className="transition-colors hover:text-slate-600">Accueil</Link>
          <Link href="/blog" className="transition-colors hover:text-slate-600">Blog</Link>
          <Link href="/mentions-legales" className="transition-colors hover:text-slate-600">Mentions légales</Link>
          <Link href="/rgpd" className="transition-colors hover:text-slate-600">RGPD</Link>
        </nav>
        <p className="text-center sm:text-right">
          &copy; {new Date().getFullYear()} FacturXPro. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
