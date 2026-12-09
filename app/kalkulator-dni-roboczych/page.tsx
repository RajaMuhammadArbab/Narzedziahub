import type { Metadata } from 'next';
import { ToolLayout } from '@/components/ToolLayout';
import { WorkingDaysCalculatorTool } from '@/components/tools/WorkingDaysCalculatorTool';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Kalkulator dni roboczych między datami (Polska)',
  description:
    'Policz dni robocze oraz godziny pracy między dwiema datami w Polsce. Kalkulator automatycznie pomija soboty, niedziele i polskie święta ustawowe.',
  path: '/kalkulator-dni-roboczych',
});

const FAQS = [
  {
    question: 'Czy kalkulator uwzględnia ruchome polskie święta i wolną Wigilię?',
    answer:
      'Tak. Dla każdego roku w wybranym zakresie algorytm wylicza datę Wielkanocy, Poniedziałku Wielkanocnego i Bożego Ciała oraz uwzględnia wszystkie święta stałe — w tym 24 grudnia (Wigilię Bożego Narodzenia) od 2025 roku.',
  },
  {
    question: 'Czy data początkowa i końcowa są wliczane do obliczeń?',
    answer:
      'Tak, obie wybrane daty (od – do) są traktowane włącznie, zgodnie z najczęstszym sposobem liczenia okresów urlopowych i harmonogramów pracy.',
  },
  {
    question: 'Jak liczone są godziny pracy?',
    answer:
      'Wymiar godzin pracy wyliczamy dla podstawowej normy czasu pracy w Polsce, czyli 8 godzin na jeden dzień roboczy.',
  },
  {
    question: 'Co w sytuacji, gdy święto wypada w sobotę?',
    answer:
      'W zestawieniu świąt wyświetlamy wszystkie święta z wybranego okresu. Ponieważ sobota nie jest standardowym dniem roboczym pn–pt, w statystyce dni roboczych nie jest odejmowana podwójnie; pracownikowi etatowemu przysługuje jednak inny dzień wolny do odbioru u pracodawcy.',
  },
];

export default function WorkingDaysPage() {
  return (
    <ToolLayout
      slug="kalkulator-dni-roboczych"
      h1="Kalkulator dni roboczych między datami"
      intro="Oblicz liczbę dni roboczych (od poniedziałku do piątku) i godzin pracy w dowolnym przedziale dat, z automatycznym odliczeniem polskich świąt ustawowych."
      howItWorks={[
        'Wskaż datę początkową i końcową. Algorytm przechodzi dzień po dniu przez cały wybrany zakres, rozdzielając dni na robocze, weekendy (soboty i niedziele) oraz święta ustawowo wolne od pracy.',
        'Dodatkowo poniżej wyników wyświetlamy listę konkretnych świąt przypadających w badanym okresie, dzięki czemu od razu widzisz powód ewentualnego obniżenia wymiaru czasu pracy.',
      ]}
      faqs={FAQS}
    >
      <WorkingDaysCalculatorTool />
    </ToolLayout>
  );
}
