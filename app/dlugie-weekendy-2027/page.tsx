import type { Metadata } from 'next';
import Link from 'next/link';
import { CalendarCheck2, Palmtree } from 'lucide-react';
import { ToolLayout } from '@/components/ToolLayout';
import { getLongWeekends2027 } from '@/lib/holidays';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Długie weekendy 2027 – jak najlepiej wziąć urlop?',
  description:
    'Planer długich weekendów na 2027 rok w Polsce. Zobacz, kiedy wziąć 1, 3 lub 4 dni urlopu w 2027 roku, aby zyskać nawet 10 dni odpoczynku z rzędu.',
  path: '/dlugie-weekendy-2027',
});

const FAQS = [
  {
    question: 'Kiedy najlepiej wziąć urlop w majówkę 2027?',
    answer:
      'W 2027 roku 1 maja wypada w sobotę, a 3 maja w poniedziałek. Jeśli za święto 1 maja odbierzesz wolny piątek 7 maja i weźmiesz 3 dni urlopu (4–6 maja), zyskasz aż 9 dni wolnego od 1 do 9 maja.',
  },
  {
    question: 'Jak ułożyć urlop na początku stycznia 2027?',
    answer:
      'Nowy Rok (1 stycznia) wypada w piątek, a Trzech Króli (6 stycznia) w środę. Biorąc 4 dni urlopu (4, 5, 7 i 8 stycznia), możesz odpoczywać przez 10 dni (1–10 stycznia).',
  },
  {
    question: 'Ile dni urlopu trzeba na długi weekend w Boże Ciało 2027?',
    answer:
      'Boże Ciało przypada w czwartek 27 maja 2027 r. Wystarczy 1 dzień urlopu w piątek 28 maja, aby mieć 4-dniowy weekend.',
  },
  {
    question: 'Co z listopadem i grudniem 2027?',
    answer:
      '1 listopada wypada w poniedziałek (3 dni wolnego bez brania urlopu), a 11 listopada w czwartek (1 dzień urlopu daje 4 dni wolnego). W grudniu Wigilia wypada w piątek, a 25 grudnia w sobotę — dzięki dodatkowemu dniu wolnemu za sobotę wystarczy 4 dni urlopu między świętami a Nowym Rokiem, by uzyskać 10 dni przerwy.',
  },
];

export default function LongWeekends2027Page() {
  const suggestions = getLongWeekends2027();

  return (
    <ToolLayout
      slug="dlugie-weekendy-2027"
      h1="Długie weekendy 2027 – jak zmaksymalizować urlop?"
      intro="Sprawdź sprawdzone kombinacje dni urlopowych na 2027 rok. Dzięki dwóm świętom w sobotę (1 maja i 25 grudnia) oraz wolnej Wigilii w piątek możesz zaplanować wyjątkowo długie wyjazdy przy niewielkim zużyciu urlopu."
      howItWorks={[
        'Analizujemy układ świąt ustawowych i weekendów w kalendarzu na 2027 rok oraz uwzględniamy dwa dodatkowe dni wolne przysługujące za święta w sobotę (1 maja oraz 25 grudnia).',
        'Każda propozycja pokazuje dokładnie, ile dni urlopu wypoczynkowego musisz wypisać we wniosku i ile dni nieprzerwanego odpoczynku otrzymujesz w zamian.',
      ]}
      faqs={FAQS}
    >
      <div className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          {suggestions.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-line bg-surface-muted/60 p-5"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-bold text-accent-text">
                    {item.periodLabel}
                  </span>
                  <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-xs font-bold text-amber-700 dark:text-amber-300">
                    {item.leaveDaysRequired} dni urlopu → {item.totalDaysOff} wolnego
                  </span>
                </div>

                <h2 className="mt-3 font-heading text-lg font-bold text-ink">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>

              <div className="mt-4 border-t border-line pt-3">
                <p className="flex items-center gap-1.5 text-xs font-semibold text-ink">
                  <CalendarCheck2 className="h-4 w-4 text-accent-text" aria-hidden="true" />
                  Kiedy wziąć urlop:
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {item.recommendedLeaveDates.map((d) => (
                    <span
                      key={d}
                      className="rounded-lg border border-line bg-surface px-2.5 py-1 text-xs font-medium text-ink"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-surface-muted/60 p-4">
          <div className="flex items-center gap-3">
            <Palmtree className="h-5 w-5 text-accent-text" aria-hidden="true" />
            <p className="text-sm font-medium text-ink">
              Nie wiesz, czy masz w tym roku 20 czy 26 dni urlopu wypoczynkowego?
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/kalkulator-urlopu-wypoczynkowego" className="btn-primary">
              Oblicz wymiar urlopu
            </Link>
            <Link href="/wzory/podanie-o-urlop" className="btn-secondary">
              Wzór podania o urlop
            </Link>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
}
