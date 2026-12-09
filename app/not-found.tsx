import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-20 text-center">
      <span className="rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300">
        Błąd 404
      </span>
      <h1 className="mt-4 font-heading text-3xl font-extrabold text-slate-900 sm:text-4xl dark:text-white">
        Nie znaleziono strony
      </h1>
      <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
        Wygląda na to, że adres został zmieniony lub wpisana strona nie istnieje. Wróć do katalogu
        narzędzi lub przejrzyj gotowe wzory dokumentów.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">
          Strona główna
        </Link>
        <Link href="/wzory" className="btn-secondary">
          Wzory pism
        </Link>
      </div>
    </div>
  );
}
