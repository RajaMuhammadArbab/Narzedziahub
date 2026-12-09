import type { Metadata } from 'next';
import { ToolLayout } from '@/components/ToolLayout';
import { CharacterCounterTool } from '@/components/tools/CharacterCounterTool';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Licznik znaków, słów i zdań online',
  description:
    'Darmowy licznik znaków ze spacjami i bez spacji, słów, zdań, akapitów oraz czasu czytania. Idealny do tekstów SEO, CV, prac i social mediów.',
  path: '/licznik-znakow',
});

const FAQS = [
  {
    question: 'Czym różnią się znaki ze spacjami od znaków bez spacji?',
    answer:
      'Znaki ze spacjami obejmują wszystkie litery, cyfry, znaki interpunkcyjne oraz odstępy (spacje i podziały wiersza). Znaki bez spacji pomijają białe znaki — tę miarę często stosują tłumacze i copywriterzy do wyceny tekstów.',
  },
  {
    question: 'Jak liczony jest szacowany czas czytania?',
    answer:
      'Przyjmujemy średnią prędkość cichego czytania tekstu w języku polskim wynoszącą około 200 słów na minutę. Czas ten ma charakter orientacyjny i zależy od stopnia skomplikowania treści.',
  },
  {
    question: 'Czy wklejony tekst jest gdzieś zapisywany lub wysyłany?',
    answer:
      'Nie. Cała analiza tekstu odbywa się lokalnie w pamięci Twojej przeglądarki. Żadne dane nie są przesyłane na serwer.',
  },
  {
    question: 'Ile znaków może mieć meta title i meta description w SEO?',
    answer:
      'Najczęściej rekomenduje się do 60 znaków ze spacjami dla tytułu strony (meta title) oraz do 155–160 znaków dla opisu (meta description), aby Google nie ucinało tekstu w wynikach wyszukiwania.',
  },
];

export default function CharacterCounterPage() {
  return (
    <ToolLayout
      slug="licznik-znakow"
      h1="Licznik znaków, słów i czasu czytania"
      intro="Wklej lub wpisz dowolny tekst, aby błyskawicznie policzyć liczbę znaków (ze spacjami i bez), słów, zdań, akapitów oraz szacowany czas lektury."
      howItWorks={[
        'Narzędzie analizuje tekst na żywo przy każdym naciśnięciu klawisza, bez odświeżania strony i bez przesyłania treści do internetu.',
        'Dodatkowe paski postępu pomagają dopasować długość tekstu do popularnych limitów: wiadomości SMS (160 znaków), tytułów SEO (60 znaków), opisów meta (160 znaków) oraz wpisów w mediach społecznościowych.',
      ]}
      faqs={FAQS}
    >
      <CharacterCounterTool />
    </ToolLayout>
  );
}
