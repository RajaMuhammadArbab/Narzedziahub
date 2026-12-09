import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-20 text-center">
      <span className="rounded-full bg-accent-soft px-3.5 py-1 text-xs font-bold text-accent-text">
        Błąd 404
      </span>
      <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
        Nie znaleziono strony
      </h1>
      <p className="mt-3 text-base text-muted">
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
