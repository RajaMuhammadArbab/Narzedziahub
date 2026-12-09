'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  CalendarHeart,
  FileSpreadsheet,
  FileText,
  FileUser,
  History,
  Lock,
  Palmtree,
  Search,
  Sparkles,
  TrendingUp,
  UserCheck,
  X,
} from 'lucide-react';
import { BLOG_POSTS } from '@/data/blog';
import { DOCUMENT_TEMPLATES } from '@/data/templates';
import { TOOL_CATEGORIES, TOOLS, getToolBySlug, type ToolCategory, type ToolMeta } from '@/data/tools';
import { ADSENSE_SLOTS, SITE_NAME } from '@/lib/config';
import { getRecentToolSlugs } from '@/lib/recent-tools';
import { AdSlot } from './AdSlot';
import { ToolIcon } from './ToolIcon';

const CATEGORY_ICON_TILE: Record<ToolCategory, string> = {
  Dokumenty:
    'bg-teal-500/10 text-teal-700 ring-1 ring-teal-500/20 dark:bg-teal-400/15 dark:text-teal-300 dark:ring-teal-400/25',
  'Praca i urlop':
    'bg-emerald-500/10 text-emerald-700 ring-1 ring-emerald-500/20 dark:bg-emerald-400/15 dark:text-emerald-300 dark:ring-emerald-400/25',
  'Daty i czas':
    'bg-sky-500/10 text-sky-700 ring-1 ring-sky-500/20 dark:bg-sky-400/15 dark:text-sky-300 dark:ring-sky-400/25',
  Narzędzia:
    'bg-amber-500/12 text-amber-700 ring-1 ring-amber-500/25 dark:bg-amber-400/15 dark:text-amber-300 dark:ring-amber-400/25',
};

