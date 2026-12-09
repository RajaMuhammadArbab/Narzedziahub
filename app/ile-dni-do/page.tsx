import type { Metadata } from 'next';
import { ToolLayout } from '@/components/ToolLayout';
import { CountdownTool } from '@/components/tools/CountdownTool';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Ile dni do wybranej daty? Odliczanie na żywo',
  description:
    'Sprawdź, ile dni, godzin i dni roboczych pozostało do wakacji, Bożego Narodzenia, Nowego Roku, weekendu lub dowolnej wybranej daty.',
  path: '/ile-dni-do',
});

const FAQS = [
  {
    question: 'Czy licznik pokazuje również dni robocze do wybranej daty?',
    answer:
      'Tak. Oprócz całkowitej liczby dni kalendarzowych oraz odliczania godzin, minut i sekund na żywo, narzędzie zlicza także dni robocze (z pominięciem weekendów i polskich świąt).',
  },
  {
    question: 'Od jakiej godziny liczone są dni do wydarzenia?',
    answer:
      'Odliczanie mierzy czas do północy (00:00) w dniu wybranego wydarzenia według lokalnego czasu Twojego urządzenia.',
  },
  {
    question: 'Czy mogę wpisać własną nazwę wydarzenia?',
    answer:
      'Tak, wpisz dowolną nazwę w polu „Nazwa wydarzenia”, np. Urlop, Matura, Wesele czy Premiera, a zegar odliczający i tekst do skopiowania dopasują się automatycznie.',
  },
  {
    question: 'Jak działa przycisk „Wakacje” lub „Boże Narodzenie”?',
    answer:
      'Szybkie presety automatycznie wybierają najbliższą nadchodzącą datę wybranego wydarzenia, uwzględniając przełom roku.',
  },
];

export default function CountdownPage() {
  return (
    <ToolLayout
      slug="ile-dni-do"
      h1="Ile dni do wybranej daty? Zegar odliczający"
      intro="Wybierz gotowe wydarzenie (wakacje, święta, Nowy Rok, weekend) albo wskaż dowolny dzień w kalendarzu, aby uruchomić odliczanie na żywo."
      howItWorks={[
        'Licznik porównuje bieżący czas z północą wybranej daty i aktualizuje pozostałe dni, godziny, minuty oraz sekundy co sekundę.',
        'Dodatkowo przeliczamy pełny okres na tygodnie oraz liczbę dni roboczych pozostałych do terminu (z wyłączeniem sobót, niedziel i polskich świąt ustawowych).',
      ]}
      faqs={FAQS}
    >
      <CountdownTool />
    </ToolLayout>
  );
}
