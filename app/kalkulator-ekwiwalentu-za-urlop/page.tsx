import type { Metadata } from 'next';
import { ToolLayout } from '@/components/ToolLayout';
import { VacationEquivalentTool } from '@/components/tools/VacationEquivalentTool';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Kalkulator ekwiwalentu za niewykorzystany urlop 2027',
  description:
    'Policz ekwiwalent pieniężny za niewykorzystany urlop wypoczynkowy w 2027 roku. Aktualny współczynnik urlopowy 2027, stawka dzienna i godzinowa.',
  path: '/kalkulator-ekwiwalentu-za-urlop',
});

const FAQS = [
  {
    question: 'Kiedy pracodawca musi wypłacić ekwiwalent za urlop?',
    answer:
      'Ekwiwalent pieniężny przysługuje wyłącznie wtedy, gdy umowa o pracę ulega rozwiązaniu lub wygaśnięciu, a pracownik nie wykorzystał przysługującego mu urlopu wypoczynkowego w naturze. W trakcie trwania zatrudnienia nie można „sprzedać” urlopu za pieniądze.',
  },
  {
    question: 'Jak ustala się współczynnik urlopowy w 2027 roku?',
    answer:
      'Współczynnik urlopowy oblicza się dla każdego roku kalendarzowego, odejmując od liczby dni w roku wszystkie niedziele, święta oraz dni wolne wynikające z pięciodniowego tygodnia pracy, a otrzymany wynik dzieląc przez 12 (proporcjonalnie do wymiaru etatu).',
  },
  {
    question: 'Czy od ekwiwalentu za urlop płaci się podatek i ZUS?',
    answer:
      'Tak. Ekwiwalent za urlop stanowi przychód ze stosunku pracy, więc jest oskładkowany (ZUS) i opodatkowany (PIT) na takich samych zasadach jak standardowe wynagrodzenie za pracę.',
  },
  {
    question: 'Czy współczynnik zmniejsza się na część etatu?',
    answer:
      'Tak. Dla pracownika zatrudnionego na niepełny etat (np. 1/2 lub 3/4 etatu) współczynnik urlopowy obniża się proporcjonalnie do wymiaru jego czasu pracy.',
  },
];

export default function VacationEquivalentPage() {
  return (
    <ToolLayout
      slug="kalkulator-ekwiwalentu-za-urlop"
      h1="Kalkulator ekwiwalentu za urlop 2027"
      intro="Sprawdź, jaką kwotę brutto powinien wypłacić pracodawca za niewykorzystane dni urlopu przy zakończeniu umowy o pracę w 2027 roku."
      howItWorks={[
        'Wpisz swoje miesięczne wynagrodzenie zasadnicze brutto, liczbę niewykorzystanych dni urlopu oraz wymiar etatu. Narzędzie automatycznie wyznacza współczynnik urlopowy na 2027 rok.',
        'Miesięczną podstawę dzielimy przez współczynnik urlopowy (dostając stawkę za 1 dzień urlopu) i mnożymy przez liczbę niewykorzystanych dni.',
      ]}
      faqs={FAQS}
    >
      <VacationEquivalentTool />
    </ToolLayout>
  );
}
