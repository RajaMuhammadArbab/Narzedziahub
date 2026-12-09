import type { Metadata } from 'next';
import { ToolLayout } from '@/components/ToolLayout';
import { FuelCalculatorTool } from '@/components/tools/FuelCalculatorTool';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Kalkulator spalania paliwa i kosztu podróży',
  description:
    'Oblicz średnie spalanie samochodu na 100 km, ilość potrzebnego paliwa, koszt całej trasy oraz koszt przejazdu w przeliczeniu na jedną osobę.',
  path: '/kalkulator-spalania',
});

const FAQS = [
  {
    question: 'Jak dokładnie obliczyć średnie spalanie samochodu?',
    answer:
      'Najdokładniejszy pomiar uzyskasz metodą „pod korek”: zatankuj do pełna i wyzeruj licznik przebiegu. Po przejechaniu trasy (np. 300–500 km) ponownie zatankuj do pełna, wpisz liczbę wlanych litrów oraz przejechane kilometry w trybie „Policz średnie spalanie”.',
  },
  {
    question: 'Jak działa podział kosztu na pasażerów?',
    answer:
      'Wpisz łączną liczbę osób podróżujących autem (łącznie z kierowcą), a kalkulator automatycznie podzieli całkowity koszt paliwa na każdego uczestnika przejazdu.',
  },
  {
    question: 'Czy kalkulator uwzględnia opłaty za autostrady lub amortyzację?',
    answer:
      'Narzędzie wylicza czysty koszt paliwa na podstawie dystansu, spalania oraz ceny za litr. Przy dłuższych wyjazdach warto doliczyć ewentualne opłaty drogowe oddzielnie.',
  },
  {
    question: 'Jaki jest wzór na spalanie na 100 km?',
    answer:
      'Średnie spalanie = (ilość zatankowanego paliwa w litrach ÷ przejechany dystans w kilometrach) × 100.',
  },
];

export default function FuelCalculatorPage() {
  return (
    <ToolLayout
      slug="kalkulator-spalania"
      h1="Kalkulator spalania paliwa i kosztu trasy"
      intro="Zaplanuj budżet na wyjazd albo sprawdź realne zużycie paliwa swojego auta w litrach na 100 km wraz z podziałem kosztów na pasażerów."
      howItWorks={[
        'W trybie planowania trasy wpisujesz długość podróży, średnie spalanie auta oraz aktualną cenę paliwa na stacji — kalkulator podaje potrzebną liczbę litrów i całkowity wydatek.',
        'W drugim trybie po wpisaniu ilości zatankowanego paliwa oraz przejechanego dystansu obliczysz faktyczne spalanie samochodu na 100 km oraz koszt przejechania każdych 100 km.',
      ]}
      faqs={FAQS}
    >
      <FuelCalculatorTool />
    </ToolLayout>
  );
}
