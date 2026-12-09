export interface PublicHoliday {
  date: string; // YYYY-MM-DD
  name: string;
  dayOfWeekIndex: number; // 0 = niedziela ... 6 = sobota
  dayOfWeekName: string;
  isMoveable: boolean;
  isSaturday: boolean;
  note?: string;
}

export interface LongWeekendSuggestion {
  id: string;
  title: string;
  periodLabel: string;
  leaveDaysRequired: number;
  totalDaysOff: number;
  recommendedLeaveDates: string[];
  description: string;
}

const POLISH_DAYS = [
  'niedziela',
  'poniedziałek',
  'wtorek',
  'środa',
  'czwartek',
  'piątek',
  'sobota',
];

export function formatUtcIso(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addUtcDays(date: Date, days: number): Date {
  const copy = new Date(date.getTime());
  copy.setUTCDate(copy.getUTCDate() + days);
  return copy;
}

/**
 * Wyznacza datę Niedzieli Wielkanocnej w kalendarzu gregoriańskim
 * algorytmem Meeusa/Jonesa/Butchera.
 */
export function computeEasterSunday(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31); // 3 = marzec, 4 = kwiecień
  const day = ((h + l - 7 * m + 114) % 31) + 1;

  return new Date(Date.UTC(year, month - 1, day));
}

/**
 * Zwraca listę wszystkich ustawowo wolnych dni w Polsce dla danego roku.
 * Uwzględnia Wigilię (24 grudnia) jako dzień wolny od 2025 roku.
 */
export function getPolishHolidays(year: number): PublicHoliday[] {
  const easter = computeEasterSunday(year);
  const easterMonday = addUtcDays(easter, 1);
  const pentecost = addUtcDays(easter, 49);
  const corpusChristi = addUtcDays(easter, 60);

  const raw: { date: Date; name: string; isMoveable: boolean; note?: string }[] = [
    { date: new Date(Date.UTC(year, 0, 1)), name: 'Nowy Rok', isMoveable: false },
    { date: new Date(Date.UTC(year, 0, 6)), name: 'Święto Trzech Króli', isMoveable: false },
    { date: easter, name: 'Wielkanoc (Pierwszy dzień Wielkanocy)', isMoveable: true },
    { date: easterMonday, name: 'Poniedziałek Wielkanocny', isMoveable: true },
    { date: new Date(Date.UTC(year, 4, 1)), name: 'Święto Pracy', isMoveable: false },
    { date: new Date(Date.UTC(year, 4, 3)), name: 'Święto Konstytucji 3 Maja', isMoveable: false },
    {
      date: pentecost,
      name: 'Zielone Świątki (Zesłanie Ducha Świętego)',
      isMoveable: true,
      note: 'Zawsze przypada w niedzielę.',
    },
    {
      date: corpusChristi,
      name: 'Boże Ciało',
      isMoveable: true,
      note: 'Zawsze przypada w czwartek.',
    },
    {
      date: new Date(Date.UTC(year, 7, 15)),
      name: 'Wniebowzięcie Najświętszej Maryi Panny / Święto Wojska Polskiego',
      isMoveable: false,
    },
    { date: new Date(Date.UTC(year, 10, 1)), name: 'Wszystkich Świętych', isMoveable: false },
    {
      date: new Date(Date.UTC(year, 10, 11)),
      name: 'Narodowe Święto Niepodległości',
      isMoveable: false,
    },
    ...(year >= 2025
      ? [
          {
            date: new Date(Date.UTC(year, 11, 24)),
            name: 'Wigilia Bożego Narodzenia',
            isMoveable: false,
            note: 'Dzień ustawowo wolny od pracy w Polsce od 2025 roku.',
          },
        ]
      : []),
    {
      date: new Date(Date.UTC(year, 11, 25)),
      name: 'Pierwszy dzień Bożego Narodzenia',
      isMoveable: false,
    },
    {
      date: new Date(Date.UTC(year, 11, 26)),
      name: 'Drugi dzień Bożego Narodzenia',
      isMoveable: false,
    },
  ];

  return raw
    .sort((a, b) => a.date.getTime() - b.date.getTime())
    .map((item) => {
      const dow = item.date.getUTCDay();
      const isSaturday = dow === 6;
      return {
        date: formatUtcIso(item.date),
        name: item.name,
        dayOfWeekIndex: dow,
        dayOfWeekName: POLISH_DAYS[dow],
        isMoveable: item.isMoveable,
        isSaturday,
        note: isSaturday
          ? 'Święto wypada w sobotę – pracownikowi na etacie przysługuje dodatkowy dzień wolny (art. 130 § 2 KP).'
          : item.note,
      };
    });
}

