import type { Metadata } from 'next';
import { ToolLayout } from '@/components/ToolLayout';
import { VatCalculatorTool } from '@/components/tools/VatCalculatorTool';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Kalkulator VAT netto i brutto (23%, 8%, 5%, 0%)',
  description:
    'Szybki kalkulator podatku VAT w Polsce. Przelicz kwotę netto na brutto lub brutto na netto dla stawek 23%, 8%, 5% oraz 0%.',
  path: '/kalkulator-vat',
});

const FAQS = [
  {
    question: 'Jak przeliczyć kwotę netto na brutto przy stawce 23%?',
    answer:
      'Aby wyliczyć kwotę brutto z netto przy stawce 23%, pomnóż kwotę netto przez 1,23. Sama wartość podatku VAT wynosi 23% z kwoty netto (netto × 0,23).',
  },
  {
    question: 'Jak wyliczyć kwotę netto z ceny brutto (tzw. metodą w stu)?',
    answer:
      'Dzielimy kwotę brutto przez (1 + stawka VAT / 100). Dla stawki 23% dzielimy brutto przez 1,23, dla 8% przez 1,08, a dla 5% przez 1,05. Różnica między kwotą brutto a wyliczoną kwotą netto stanowi podatek VAT.',
  },
  {
    question: 'Kiedy w Polsce stosuje się stawki 23%, 8%, 5% i 0%?',
    answer:
      '23% to stawka podstawowa na większość towarów i usług. 8% dotyczy m.in. budownictwa mieszkaniowego, gastronomii i wybranych usług. 5% obejmuje podstawową żywność, książki oraz czasopisma specjalistyczne. 0% stosuje się m.in. przy eksporcie towarów i WDT.',
  },
  {
    question: 'Czy obliczenia zaokrąglane są do pełnych groszy?',
    answer:
      'Tak. Wszystkie kwoty zaokrąglamy zgodnie z zasadami rachunkowości do dwóch miejsc po przecinku (pełnych groszy), dbając o to, aby suma netto + VAT zgadzała się z kwotą brutto.',
  },
];

export default function VatCalculatorPage() {
  return (
    <ToolLayout
      slug="kalkulator-vat"
      h1="Kalkulator VAT (netto ↔ brutto)"
      intro="Błyskawicznie wylicz kwotę podatku VAT, cenę brutto oraz wartość netto dla najpopularniejszych polskich stawek podatkowych: 23%, 8%, 5% i 0%."
      howItWorks={[
        'Wybierz kierunek przeliczenia: „Netto → Brutto”, gdy znasz cenę bez podatku i chcesz ją powiększyć o VAT, albo „Brutto → Netto”, gdy masz cenę z paragonu lub sklepu i chcesz wyodrębnić podatek.',
        'Wyniki aktualizują się natychmiast po wpisaniu kwoty lub zmianie stawki VAT, a gotowe podsumowanie możesz skopiować jednym kliknięciem.',
      ]}
      faqs={FAQS}
    >
      <VatCalculatorTool />
    </ToolLayout>
  );
}
