export type ToolCategory =
  | 'Dokumenty'
  | 'Praca i urlop'
  | 'Daty i czas'
  | 'Narzędzia';

export interface ToolMeta {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  category: ToolCategory;
  icon: string;
  popular?: boolean;
  keywords: string[];
  relatedSlugs: string[];
}

export const TOOL_CATEGORIES: ToolCategory[] = [
  'Dokumenty',
  'Praca i urlop',
  'Daty i czas',
  'Narzędzia',
];

export const TOOLS: ToolMeta[] = [
  {
    slug: 'generator-faktur',
    title: 'Generator faktur VAT i bez VAT (PDF)',
    shortTitle: 'Generator faktur',
    description:
      'Wystaw profesjonalną fakturę online za darmo i pobierz ją jako gotowy plik PDF z pełną obsługą polskich znaków.',
    category: 'Dokumenty',
    icon: 'FileSpreadsheet',
    popular: true,
    keywords: ['faktura', 'vat', 'pdf', 'rachunek', 'firma', 'sprzedaż'],
    relatedSlugs: ['kalkulator-vat', 'kreator-cv', 'wypowiedzenie-umowy'],
  },
  {
    slug: 'kreator-cv',
    title: 'Kreator CV online z podglądem na żywo (PDF)',
    shortTitle: 'Kreator CV',
    description:
      'Stwórz czytelne i nowoczesne CV po polsku w kilka minut. Podgląd na żywo i natychmiastowe pobranie pliku PDF.',
    category: 'Dokumenty',
    icon: 'FileUser',
    popular: true,
    keywords: ['cv', 'życiorys', 'praca', 'rekrutacja', 'pdf'],
    relatedSlugs: ['wypowiedzenie-umowy', 'kalkulator-okresu-wypowiedzenia', 'licznik-znakow'],
  },
  {
    slug: 'wypowiedzenie-umowy',
    title: 'Generator wypowiedzenia umowy o pracę',
    shortTitle: 'Wypowiedzenie umowy',
    description:
      'Wygeneruj poprawne wypowiedzenie umowy o pracę lub porozumienie stron. Skopiuj treść lub pobierz gotowy PDF.',
    category: 'Dokumenty',
    icon: 'FileSignature',
    popular: true,
    keywords: ['wypowiedzenie', 'umowa o pracę', 'rozwiązanie umowy', 'rezygnacja', 'pdf'],
    relatedSlugs: ['kalkulator-okresu-wypowiedzenia', 'kalkulator-urlopu-wypoczynkowego', 'kreator-cv'],
  },
  {
    slug: 'kalkulator-wynagrodzen-2027',
    title: 'Kalkulator wynagrodzeń brutto–netto 2027 (UoP i Zlecenie)',
    shortTitle: 'Kalkulator wynagrodzeń 2027',
    description:
      'Przelicz pensję brutto na netto (na rękę) według stawek 2027, w tym płacy minimalnej 4 950 zł. Uwzględnia ZUS, PIT-2, ulgę dla młodych i PPK.',
    category: 'Praca i urlop',
    icon: 'Briefcase',
    popular: true,
    keywords: ['brutto netto 2027', 'wynagrodzenie', 'płaca minimalna 2027', 'pensja', 'zus', 'pit'],
    relatedSlugs: ['kalkulator-urlopu-wypoczynkowego', 'kalkulator-okresu-wypowiedzenia', 'kalkulator-ekwiwalentu-za-urlop'],
  },
  {
    slug: 'kalkulator-ekwiwalentu-za-urlop',
    title: 'Kalkulator ekwiwalentu za niewykorzystany urlop 2027',
    shortTitle: 'Ekwiwalent za urlop 2027',
    description:
      'Oblicz kwotę brutto ekwiwalentu za niewykorzystane dni urlopu wypoczynkowego z aktualnym współczynnikiem urlopowym na 2027 rok.',
    category: 'Praca i urlop',
    icon: 'Palmtree',
    keywords: ['ekwiwalent za urlop 2027', 'współczynnik urlopowy 2027', 'urlop wypoczynkowy', 'rozwiązanie umowy'],
    relatedSlugs: ['kalkulator-urlopu-wypoczynkowego', 'kalkulator-okresu-wypowiedzenia', 'kalkulator-wynagrodzen-2027'],
  },
  {
    slug: 'kalkulator-urlopu-wypoczynkowego',
    title: 'Kalkulator urlopu wypoczynkowego 2027',
    shortTitle: 'Kalkulator urlopu',
    description:
      'Sprawdź, czy przysługuje Ci 20 czy 26 dni urlopu. Uwzględnia wykształcenie, staż pracy, etat i zatrudnienie w trakcie roku.',
    category: 'Praca i urlop',
    icon: 'Palmtree',
    popular: true,
    keywords: ['urlop', 'kodeks pracy', '20 dni', '26 dni', 'staż pracy', 'studia'],
    relatedSlugs: ['dlugie-weekendy-2027', 'kalkulator-dni-roboczych', 'kalkulator-okresu-wypowiedzenia'],
  },
  {
    slug: 'kalkulator-okresu-wypowiedzenia',
    title: 'Kalkulator okresu wypowiedzenia umowy o pracę',
    shortTitle: 'Okres wypowiedzenia',
    description:
      'Oblicz długość okresu wypowiedzenia (2 tygodnie, 1 lub 3 miesiące) i dokładny ostatni dzień pracy zgodnie z Kodeksem pracy.',
    category: 'Praca i urlop',
    icon: 'CalendarClock',
    popular: true,
    keywords: ['okres wypowiedzenia', 'umowa o pracę', 'sobota', 'koniec miesiąca'],
    relatedSlugs: ['wypowiedzenie-umowy', 'kalkulator-urlopu-wypoczynkowego', 'kalkulator-dni-roboczych'],
  },
  {
    slug: 'kalkulator-dni-roboczych',
    title: 'Kalkulator dni roboczych między datami',
    shortTitle: 'Kalkulator dni roboczych',
    description:
      'Policz dokładną liczbę dni roboczych i godzin pracy w wybranym okresie, z pominięciem weekendów i polskich świąt.',
    category: 'Daty i czas',
    icon: 'Briefcase',
    popular: true,
    keywords: ['dni robocze', 'kalendarz', 'święta', 'godziny pracy', 'daty'],
    relatedSlugs: ['dni-wolne-od-pracy-2027', 'dlugie-weekendy-2027', 'ile-dni-do'],
  },
  {
    slug: 'ktory-tydzien-roku',
    title: 'Który tydzień roku? Sprawdź numer tygodnia ISO',
    shortTitle: 'Który tydzień roku',
    description:
      'Sprawdź bieżący numer tygodnia roku zgodnie ze standardem ISO 8601 oraz wyznacz tydzień dla dowolnej wybranej daty.',
    category: 'Daty i czas',
    icon: 'CalendarDays',
    keywords: ['tydzień roku', 'iso 8601', 'kalendarz', 'numer tygodnia'],
    relatedSlugs: ['ile-dni-do', 'kalkulator-dni-roboczych', 'dni-wolne-od-pracy-2027'],
  },
  {
    slug: 'ile-dni-do',
    title: 'Ile dni do wybranej daty? Odliczanie na żywo',
    shortTitle: 'Ile dni do...',
    description:
      'Odliczaj dni, tygodnie i godziny do wakacji, świąt Bożego Narodzenia, Nowego Roku, weekendu lub własnego wydarzenia.',
    category: 'Daty i czas',
    icon: 'Timer',
    keywords: ['odliczanie', 'ile dni', 'wakacje', 'święta', 'sylwester', 'weekend'],
    relatedSlugs: ['ktory-tydzien-roku', 'dni-wolne-od-pracy-2027', 'kalkulator-dni-roboczych'],
  },
  {
    slug: 'dni-wolne-od-pracy-2027',
    title: 'Dni wolne od pracy 2027 – kalendarz świąt w Polsce',
    shortTitle: 'Dni wolne 2027',
    description:
      'Pełna lista świąt ustawowo wolnych od pracy w 2027 roku w Polsce wraz z dniami tygodnia i informacją o wolnym za sobotę.',
    category: 'Daty i czas',
    icon: 'CalendarHeart',
    popular: true,
    keywords: ['dni wolne 2027', 'święta 2027', 'wielkanoc 2027', 'sobota', 'wigilia'],
    relatedSlugs: ['dlugie-weekendy-2027', 'kalkulator-dni-roboczych', 'kalkulator-urlopu-wypoczynkowego'],
  },
  {
    slug: 'dlugie-weekendy-2027',
    title: 'Długie weekendy 2027 – jak zaplanować urlop?',
    shortTitle: 'Długie weekendy 2027',
    description:
      'Najlepsze pomysły na długie weekendy w 2027 roku. Zobacz, kiedy wziąć 1–4 dni urlopu, aby odpocząć nawet 9 dni z rzędu.',
    category: 'Praca i urlop',
    icon: 'Sun',
    keywords: ['długie weekendy 2027', 'majówka 2027', 'boże ciało 2027', 'urlop'],
    relatedSlugs: ['dni-wolne-od-pracy-2027', 'kalkulator-urlopu-wypoczynkowego', 'kalkulator-dni-roboczych'],
  },
  {
    slug: 'kalkulator-vat',
    title: 'Kalkulator VAT netto i brutto (23%, 8%, 5%, 0%)',
    shortTitle: 'Kalkulator VAT',
    description:
      'Przelicz kwoty netto na brutto oraz brutto na netto dla polskich stawek VAT 23%, 8%, 5% i 0%. Szybko i bez błędów.',
    category: 'Narzędzia',
    icon: 'Percent',
    popular: true,
    keywords: ['vat', 'netto', 'brutto', 'podatek', '23%', 'faktura'],
    relatedSlugs: ['generator-faktur', 'kalkulator-spalania', 'licznik-znakow'],
  },
  {
    slug: 'kalkulator-spalania',
    title: 'Kalkulator spalania paliwa i kosztu przejazdu',
    shortTitle: 'Kalkulator spalania',
    description:
      'Oblicz średnie spalanie samochodu na 100 km, zużycie paliwa na trasie oraz koszt podróży w przeliczeniu na osobę.',
    category: 'Narzędzia',
    icon: 'Fuel',
    keywords: ['spalanie', 'paliwo', 'koszt trasy', 'samochód', 'l/100km'],
    relatedSlugs: ['kalkulator-vat', 'licznik-znakow', 'ile-dni-do'],
  },
  {
    slug: 'licznik-znakow',
    title: 'Licznik znaków, słów, zdań i czasu czytania',
    shortTitle: 'Licznik znaków',
    description:
      'Policz znaki ze spacjami i bez spacji, słowa, zdania, akapity oraz szacowany czas czytania dowolnego tekstu.',
    category: 'Narzędzia',
    icon: 'AlignLeft',
    keywords: ['znaki', 'słowa', 'spacje', 'czas czytania', 'tekst', 'seo'],
    relatedSlugs: ['kreator-cv', 'kalkulator-vat', 'ktory-tydzien-roku'],
  },
];

export function getToolBySlug(slug: string): ToolMeta | undefined {
  return TOOLS.find((t) => t.slug === slug);
}

export function getRelatedTools(slug: string): ToolMeta[] {
  const tool = getToolBySlug(slug);
  if (!tool) return TOOLS.slice(0, 3);
  return tool.relatedSlugs
    .map((s) => getToolBySlug(s))
    .filter((t): t is ToolMeta => Boolean(t));
}
