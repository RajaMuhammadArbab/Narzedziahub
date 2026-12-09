import type { Metadata } from 'next';
import { ToolLayout } from '@/components/ToolLayout';
import { SalaryCalculatorTool } from '@/components/tools/SalaryCalculatorTool';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Kalkulator wynagrodzeń brutto–netto 2027 (płaca minimalna 4 950 zł)',
  description:
    'Oblicz wynagrodzenie netto (na rękę) w 2027 roku dla umowy o pracę i umowy zlecenia. Uwzględnia płacę minimalną 4 950 zł, stawkę 32,30 zł/h, PIT-2, ZUS i ulgę dla młodych.',
  path: '/kalkulator-wynagrodzen-2027',
});

const FAQS = [
  {
    question: 'Ile wynosi płaca minimalna w 2027 roku brutto i netto?',
    answer:
      'Od 1 stycznia 2027 roku minimalne wynagrodzenie za pracę na pełny etat wynosi 4 950,00 zł brutto (ok. 3 703,93 zł netto przy standardowych kosztach uzyskania przychodu, złożonym PIT-2 i bez PPK). Minimalna stawka godzinowa na umowie zlecenie to 32,30 zł brutto.',
  },
  {
    question: 'Co daje złożenie oświadczenia PIT-2?',
    answer:
      'Złożenie PIT-2 pozwala pracodawcy co miesiąc pomniejszać zaliczkę na podatek dochodowy o 1/12 kwoty zmniejszającej podatek (300 zł miesięcznie). Dzięki temu otrzymujesz wyższą pensję na rękę każdego miesiąca, zamiast czekać na zwrot w rozliczeniu rocznym.',
  },
  {
    question: 'Jak działa ulga dla młodych do 26. roku życia?',
    answer:
      'Osoby do 26. roku życia są zwolnione z podatku dochodowego PIT do limitu przychodu 85 528 zł rocznie na umowie o pracę oraz umowie zlecenie. Studenci i uczniowie do 26 lat na umowie zlecenie dodatkowo nie płacą składek ZUS (kwota brutto = netto).',
  },
  {
    question: 'Ile wynosi całkowity koszt pracodawcy?',
    answer:
      'Oprócz wynagrodzenia brutto pracodawca opłaca własną część składek ZUS (emerytalną, rentową, wypadkową, Fundusz Pracy oraz FGŚP — łącznie ok. 20,48% podstawy, plus ewentualne 1,5% wpłaty na PPK).',
  },
];

export default function SalaryCalculator2027Page() {
  return (
    <ToolLayout
      slug="kalkulator-wynagrodzen-2027"
      h1="Kalkulator wynagrodzeń brutto–netto 2027"
      intro="Przelicz swoją pensję z brutto na netto (na rękę) według polskich zasad podatkowych i ZUS na 2027 rok — z gotowymi progami płacy minimalnej 4 950 zł i stawki 32,30 zł/h."
      howItWorks={[
        'Wybierz rodzaj umowy (umowa o pracę albo umowa zlecenie), wpisz kwotę brutto i zaznacz przysługujące ulgi: PIT-2 (300 zł), ulgę dla młodych poniżej 26 lat, podwyższone KUP lub uczestnictwo w PPK.',
        'Kalkulator wylicza poszczególne składki społeczne ZUS, 9% składkę zdrowotną, zaliczkę na podatek PIT (12% w pierwszym progu podatkowym) oraz szacowany całkowity koszt pracodawcy.',
      ]}
      faqs={FAQS}
    >
      <SalaryCalculatorTool />
    </ToolLayout>
  );
}
