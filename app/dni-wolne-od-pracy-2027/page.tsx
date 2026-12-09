import type { Metadata } from 'next';
import Link from 'next/link';
import { CalendarHeart, Info, Sun } from 'lucide-react';
import { ToolLayout } from '@/components/ToolLayout';
import { formatPolishDate } from '@/lib/dates';
import { getPolishHolidays } from '@/lib/holidays';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Dni wolne od pracy 2027 – pełna lista świąt w Polsce',
  description:
    'Sprawdź wszystkie dni ustawowo wolne od pracy w 2027 roku w Polsce. Zobacz daty Wielkanocy 2027, Bożego Ciała, Wigilii oraz święta wypadające w sobotę.',
  path: '/dni-wolne-od-pracy-2027',
});

const FAQS = [
  {
    question: 'Ile dni ustawowo wolnych od pracy jest w Polsce w 2027 roku?',
    answer:
      'W 2027 roku w Polsce jest 14 dni ustawowo wolnych od pracy (w tym wolna Wigilia 24 grudnia wprowadzona od 2025 roku). Z tej puli 10 świąt wypada od poniedziałku do soboty, a 4 przypadają w niedziele.',
  },
  {
    question: 'Które święta w 2027 roku wypadają w sobotę (do odbioru)?',
    answer:
      'W 2027 roku w sobotę przypadają dwa święta: 1 maja (Święto Pracy) oraz 25 grudnia (Pierwszy dzień Bożego Narodzenia). Zgodnie z art. 130 § 2 Kodeksu pracy za każde z nich pracodawca musi udzielić pracownikowi innego dnia wolnego w tym samym okresie rozliczeniowym.',
  },
  {
    question: 'Czy przysługuje dzień wolny za święto w niedzielę w 2027 roku?',
    answer:
      'Nie. Zgodnie z polskim Kodeksem pracy dodatkowy dzień wolny przysługuje wyłącznie za święto przypadające w inny dzień niż niedziela (w praktyce najczęściej w sobotę). Za 15 sierpnia (niedziela) i 26 grudnia (niedziela) dzień wolny nie przysługuje.',
  },
  {
    question: 'Kiedy wypada Wielkanoc i Boże Ciało w 2027 roku?',
    answer:
      'W 2027 roku Wielkanoc przypada bardzo wcześnie — 28 marca (niedziela), Poniedziałek Wielkanocny 29 marca, Zielone Świątki 16 maja, a Boże Ciało 27 maja.',
  },
  {
    question: 'Czy 24 grudnia 2027 (Wigilia) jest dniem wolnym od pracy?',
    answer:
      'Tak. Od 2025 roku Wigilia Bożego Narodzenia (24 grudnia) jest w Polsce dniem ustawowo wolnym od pracy. W 2027 roku przypada w piątek.',
  },
];

export default function Holidays2027Page() {
  const holidays = getPolishHolidays(2027);
  const saturdayHolidays = holidays.filter((h) => h.isSaturday);

  return (
    <ToolLayout
      slug="dni-wolne-od-pracy-2027"
      h1="Dni wolne od pracy 2027 w Polsce"
      intro="Kompletny wykaz 14 świąt ustawowo wolnych od pracy w 2027 roku. Daty świąt ruchomych zostały wyliczone algorytmicznie na podstawie kalendarza gregoriańskiego."
      howItWorks={[
        'Wykaz obejmuje wszystkie święta zapisane w ustawie o dniach wolnych od pracy, w tym Wigilię Bożego Narodzenia (24 grudnia), która jest dniem wolnym od 2025 roku.',
        'Święta ruchome (Wielkanoc, Poniedziałek Wielkanocny, Zielone Świątki i Boże Ciało) wyliczane są za pomocą algorytmu Meeusa-Jonesa-Butchera. Dodatkowo oznaczamy święta przypadające w sobotę, za które pracownikom etatowym przysługuje odbiór dnia wolnego.',
      ]}
      faqs={FAQS}
    >
      <div className="space-y-6">
        {/* Wyróżnienie świąt w sobotę */}
        <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-4 text-sm text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200">
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
            <div>
              <p className="font-semibold">
                Dodatkowe dni wolne do odbioru w 2027 roku ({saturdayHolidays.length} święta w
                sobotę):
              </p>
              <ul className="mt-1 list-disc pl-5">
                {saturdayHolidays.map((h) => (
                  <li key={h.date}>
                    <strong>{formatPolishDate(h.date)}</strong> – {h.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Tabela świąt */}
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:bg-slate-950 dark:text-slate-400">
              <tr>
                <th className="px-4 py-3">Data</th>
                <th className="px-4 py-3">Dzień tygodnia</th>
                <th className="px-4 py-3">Nazwa święta</th>
                <th className="px-4 py-3">Uwagi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {holidays.map((holiday) => (
                <tr
                  key={holiday.date}
                  className={
                    holiday.isSaturday
                      ? 'bg-amber-50/40 dark:bg-amber-950/15'
                      : 'hover:bg-slate-50/80 dark:hover:bg-slate-800/40'
                  }
                >
                  <td className="whitespace-nowrap px-4 py-3 font-semibold text-slate-900 dark:text-white">
                    {formatPolishDate(holiday.date)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 capitalize text-slate-700 dark:text-slate-300">
                    {holiday.dayOfWeekName}
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarHeart
                        className="h-4 w-4 shrink-0 text-indigo-500"
                        aria-hidden="true"
                      />
                      {holiday.name}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600 dark:text-slate-400">
                    {holiday.isSaturday ? (
                      <span className="inline-block rounded-full bg-amber-100 px-2.5 py-0.5 font-semibold text-amber-800 dark:bg-amber-900/50 dark:text-amber-300">
                        Sobota – dzień wolny do odbioru
                      </span>
                    ) : holiday.isMoveable ? (
                      <span className="inline-block rounded-full bg-indigo-50 px-2.5 py-0.5 font-medium text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                        Święto ruchome
                      </span>
                    ) : (
                      holiday.note || 'Święto stałe'
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-indigo-200 bg-indigo-50/70 p-4 dark:border-indigo-900/60 dark:bg-indigo-950/30">
          <div className="flex items-center gap-3">
            <Sun className="h-5 w-5 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
              Chcesz zaplanować urlop na 2027 rok, żeby zyskać jak najwięcej wolnego?
            </p>
          </div>
          <Link href="/dlugie-weekendy-2027" className="btn-primary">
            Zobacz długie weekendy 2027 →
          </Link>
        </div>
      </div>
    </ToolLayout>
  );
}