export function getPolishHolidayMap(year: number): Map<string, PublicHoliday> {
  const map = new Map<string, PublicHoliday>();
  for (const h of getPolishHolidays(year)) {
    map.set(h.date, h);
  }
  return map;
}

/**
 * Zestawienie najkorzystniejszych długich weekendów w 2027 roku.
 */
export function getLongWeekends2027(): LongWeekendSuggestion[] {
  return [
    {
      id: 'styczen-2027',
      title: 'Nowy Rok i Trzech Króli',
      periodLabel: '1–10 stycznia 2027',
      leaveDaysRequired: 4,
      totalDaysOff: 10,
      recommendedLeaveDates: ['4 stycznia (pon.)', '5 stycznia (wt.)', '7 stycznia (czw.)', '8 stycznia (pt.)'],
      description:
        'Nowy Rok wypada w piątek, a Trzech Króli w środę. Biorąc 4 dni urlopu (4–5 oraz 7–8 stycznia), zyskujesz aż 10 dni wolnego z rzędu na start roku.',
    },
    {
      id: 'wielkanoc-2027',
      title: 'Wielkanoc 2027',
      periodLabel: '27 marca – 4 kwietnia 2027',
      leaveDaysRequired: 4,
      totalDaysOff: 9,
      recommendedLeaveDates: ['30 marca (wt.)', '31 marca (śr.)', '1 kwietnia (czw.)', '2 kwietnia (pt.)'],
      description:
        'Wielkanoc wypada 28 marca. Dobierając 4 dni urlopu po Poniedziałku Wielkanocnym (30 marca – 2 kwietnia), odpoczniesz przez pełne 9 dni.',
    },
    {
      id: 'majowka-2027',
      title: 'Majówka 2027 (z dniem wolnym za sobotę 1 maja)',
      periodLabel: '1–9 maja 2027',
      leaveDaysRequired: 3,
      totalDaysOff: 9,
      recommendedLeaveDates: ['4 maja (wt.)', '5 maja (śr.)', '6 maja (czw.)', '7 maja (pt.) — odbiór za 1 maja'],
      description:
        '1 maja 2027 przypada w sobotę, za którą pracodawca musi oddać dodatkowy dzień wolny, a 3 maja to poniedziałek. Jeśli odbierzesz dzień za sobotę 7 maja, na 9 dni majówki zużyjesz tylko 3 dni urlopu!',
    },
    {
      id: 'boze-cialo-2027',
      title: 'Długi weekend w Boże Ciało',
      periodLabel: '27–30 maja 2027',
      leaveDaysRequired: 1,
      totalDaysOff: 4,
      recommendedLeaveDates: ['28 maja (pt.)'],
      description:
        'Boże Ciało wypada w czwartek 27 maja. Wystarczy 1 dzień urlopu w piątek 28 maja, aby cieszyć się 4-dniowym odpoczynkiem.',
    },
    {
      id: 'listopad-11-2027',
      title: 'Listopadowy długi weekend (11 listopada)',
      periodLabel: '11–14 listopada 2027',
      leaveDaysRequired: 1,
      totalDaysOff: 4,
      recommendedLeaveDates: ['12 listopada (pt.)'],
      description:
        'Święto Niepodległości (11 listopada) wypada w czwartek. Jeden dzień urlopu w piątek daje 4 dni wolnego.',
    },
    {
      id: 'grudzien-2027',
      title: 'Święta Bożego Narodzenia 2027 i Sylwester',
      periodLabel: '24 grudnia 2027 – 2 stycznia 2028',
      leaveDaysRequired: 4,
      totalDaysOff: 10,
      recommendedLeaveDates: [
        '27–31 grudnia (4 dni urlopu + 1 dzień wolny do odbioru za sobotę 25 grudnia)',
      ],
      description:
        'Wigilia (24 grudnia) jest w piątek, a Pierwszy dzień Świąt (25 grudnia) w sobotę — dzięki czemu przysługuje dodatkowy dzień wolny do odbioru. Wykorzystując go między świętami a Nowym Rokiem, przy 4 dniach urlopu zyskujesz 10 dni przerwy.',
    },
  ];
}
