import type { Metadata } from 'next';
import { ToolLayout } from '@/components/ToolLayout';
import { VacationCalculatorTool } from '@/components/tools/VacationCalculatorTool';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Kalkulator urlopu wypoczynkowego 2027 (20 lub 26 dni)',
  description:
    'Oblicz wymiar urlopu wypoczynkowego zgodnie z Kodeksem pracy. Uwzględnia lata nauki (studia = 8 lat), staż pracy, część etatu i urlop proporcjonalny.',
  path: '/kalkulator-urlopu-wypoczynkowego',
});

const FAQS = [
  {
    question: 'Ile lat nauki wlicza się do stażu urlopowego?',
    answer:
      'Zgodnie z art. 155 Kodeksu pracy ukończenie szkoły wyższej (licencjat, inżynier lub magister) dolicza 8 lat do stażu urlopowego. Szkoła policealna to 6 lat, średnia szkoła zawodowa 5 lat, liceum ogólnokształcące 4 lata, a zasadnicza szkoła zawodowa 3 lata. Okresy nauki nie sumują się — liczy się tylko najwyższy ukończony poziom.',
  },
  {
    question: 'Kiedy przysługuje 26 dni urlopu zamiast 20?',
    answer:
      'Wyższy wymiar 26 dni urlopu wypoczynkowego przysługuje od momentu osiągnięcia co najmniej 10 lat łącznego stażu pracy (wliczając w to okres nauki). W roku kalendarzowym, w którym przekraczasz 10 lat stażu, otrzymujesz uzupełnienie do 26 dni.',
  },
  {
    question: 'Co jeśli pracowałem i studiowałem w tym samym czasie?',
    answer:
      'Okresy pracy i nauki przypadające równocześnie nie sumują się podwójnie. Wybiera się wariant korzystniejszy dla pracownika (np. po studiach korzystniejsze jest zwykle zaliczenie 8 lat za dyplom niż np. 3 lat pracy w trakcie studiów).',
  },
  {
    question: 'Jak liczy się urlop na część etatu (np. 1/2 etatu)?',
    answer:
      'Wymiar urlopu ustala się proporcjonalnie do wymiaru czasu pracy (np. przy 1/2 etatu i bazie 26 dni jest to 13 dni), a ewentualny niepełny dzień urlopu zaokrągla się w górę do pełnego dnia.',
  },
];

export default function VacationCalculatorPage() {
  return (
    <ToolLayout
      slug="kalkulator-urlopu-wypoczynkowego"
      h1="Kalkulator urlopu wypoczynkowego"
      intro="Sprawdź, ile dni urlopu wypoczynkowego przysługuje Ci na umowie o pracę na podstawie wykształcenia, stażu pracy, wymiaru etatu oraz liczby przepracowanych miesięcy w roku."
      howItWorks={[
        'Zgodnie z art. 154 Kodeksu pracy pełnoetatowy wymiar urlopu wynosi 20 dni przy stażu krótszym niż 10 lat oraz 26 dni przy stażu wynoszącym co najmniej 10 lat.',
        'Kalkulator dodaje do stażu pracy lata wynikające z najwyższego ukończonego poziomu edukacji (zakładając, że nie pokrywały się z podanym stażem pracy), a następnie przelicza wynik proporcjonalnie do wymiaru etatu i liczby miesięcy zatrudnienia w danym roku z zaokrągleniem w górę.',
      ]}
      faqs={FAQS}
    >
      <VacationCalculatorTool />
    </ToolLayout>
  );
}
