import type { Metadata } from 'next';
import { ToolLayout } from '@/components/ToolLayout';
import { InvoiceGeneratorTool } from '@/components/tools/InvoiceGeneratorTool';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Darmowy generator faktur online (VAT i bez VAT) – PDF',
  description:
    'Wystaw fakturę VAT lub fakturę bez VAT online za darmo. Automatyczne sumowanie stawek, pełna obsługa polskich znaków i szybkie pobieranie pliku PDF.',
  path: '/generator-faktur',
});

const FAQS = [
  {
    question: 'Czy wygenerowana faktura PDF obsługuje polskie znaki?',
    answer:
      'Tak. W pliku PDF osadzamy pełny zestaw czcionek obsługujących wszystkie polskie znaki diakrytyczne (ą, ć, ę, ł, ń, ó, ś, ź, ż) zarówno w nazwach firm, jak i pozycjach faktury.',
  },
  {
    question: 'Czy mogę wystawić fakturę jako firma zwolniona z VAT?',
    answer:
      'Tak. Zaznacz opcję „Faktura bez VAT (zwolniony z VAT)”, a generator ukryje naliczanie podatku i umożliwi wpisanie podstawy prawnej zwolnienia (np. art. 113 ust. 1 ustawy o VAT).',
  },
  {
    question: 'Czy moje dane kontrahentów są przechowywane na serwerze?',
    answer:
      'Nie. Generator działa całkowicie lokalnie w Twojej przeglądarce — nie zapisujemy żadnych NIP-ów, nazw firm ani kwot w żadnej bazie danych.',
  },
  {
    question: 'Jakie elementy powinna zawierać prawidłowa faktura w Polsce?',
    answer:
      'Zgodnie z ustawą o VAT faktura powinna zawierać m.in. datę wystawienia, kolejny numer, dane i NIP sprzedawcy oraz nabywcy, nazwę towaru lub usługi, ilość, cenę jednostkową netto, stawkę i kwotę VAT oraz sumę należności ogółem.',
  },
];

export default function InvoiceGeneratorPage() {
  return (
    <ToolLayout
      slug="generator-faktur"
      h1="Generator faktur VAT i bez VAT (PDF)"
      intro="Wypełnij dane sprzedawcy, nabywcy oraz pozycje sprzedaży, a następnie pobierz przejrzystą fakturę w formacie PDF. Bez logowania i bez limitu dokumentów."
      howItWorks={[
        'Uzupełnij numer faktury, daty, dane obu stron oraz listę towarów lub usług. System automatycznie przelicza wartości netto, podatek VAT według stawek 23%, 8%, 5% i 0% oraz kwotę brutto do zapłaty.',
        'Po kliknięciu „Pobierz fakturę PDF” plik tworzony jest bezpośrednio na Twoim urządzeniu z wykorzystaniem osadzonej czcionki Unicode obsługującej polskie znaki.',
      ]}
      faqs={FAQS}
    >
      <InvoiceGeneratorTool />
    </ToolLayout>
  );
}
