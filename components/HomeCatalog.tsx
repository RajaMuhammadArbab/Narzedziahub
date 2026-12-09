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
  X,
  Zap,
} from 'lucide-react';
import { BLOG_POSTS } from '@/data/blog';
import { DOCUMENT_TEMPLATES } from '@/data/templates';
import { TOOL_CATEGORIES, TOOLS, getToolBySlug, type ToolCategory, type ToolMeta } from '@/data/tools';
import { ADSENSE_SLOTS, SITE_NAME } from '@/lib/config';
import { getRecentToolSlugs } from '@/lib/recent-tools';
import { AdSlot } from './AdSlot';
import { ToolIcon } from './ToolIcon';

const CATEGORY_BADGE_STYLE: Record<ToolCategory, string> = {
  Dokumenty:
    'bg-indigo-50 text-indigo-700 ring-indigo-200/70 dark:bg-indigo-950/70 dark:text-indigo-300 dark:ring-indigo-800/70',
  'Praca i urlop':
    'bg-emerald-50 text-emerald-700 ring-emerald-200/70 dark:bg-emerald-950/70 dark:text-emerald-300 dark:ring-emerald-800/70',
  'Daty i czas':
    'bg-sky-50 text-sky-700 ring-sky-200/70 dark:bg-sky-950/70 dark:text-sky-300 dark:ring-sky-800/70',
  Narzędzia:
    'bg-amber-50 text-amber-700 ring-amber-200/70 dark:bg-amber-950/70 dark:text-amber-300 dark:ring-amber-800/70',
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

  return (
    <div>
      {/* Hero Bento + Ambient Spotlight */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-grid-subtle dark:border-slate-800/80">
        <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-indigo-500/15 via-violet-500/15 to-sky-400/10 blur-3xl dark:from-indigo-600/20 dark:via-violet-600/15 dark:to-purple-500/10" />

        <div className="mx-auto max-w-7xl px-4 pb-12 pt-12 sm:px-6 sm:pb-16 sm:pt-16">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200/80 bg-white/90 px-3.5 py-1 text-xs font-semibold text-indigo-700 shadow-sm backdrop-blur dark:border-indigo-800/70 dark:bg-slate-900/90 dark:text-indigo-300">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Twój polski przybornik online • Zero reklam w PDF • 100% za darmo
            </span>

            <h1 className="mt-5 font-heading text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
              Wszystkie ważne narzędzia{' '}
              <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 bg-clip-text text-transparent dark:from-indigo-400 dark:via-violet-400 dark:to-purple-400">
                w jednym miejscu
              </span>
            </h1>

            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              Wystawiaj faktury PDF, twórz nowoczesne CV, sprawdzaj urlop, okres wypowiedzenia i
              dni wolne 2027. Błyskawicznie, bez zakładania konta i bez wysyłania danych na serwer.
            </p>

            {/* Search bar */}
            <div className="mt-7">
              <label htmlFor="tool-search" className="sr-only">
                Wyszukaj narzędzie
              </label>
              <div className="relative mx-auto max-w-2xl">
                <Search
                  className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-indigo-500"
                  aria-hidden="true"
                />
                <input
                  id="tool-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Czego szukasz? Np. faktura PDF, urlop, CV, VAT, dni robocze, święta 2027..."
                  className="w-full rounded-2xl border border-slate-200/90 bg-white/95 py-4 pl-12 pr-12 text-sm text-slate-900 placeholder-slate-400 shadow-lg shadow-indigo-950/5 backdrop-blur transition focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/15 sm:text-base dark:border-slate-800 dark:bg-slate-900/95 dark:text-white dark:placeholder-slate-500 dark:shadow-black/30"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Wyczyść wyszukiwanie"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Ostatnio używane (jeśli użytkownik wrócił) */}
            {recentTools.length > 0 && (
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  <History className="h-3.5 w-3.5 text-indigo-500" aria-hidden="true" />
                  Ostatnio używane:
                </span>
                {recentTools.map((t) => (
                  <Link
                    key={t.slug}
                    href={`/${t.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200/80 bg-white/90 px-3 py-1 text-xs font-semibold text-indigo-700 shadow-sm transition hover:bg-indigo-50 dark:border-indigo-800/70 dark:bg-slate-900 dark:text-indigo-300 dark:hover:bg-indigo-950/60"
                  >
                    <ToolIcon name={t.icon} className="h-3 w-3" />
                    {t.shortTitle}
                  </Link>
                ))}
              </div>
            )}

            {/* Category chips */}
            <div
              role="group"
              aria-label="Filtruj po kategorii"
              className="mt-6 flex flex-wrap items-center justify-center gap-2"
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
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium transition ${
                      active
                        ? 'bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 text-white shadow-sm shadow-indigo-500/25'
                        : 'border border-slate-200/90 bg-white/90 text-slate-700 hover:border-indigo-300 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300 dark:hover:border-indigo-700 dark:hover:text-indigo-400'
                    }`}
                  >
                    <span>{cat}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[11px] font-semibold ${
                        active
                          ? 'bg-white/20 text-white'
                          : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Trust Bento Strip */}
          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="card-surface flex items-center gap-2.5 px-3.5 py-3">
              <Zap className="h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" />
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                13 szybkich narzędzi
              </span>
            </div>
            <div className="card-surface flex items-center gap-2.5 px-3.5 py-3">
              <FileText className="h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400" />
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                10 wzorów pism PDF
              </span>
            </div>
            <div className="card-surface flex items-center gap-2.5 px-3.5 py-3">
              <Lock className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                100% lokalnie (RODO)
              </span>
            </div>
            <div className="card-surface flex items-center gap-2.5 px-3.5 py-3">
              <Sparkles className="h-4 w-4 shrink-0 text-amber-500" />
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                Skrót Ctrl+K wszędzie
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Spotlight — Najchętniej wybierane */}
      {showSpotlight && (
        <section aria-labelledby="bento-spotlight" className="mx-auto max-w-7xl px-4 pt-12 sm:px-6">
          <div className="mb-5 flex items-center justify-between">
            <h2
              id="bento-spotlight"
              className="font-heading text-xl font-bold text-slate-900 sm:text-2xl dark:text-white"
            >
              Szybki start — najpopularniejsze zadania
            </h2>
            <span className="hidden text-xs font-medium text-slate-500 sm:inline dark:text-slate-400">
              Kliknij kartę, aby od razu rozpocząć
            </span>
          </div>

          <div className="grid gap-4 lg:grid-cols-12">
            {/* Duża karta 1: Generator faktur */}
            <Link
              href="/generator-faktur"
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 p-6 text-white shadow-lg shadow-indigo-500/20 transition duration-200 hover:-translate-y-1 lg:col-span-6"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
                  <FileSpreadsheet className="h-3.5 w-3.5" />
                  Dokumenty firmowe
                </span>
                <span className="rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-100">
                  Polskie znaki PDF
                </span>
              </div>
              <h3 className="mt-5 font-heading text-2xl font-extrabold">
                Generator faktur VAT i bez VAT
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-indigo-100">
                Wypełnij pozycje, przelicz stawki 23%, 8%, 5%, 0% i pobierz gotową fakturę PDF bez
                znaku wodnego i bez logowania.
              </p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-white">
                Wystaw fakturę teraz
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>

            {/* Duża karta 2: Kreator CV */}
            <Link
              href="/kreator-cv"
              className="group card-surface flex flex-col justify-between p-6 transition duration-200 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-md lg:col-span-6 dark:hover:border-indigo-700"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300">
                    <FileUser className="h-3.5 w-3.5" />
                    Praca i kariera
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    Podgląd na żywo
                  </span>
                </div>
                <h3 className="mt-5 font-heading text-2xl font-extrabold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                  Kreator CV online (PDF + ATS)
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Edytuj doświadczenie, wykształcenie i klauzulę RODO z natychmiastowym podglądem
                  strony A4 oraz darmowym eksportem do PDF.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-indigo-600 dark:text-indigo-400">
                Stwórz CV w 3 minuty
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>

            {/* Mniejsza karta Bento 3: Dni wolne & długie weekendy 2027 */}
            <Link
              href="/dlugie-weekendy-2027"
              className="group card-surface flex flex-col justify-between p-5 transition duration-200 hover:-translate-y-0.5 hover:border-sky-300 lg:col-span-4 dark:hover:border-sky-700"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-700 dark:bg-sky-950/70 dark:text-sky-300">
                  <CalendarHeart className="h-3.5 w-3.5" />
                  Kalendarz 2027
                </span>
                <h3 className="mt-3 font-heading text-lg font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                  Długie weekendy 2027
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                  3 dni urlopu w majówkę = 9 dni wolnego! Zobacz gotowy planer urlopów na 2027 rok.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-indigo-600 dark:text-indigo-400">
                Zobacz terminy <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>

            {/* Mniejsza karta Bento 4: Kalkulator urlopu */}
            <Link
              href="/kalkulator-urlopu-wypoczynkowego"
              className="group card-surface flex flex-col justify-between p-5 transition duration-200 hover:-translate-y-0.5 hover:border-emerald-300 lg:col-span-4 dark:hover:border-emerald-700"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300">
                  <Palmtree className="h-3.5 w-3.5" />
                  Kodeks pracy
                </span>
                <h3 className="mt-3 font-heading text-lg font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                  Kalkulator urlopu (20 / 26 dni)
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                  Wlicz lata studiów (8 lat), staż pracy i część etatu zgodnie z Kodeksem pracy.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-indigo-600 dark:text-indigo-400">
                Oblicz dni urlopu <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>

            {/* Mniejsza karta Bento 5: Wzory pism */}
            <Link
              href="/wzory"
              className="group card-surface flex flex-col justify-between p-5 transition duration-200 hover:-translate-y-0.5 hover:border-amber-300 lg:col-span-4 dark:hover:border-amber-700"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-950/70 dark:text-amber-300">
                  <FileText className="h-3.5 w-3.5" />
                  10 gotowych pism
                </span>
                <h3 className="mt-3 font-heading text-lg font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                  Wzory dokumentów i umów
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                  Umowa najmu, zlecenie, pełnomocnictwo, podanie o urlop, reklamacja — uzupełnij i
                  pobierz PDF.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-indigo-600 dark:text-indigo-400">
                Przejdź do wzorów <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>
        </section>
      )}

      {/* Main tools grid */}
      <section aria-labelledby="katalog-narzedzi" className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
          <h2
            id="katalog-narzedzi"
            className="font-heading text-2xl font-bold text-slate-900 dark:text-white"
          >
            {selectedCategory === 'Wszystkie' ? 'Wszystkie narzędzia online' : selectedCategory}
            <span className="ml-2 text-sm font-normal text-slate-500 dark:text-slate-400">
              ({filteredTools.length})
            </span>
          </h2>
          <Link
            href="/wzory"
            className="text-sm font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
          >
            Zobacz wszystkie wzory pism →
          </Link>
        </div>

        {filteredTools.length === 0 ? (
          <div className="card-surface p-10 text-center">
            <p className="text-base font-medium text-slate-800 dark:text-slate-200">
              Nie znaleziono narzędzia pasującego do zapytania „{query}”.
            </p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Spróbuj wpisać inne słowo kluczowe lub wyczyść filtr kategorii.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('Wszystkie');
              }}
              className="btn-primary mt-4"
            >
              Pokaż wszystkie narzędzia
            </button>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredTools.map((tool) => (
              <Link
                key={tool.slug}
                href={`/${tool.slug}`}
                className="group card-surface flex flex-col justify-between p-6 transition duration-200 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-md dark:hover:border-indigo-700"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-50 to-violet-50 text-indigo-600 ring-1 ring-indigo-100 transition group-hover:scale-105 dark:from-indigo-950 dark:to-violet-950 dark:text-indigo-400 dark:ring-indigo-900">
                      <ToolIcon name={tool.icon} className="h-5 w-5" />
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ${CATEGORY_BADGE_STYLE[tool.category]}`}
                    >
                      {tool.category}
                    </span>
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-slate-900 transition group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                    {tool.shortTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {tool.description}
                  </p>
                </div>

                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                  Uruchom narzędzie
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <AdSlot slotId={ADSENSE_SLOTS.homeMiddle} label="Miejsce na reklamę (strona główna)" />
      </div>

      {/* Popularne narzędzia */}
      <section aria-labelledby="popularne-narzedzia" className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="mb-6 flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
          <h2
            id="popularne-narzedzia"
            className="font-heading text-2xl font-bold text-slate-900 dark:text-white"
          >
            Popularne narzędzia
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {popularTools.map((tool) => (
            <Link
              key={tool.slug}
              href={`/${tool.slug}`}
              className="group card-surface flex items-start gap-3.5 p-4 transition hover:border-indigo-300 hover:shadow-sm dark:hover:border-indigo-700"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-400">
                <ToolIcon name={tool.icon} className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-heading text-sm font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                  {tool.shortTitle}
                </h3>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{tool.category}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Wzory pism + Najnowsze artykuły z poradnika */}
      <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="card-surface p-6 sm:p-8 lg:col-span-5">
            <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
              Gotowe wzory pism do uzupełnienia
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Wybierz wzór, wpisz swoje dane na stronie i pobierz gotowy plik PDF lub skopiuj do
              Worda.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {DOCUMENT_TEMPLATES.map((tpl) => (
                <Link
                  key={tpl.slug}
                  href={`/wzory/${tpl.slug}`}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:border-indigo-700 dark:hover:text-indigo-300"
                >
                  {tpl.shortTitle}
                </Link>
              ))}
            </div>
            <Link href="/wzory" className="btn-primary mt-6">
              Wszystkie wzory pism
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="card-surface p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 font-heading text-xl font-bold text-slate-900 dark:text-white">
                <BookOpen className="h-5 w-5 text-indigo-500" aria-hidden="true" />
                Najnowsze z poradnika
              </h2>
              <Link
                href="/blog"
                className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
              >
                Wszystkie artykuły ({BLOG_POSTS.length}) →
              </Link>
            </div>
            <div className="mt-4 divide-y divide-slate-200 dark:divide-slate-800">
              {BLOG_POSTS.slice(0, 3).map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group flex items-start justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
                >
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                      {post.category} • {post.readTimeMinutes} min
                    </span>
                    <h3 className="mt-0.5 font-heading text-sm font-bold text-slate-900 group-hover:text-indigo-600 sm:text-base dark:text-white dark:group-hover:text-indigo-400">
                      {post.title}
                    </h3>
                  </div>
                  <ArrowRight className="mt-2 h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-indigo-600" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        <article className="mt-8 card-surface p-6 sm:p-8">
          <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
            Dlaczego warto korzystać z {SITE_NAME}?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            {SITE_NAME} to nowoczesny polski zestaw bezpłatnych narzędzi internetowych. Wszystkie
            kalkulatory uwzględniają aktualne polskie przepisy — zasady Kodeksu pracy dotyczące
            wymiaru urlopu wypoczynkowego i okresów wypowiedzenia, stawki podatku VAT (23%, 8%, 5%,
            0%) oraz polski kalendarz świąt ustawowo wolnych od pracy na 2027 rok (łącznie z
            Wigilią Bożego Narodzenia).
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            Każda aplikacja uruchamia się w całości po stronie przeglądarki. Dane wpisane do
            generatora faktur, kreatora CV czy formularza wypowiedzenia umowy nie są nigdzie
            zapisywane ani wysyłane na zewnętrzne serwery.
          </p>
        </article>
      </section>
    </div>
  );
}
