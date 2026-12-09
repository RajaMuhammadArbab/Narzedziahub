import type { Metadata } from 'next';
import { ToolLayout } from '@/components/ToolLayout';
import { ResignationGeneratorTool } from '@/components/tools/ResignationGeneratorTool';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Generator wypowiedzenia umowy o pracę (PDF i tekst)',
  description:
    'Wygeneruj gotowe wypowiedzenie umowy o pracę za okresem wypowiedzenia, za porozumieniem stron lub bez wypowiedzenia. Skopiuj do Worda albo pobierz PDF.',
  path: '/wypowiedzenie-umowy',
});

const FAQS = [
  {
    question: 'Czy w wypowiedzeniu umowy o pracę pracownik musi podawać powód?',
    answer:
      'Nie. Gdy to pracownik wypowiada umowę o pracę z zachowaniem okresu wypowiedzenia lub proponuje porozumienie stron, nie ma obowiązku podawania przyczyny swojej decyzji. Przyczyna jest wymagana jedynie przy rozwiązaniu umowy bez wypowiedzenia (art. 55 KP).',
  },
  {
    question: 'W ilu egzemplarzach złożyć wypowiedzenie?',
    answer:
      'Najlepiej przygotować dwa identyczne egzemplarze: jeden przekazujesz pracodawcy (lub działowi kadr), a na drugim prosisz o wpisanie daty i podpisu potwierdzającego odbiór.',
  },
  {
    question: 'Czym różni się wypowiedzenie od porozumienia stron?',
    answer:
      'Wypowiedzenie jest oświadczeniem jednostronnym — obowiązuje ustawowy okres wypowiedzenia niezależnie od zgody pracodawcy. Porozumienie stron wymaga zgody obu stron, ale pozwala rozstać się w dowolnym wspólnie ustalonym terminie.',
  },
  {
    question: 'Skąd mam wiedzieć, jaki okres wypowiedzenia wpisać?',
    answer:
      'Długość okresu wypowiedzenia zależy od stażu pracy u danego pracodawcy (2 tygodnie, 1 miesiąc lub 3 miesiące). Możesz ją błyskawicznie sprawdzić w naszym Kalkulatorze okresu wypowiedzenia.',
  },
];

export default function ResignationPage() {
  return (
    <ToolLayout
      slug="wypowiedzenie-umowy"
      h1="Generator wypowiedzenia umowy o pracę"
      intro="Wybierz tryb zakończenia współpracy, wpisz swoje dane oraz daty, a następnie skopiuj sformatowaną treść do edytora tekstu lub pobierz gotowy dokument PDF do wydruku."
      howItWorks={[
        'Wybierz jedną z trzech opcji: standardowe wypowiedzenie z zachowaniem okresu wypowiedzenia, wniosek o rozwiązanie umowy za porozumieniem stron albo rozwiązanie bez wypowiedzenia.',
        'Po uzupełnieniu formularza treść dokumentu aktualizuje się automatycznie. Możesz skopiować ją do Worda/Dokumentów Google jednym kliknięciem albo od razu pobrać plik PDF.',
      ]}
      faqs={FAQS}
    >
      <ResignationGeneratorTool />
    </ToolLayout>
  );
}
