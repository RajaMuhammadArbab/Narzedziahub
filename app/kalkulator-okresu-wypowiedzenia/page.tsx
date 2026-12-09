import type { Metadata } from 'next';
import { ToolLayout } from '@/components/ToolLayout';
import { NoticePeriodCalculatorTool } from '@/components/tools/NoticePeriodCalculatorTool';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Kalkulator okresu wypowiedzenia umowy o pracę',
  description:
    'Oblicz długość okresu wypowiedzenia (2 tygodnie, 1 miesiąc lub 3 miesiące) oraz dokładną datę zakończenia pracy zgodnie z Kodeksem pracy.',
  path: '/kalkulator-okresu-wypowiedzenia',
});

const FAQS = [
  {
    question: 'Od czego zależy długość okresu wypowiedzenia umowy o pracę?',
    answer:
      'W przypadku umowy na czas określony i nieokreślony decyduje łączny okres zatrudnienia u danego pracodawcy: poniżej 6 miesięcy to 2 tygodnie, od 6 miesięcy do mniej niż 3 lat to 1 miesiąc, a co najmniej 3 lata to 3 miesiące.',
  },
  {
    question: 'Kiedy dokładnie kończy się 2-tygodniowy okres wypowiedzenia?',
    answer:
      'Zgodnie z art. 30 § 2¹ Kodeksu pracy okres wypowiedzenia liczony w tygodniach zawsze kończy się w sobotę — po upływie pełnych 1 lub 2 tygodni liczonych od niedzieli następującej po dniu złożenia wypowiedzenia.',
  },
  {
    question: 'Kiedy kończy się 1-miesięczny lub 3-miesięczny okres wypowiedzenia?',
    answer:
      'Okres wypowiedzenia liczony w miesiącach zaczyna biec pierwszego dnia miesiąca następującego po miesiącu, w którym złożono pismo, i kończy się w ostatni dzień odpowiednio pierwszego albo trzeciego miesiąca.',
  },
  {
    question: 'Czy okres wypowiedzenia umowy na czas określony jest taki sam jak na czas nieokreślony?',
    answer:
      'Tak. Od 2016 roku okresy wypowiedzenia dla umowy na czas określony i nieokreślony są identyczne i zależą wyłącznie od stażu pracy u danego pracodawcy.',
  },
];

export default function NoticePeriodPage() {
  return (
    <ToolLayout
      slug="kalkulator-okresu-wypowiedzenia"
      h1="Kalkulator okresu wypowiedzenia umowy o pracę"
      intro="Sprawdź, jak długi okres wypowiedzenia obowiązuje przy Twoim stażu u obecnego pracodawcy i w którym dokładnie dniu rozwiąże się umowa o pracę."
      howItWorks={[
        'Wpisz staż pracy u obecnego pracodawcy (lub wybierz umowę na okres próbny) oraz planowaną datę doręczenia wypowiedzenia drugiej stronie.',
        'Kalkulator wyznacza ustawowy okres na podstawie art. 34 i art. 36 Kodeksu pracy i wskazuje dokładną datę końcową (sobotę dla okresów tygodniowych lub ostatni dzień miesiąca dla okresów miesięcznych).',
      ]}
      faqs={FAQS}
    >
      <NoticePeriodCalculatorTool />
    </ToolLayout>
  );
}
