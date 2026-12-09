import type { Metadata } from 'next';
import { ToolLayout } from '@/components/ToolLayout';
import { WeekNumberTool } from '@/components/tools/WeekNumberTool';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Który tydzień roku? Kalendarz tygodni ISO 8601',
  description:
    'Sprawdź, który mamy obecnie tydzień roku według standardu ISO 8601. Wyszukaj numer tygodnia, dzień roku i zakres dat dla dowolnego dnia.',
  path: '/ktory-tydzien-roku',
});

const FAQS = [
  {
    question: 'Jak wyznacza się pierwszy tydzień roku w Polsce (ISO 8601)?',
    answer:
      'Zgodnie z normą ISO 8601 stosowaną w Polsce i większości krajów Europy, tydzień zaczyna się w poniedziałek, a pierwszym tygodniem roku jest ten, który zawiera pierwszy czwartek stycznia (czyli co najmniej 4 dni nowego roku).',
  },
  {
    question: 'Ile tygodni może mieć rok kalendarzowy?',
    answer:
      'Standardowo rok ma 52 tygodnie ISO, jednak lata zaczynające się od czwartku (lub lata przestępne zaczynające się w środę) mają 53 tygodnie.',
  },
  {
    question: 'Dlaczego 1 stycznia bywa czasem w 52. lub 53. tygodniu poprzedniego roku?',
    answer:
      'Jeżeli 1 stycznia przypada w piątek, sobotę lub niedzielę, dni te należą jeszcze do ostatniego tygodnia poprzedniego roku ISO, ponieważ pierwszy tydzień nowego roku musi zawierać czwartek.',
  },
  {
    question: 'Do czego przydaje się numer tygodnia roku?',
    answer:
      'Numeracja tygodni jest powszechnie stosowana w logistyce, planowaniu produkcji, harmonogramach projektów IT, kadrach oraz rozliczeniach cyklicznych.',
  },
];

export default function WeekNumberPage() {
  return (
    <ToolLayout
      slug="ktory-tydzien-roku"
      h1="Który tydzień roku? Sprawdź numer tygodnia"
      intro="Zobacz aktualny numer tygodnia roku zgodnie z europejską normą ISO 8601 lub wybierz dowolną datę z kalendarza, aby sprawdzić jej zakres od poniedziałku do niedzieli."
      howItWorks={[
        'W Polsce obowiązuje międzynarodowy standard ISO 8601. Tydzień roboczy i kalendarzowy zawsze rozpoczyna się w poniedziałek i kończy w niedzielę.',
        'Kalkulator wyznacza czwartek wybranego tygodnia i na jego podstawie określa rok ISO oraz kolejny numer tygodnia (od 1 do 52 lub 53), a także podaje numer dnia w roku i informację o roku przestępnym.',
      ]}
      faqs={FAQS}
    >
      <WeekNumberTool />
    </ToolLayout>
  );
}
