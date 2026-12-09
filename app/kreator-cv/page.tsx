import type { Metadata } from 'next';
import { ToolLayout } from '@/components/ToolLayout';
import { CvMakerTool } from '@/components/tools/CvMakerTool';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Darmowy kreator CV online z podglądem na żywo (PDF)',
  description:
    'Stwórz profesjonalne CV po polsku za darmo. Edytuj sekcje doświadczenia, wykształcenia i umiejętności z podglądem na żywo i pobierz gotowy PDF.',
  path: '/kreator-cv',
});

const FAQS = [
  {
    question: 'Czy kreator CV jest naprawdę darmowy i bez znaku wodnego?',
    answer:
      'Tak. Nie wymagamy zakładania konta ani podawania karty płatniczej, a wygenerowany plik PDF nie zawiera żadnego znaku wodnego ani reklam.',
  },
  {
    question: 'Czy układ CV jest przyjazny dla systemów rekrutacyjnych (ATS)?',
    answer:
      'Tak. Wygenerowany dokument ma przejrzystą strukturę tekstową, standardowe nagłówki sekcji i czytelne czcionki, dzięki czemu systemy ATS bez problemu odczytają Twoje dane.',
  },
  {
    question: 'Czy w CV muszę umieszczać klauzulę RODO?',
    answer:
      'W Polsce umieszczenie klauzuli zgody na przetwarzanie danych osobowych w stopce CV jest dobrą praktyką, szczególnie gdy aplikujesz do firm oczekujących zgody również na przyszłe rekrutacje. W naszym kreatorze gotowa klauzula jest już wpisana i możesz ją dowolnie edytować.',
  },
  {
    question: 'Ile stron powinno mieć dobre CV?',
    answer:
      'Dla większości kandydatów optymalna długość to 1–2 strony A4. Jeśli opisujesz wieloletnie doświadczenie lub wiele projektów, nasz kreator automatycznie przeniesie dalsze sekcje na kolejną stronę PDF.',
  },
];

export default function CvMakerPage() {
  return (
    <ToolLayout
      slug="kreator-cv"
      h1="Kreator CV online z podglądem na żywo"
      intro="Wpisz swoje dane, doświadczenie, wykształcenie i umiejętności. Po prawej stronie od razu zobaczysz wygląd gotowego życiorysu, który jednym kliknięciem zapiszesz jako plik PDF."
      howItWorks={[
        'Wypełniaj pola po lewej stronie i dodawaj kolejne miejsca pracy lub szkoły za pomocą przycisków „Dodaj”. Każda zmiana natychmiast aktualizuje podgląd dokumentu.',
        'Gdy wszystko będzie gotowe, kliknij „Pobierz CV (PDF)”. Dokument zostanie wygenerowany lokalnie w przeglądarce wraz z polskimi znakami i aktualną klauzulą RODO.',
      ]}
      faqs={FAQS}
    >
      <CvMakerTool />
    </ToolLayout>
  );
}