export function HomeCatalog() {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'Wszystkie' | ToolCategory>('Wszystkie');
  const [recentTools, setRecentTools] = useState<ToolMeta[]>([]);

  useEffect(() => {
    const resolved = getRecentToolSlugs()
      .map((s) => getToolBySlug(s))
      .filter((t): t is ToolMeta => Boolean(t));
    setRecentTools(resolved);
  }, []);

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOOLS.filter((tool) => {
      const matchesCat =
        selectedCategory === 'Wszystkie' || tool.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        tool.title.toLowerCase().includes(q) ||
        tool.shortTitle.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.category.toLowerCase().includes(q) ||
        tool.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [query, selectedCategory]);

  const popularTools = useMemo(() => TOOLS.filter((t) => t.popular), []);
  const showSpotlight = !query.trim() && selectedCategory === 'Wszystkie';

  const openCommandPalette = () => {
    window.dispatchEvent(new CustomEvent('open-command-palette'));
  };

  return (
    <div>
      {/* Hero z miękkim gradientem siatkowym */}
      <section className="relative overflow-hidden border-b border-line hero-mesh">
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-14 sm:px-6 sm:pb-20 sm:pt-20">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-5xl lg:text-6xl">
              Wszystkie ważne narzędzia w jednym{' '}
              <span className="bg-gradient-to-r from-accent-from to-accent-to bg-clip-text text-transparent">
                miejscu
              </span>
            </h1>

            <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
              Wystawiaj faktury PDF, twórz nowoczesne CV, sprawdzaj urlop, okres wypowiedzenia i
              dni wolne 2027. Błyskawicznie, bez zakładania konta i bez wysyłania danych na serwer.
            </p>

            {/* Duży zaokrąglony pasek wyszukiwania ze skrótem Ctrl+K */}
            <div className="mt-8">
              <label htmlFor="tool-search" className="sr-only">
                Wyszukaj narzędzie
              </label>
              <div className="relative mx-auto max-w-2xl">
                <Search
                  className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-accent-text"
                  aria-hidden="true"
                />
                <input
                  id="tool-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Szukaj narzędzia, np. faktura PDF, urlop, CV, VAT, święta 2027..."
                  className="w-full rounded-full border border-line bg-surface/95 py-4 pl-12 pr-11 text-sm text-ink placeholder:text-muted shadow-lg shadow-slate-900/5 backdrop-blur transition duration-200 focus:border-accent-from focus:outline-none focus:ring-4 focus:ring-accent-from/15 sm:pr-24 sm:text-base dark:shadow-black/30"
                />
                <div className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center gap-1.5">
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      aria-label="Wyczyść wyszukiwanie"
                      className="rounded-full p-1.5 text-muted transition duration-150 hover:bg-surface-muted hover:text-ink"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={openCommandPalette}
                    aria-label="Otwórz paletę poleceń Ctrl+K"
                    className="hidden rounded-full border border-line bg-surface-muted px-2.5 py-1 text-[11px] font-semibold text-muted transition duration-150 hover:border-accent-from/50 hover:text-ink sm:inline-flex"
                  >
                    Ctrl K
                  </button>
                </div>
              </div>
            </div>

            {/* Rząd małych odznak zaufania */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs font-medium text-muted">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/85 px-3.5 py-1.5 backdrop-blur">
                <Lock className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
                100% lokalnie
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/85 px-3.5 py-1.5 backdrop-blur">
                <UserCheck className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
                bez rejestracji
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/85 px-3.5 py-1.5 backdrop-blur">
                <Sparkles className="h-3.5 w-3.5 text-amberbadge" aria-hidden="true" />
                za darmo
              </span>
            </div>

            {/* Ostatnio używane */}
            {recentTools.length > 0 && (
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-muted">
                  <History className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
                  Ostatnio używane:
                </span>
                {recentTools.map((t) => (
                  <Link
                    key={t.slug}
                    href={`/${t.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-xs font-semibold text-accent-text shadow-sm transition duration-150 hover:border-accent-from/50 hover:bg-accent-soft"
                  >
                    <ToolIcon name={t.icon} className="h-3 w-3" />
                    {t.shortTitle}
                  </Link>
                ))}
              </div>
            )}

            {/* Chipy kategorii */}
            <div
              role="group"
              aria-label="Filtruj po kategorii"
              className="mt-8 flex flex-wrap items-center justify-center gap-2"
            >
              {(['Wszystkie', ...TOOL_CATEGORIES] as const).map((cat) => {
                const active = selectedCategory === cat;
                const count =
                  cat === 'Wszystkie'
                    ? TOOLS.length
                    : TOOLS.filter((t) => t.category === cat).length;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition duration-200 ${
                      active
                        ? 'bg-gradient-to-r from-accent-from to-accent-to font-semibold text-accent-ink shadow-sm'
                        : 'border border-line bg-surface/90 text-muted hover:border-accent-from/50 hover:text-ink'
                    }`}
                  >
                    <span>{cat}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[11px] font-semibold ${
                        active ? 'bg-black/15 text-current' : 'bg-surface-muted text-muted'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Szybki start — asymetryczna siatka Bento */}
      {showSpotlight && (
        <section aria-labelledby="bento-spotlight" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
            <h2
              id="bento-spotlight"
              className="font-heading text-2xl font-extrabold tracking-tight text-ink sm:text-3xl"
            >
              Szybki start
            </h2>
            <span className="text-xs font-medium text-muted">
              Najczęściej wybierane narzędzia w jednym kliknięciu
            </span>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Duża karta wyróżniona (2 rzędy wysokości po lewej) */}
            <Link
              href="/generator-faktur"
              className="group relative flex min-w-0 flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-accent-from to-accent-to p-6 text-accent-ink shadow-lg transition duration-200 hover:-translate-y-1 hover:shadow-xl lg:col-span-6 lg:row-span-2 sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
                    <FileSpreadsheet className="h-3.5 w-3.5" aria-hidden="true" />
                    Dokumenty firmowe
                  </span>
                  <span className="rounded-full bg-amber-400 px-2.5 py-0.5 text-[11px] font-bold text-slate-950">
                    Bestseller PDF
                  </span>
                </div>
                <h3 className="mt-8 font-heading text-2xl font-extrabold sm:text-3xl">
                  Generator faktur VAT i bez VAT
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed opacity-90 sm:text-base">
                  Wypełnij pozycje, przelicz stawki 23%, 8%, 5%, 0% i pobierz gotową fakturę PDF z
                  polskimi znakami — bez znaku wodnego i bez logowania.
                </p>
              </div>
              <span className="mt-8 inline-flex items-center gap-1.5 text-sm font-bold">
                Wystaw fakturę teraz
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            </Link>

            {/* Średnia szeroka karta (prawa góra) */}
            <Link
              href="/kreator-cv"
              className="group card-soft-glass flex flex-col justify-between p-6 transition duration-200 hover:-translate-y-1 hover:border-accent-from/50 hover:shadow-md lg:col-span-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold ${CATEGORY_ICON_TILE.Dokumenty}`}>
                    <FileUser className="h-4 w-4" aria-hidden="true" />
                    Dokumenty
                  </span>
                  <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-bold text-amber-700 dark:text-amber-300">
                    Podgląd na żywo
                  </span>
                </div>
                <h3 className="mt-4 font-heading text-xl font-extrabold text-ink transition duration-150 group-hover:text-accent-text">
                  Kreator CV online (PDF + ATS)
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Edytuj doświadczenie, wykształcenie i klauzulę RODO z natychmiastowym podglądem
                  strony A4.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-text">
                Stwórz CV
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            </Link>

            {/* Mniejsza karta 1 (prawy dół) */}
            <Link
              href="/dlugie-weekendy-2027"
              className="group card-soft-glass flex flex-col justify-between p-6 transition duration-200 hover:-translate-y-1 hover:border-accent-from/50 hover:shadow-md lg:col-span-3"
            >
              <div>
                <span className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl ${CATEGORY_ICON_TILE['Daty i czas']}`}>
                  <CalendarHeart className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-heading text-lg font-bold text-ink transition duration-150 group-hover:text-accent-text">
                  Długie weekendy 2027
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  3 dni urlopu w majówkę dają 9 dni wolnego.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-accent-text">
                Zobacz terminy
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            </Link>

            {/* Mniejsza karta 2 (prawy dół) */}
            <Link
              href="/kalkulator-urlopu-wypoczynkowego"
              className="group card-soft-glass flex flex-col justify-between p-6 transition duration-200 hover:-translate-y-1 hover:border-accent-from/50 hover:shadow-md lg:col-span-3"
            >
              <div>
                <span className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl ${CATEGORY_ICON_TILE['Praca i urlop']}`}>
                  <Palmtree className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-heading text-lg font-bold text-ink transition duration-150 group-hover:text-accent-text">
                  Kalkulator urlopu
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  20 czy 26 dni? Wlicz studia, staż i część etatu.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-accent-text">
                Oblicz dni
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        </section>
      )}

      {/* Główna siatka narzędzi */}
      <section
        aria-labelledby="katalog-narzedzi"
        className="border-t border-line py-12 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
            <h2
              id="katalog-narzedzi"
              className="font-heading text-2xl font-extrabold tracking-tight text-ink sm:text-3xl"
            >
              {selectedCategory === 'Wszystkie' ? 'Wszystkie narzędzia' : selectedCategory}
              <span className="ml-2 text-base font-medium text-muted">
                ({filteredTools.length})
              </span>
            </h2>
            <Link
              href="/wzory"
              className="inline-flex items-center gap-1 text-sm font-semibold text-accent-text transition duration-150 hover:opacity-80"
            >
              Zobacz wzory pism →
            </Link>
          </div>

          {filteredTools.length === 0 ? (
            <div className="card-surface p-10 text-center">
              <p className="text-base font-semibold text-ink">
                Nie znaleziono narzędzia pasującego do zapytania „{query}”.
              </p>
              <p className="mt-1.5 text-sm text-muted">
                Spróbuj wpisać inne słowo kluczowe lub wyczyść filtr kategorii.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedCategory('Wszystkie');
                }}
                className="btn-primary mt-5"
              >
                Pokaż wszystkie narzędzia
              </button>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredTools.map((tool) => (
                <Link
                  key={tool.slug}
                  href={`/${tool.slug}`}
                  className="group card-surface flex flex-col justify-between p-6 transition duration-200 hover:-translate-y-1 hover:border-accent-from/50 hover:shadow-lg"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-2xl transition duration-200 ${CATEGORY_ICON_TILE[tool.category]}`}
                      >
                        <ToolIcon name={tool.icon} className="h-5 w-5" />
                      </span>
                      <span className="rounded-full bg-surface-muted px-3 py-1 text-xs font-medium text-muted">
                        {tool.category}
                      </span>
                    </div>
                    <h3 className="mt-5 font-heading text-lg font-bold text-ink transition duration-150 group-hover:text-accent-text">
                      {tool.shortTitle}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {tool.description}
                    </p>
                  </div>

                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-text">
                    Uruchom narzędzie
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <AdSlot
        slotId={ADSENSE_SLOTS.homeMiddle}
        className="mx-auto max-w-6xl px-4 sm:px-6"
      />

      {/* Popularne narzędzia */}
      <section
        aria-labelledby="popularne-narzedzia"
        className="border-t border-line py-12 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-8 flex items-center gap-2.5">
            <TrendingUp className="h-5 w-5 text-accent-text" aria-hidden="true" />
            <h2
              id="popularne-narzedzia"
              className="font-heading text-2xl font-extrabold tracking-tight text-ink sm:text-3xl"
            >
              Popularne narzędzia
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {popularTools.map((tool) => (
              <Link
                key={tool.slug}
                href={`/${tool.slug}`}
                className="group card-surface flex items-center gap-3.5 p-4 transition duration-200 hover:-translate-y-1 hover:border-accent-from/50 hover:shadow-md"
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${CATEGORY_ICON_TILE[tool.category]}`}
                >
                  <ToolIcon name={tool.icon} className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="truncate font-heading text-sm font-bold text-ink transition duration-150 group-hover:text-accent-text">
                    {tool.shortTitle}
                  </h3>
                  <p className="mt-0.5 text-xs text-muted">{tool.category}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Wzory pism + Poradnik + SEO */}
      <section className="border-t border-line py-12 sm:py-16">
        <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="card-surface p-6 sm:p-8 lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-700 dark:text-amber-300">
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                10 gotowych wzorów
              </span>
              <h2 className="mt-4 font-heading text-xl font-bold text-ink sm:text-2xl">
                Gotowe wzory pism i dokumentów
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Potrzebujesz podania o urlop, pełnomocnictwa, umowy najmu, reklamacji albo zgody
                rodzica? Wypełnij pola na ekranie, skopiuj tekst lub pobierz plik PDF.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {DOCUMENT_TEMPLATES.map((tpl) => (
                  <Link
                    key={tpl.slug}
                    href={`/wzory/${tpl.slug}`}
                    className="rounded-xl border border-line bg-surface-muted/70 px-3 py-1.5 text-xs font-semibold text-ink transition duration-150 hover:border-accent-from/50 hover:bg-accent-soft hover:text-accent-text"
                  >
                    {tpl.shortTitle}
                  </Link>
                ))}
              </div>
              <Link href="/wzory" className="btn-primary mt-6">
                Przejdź do wzorów pism
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="card-surface p-6 sm:p-8 lg:col-span-7">
              <div className="flex items-center justify-between gap-2">
                <h2 className="flex items-center gap-2 font-heading text-xl font-bold text-ink sm:text-2xl">
                  <BookOpen className="h-5 w-5 text-accent-text" aria-hidden="true" />
                  Poradnik i artykuły
                </h2>
                <Link
                  href="/blog"
                  className="text-xs font-semibold text-accent-text transition duration-150 hover:opacity-80"
                >
                  Wszystkie ({BLOG_POSTS.length}) →
                </Link>
              </div>
              <div className="mt-5 divide-y divide-line">
                {BLOG_POSTS.slice(0, 3).map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="group flex items-start justify-between gap-4 py-4 first:pt-0 last:pb-0"
                  >
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-accent-text">
                        {post.category} • {post.readTimeMinutes} min
                      </span>
                      <h3 className="mt-1 font-heading text-sm font-bold text-ink transition duration-150 group-hover:text-accent-text sm:text-base">
                        {post.title}
                      </h3>
                    </div>
                    <ArrowRight className="mt-2 h-4 w-4 shrink-0 text-muted transition-transform duration-200 group-hover:translate-x-1 group-hover:text-accent-text" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <article className="card-surface p-6 sm:p-8">
            <h2 className="font-heading text-xl font-bold text-ink">
              Dlaczego warto korzystać z {SITE_NAME}?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              {SITE_NAME} to zestaw bezpłatnych narzędzi internetowych przygotowanych specjalnie z
              myślą o użytkownikach w Polsce. Wszystkie kalkulatory uwzględniają aktualne polskie
              przepisy — w tym zasady Kodeksu pracy dotyczące wymiaru urlopu wypoczynkowego i
              okresów wypowiedzenia, stawki podatku VAT (23%, 8%, 5%, 0%) oraz polski kalendarz
              świąt ustawowo wolnych od pracy na 2027 rok (łącznie z Wigilią Bożego Narodzenia).
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Dbamy o Twoją prywatność i szybkość działania: każda aplikacja uruchamia się w całości
              po stronie przeglądarki. Dane wpisane do generatora faktur, kreatora CV czy formularza
              wypowiedzenia umowy nie są nigdzie zapisywane ani wysyłane na zewnętrzne serwery.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
