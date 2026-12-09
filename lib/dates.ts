import { addUtcDays, formatUtcIso, getPolishHolidayMap, type PublicHoliday } from './holidays';

const POLISH_MONTHS_GENITIVE = [
  'stycznia',
  'lutego',
  'marca',
  'kwietnia',
  'maja',
  'czerwca',
  'lipca',
  'sierpnia',
  'września',
  'października',
  'listopada',
  'grudnia',
];

const POLISH_DAYS = [
  'niedziela',
  'poniedziałek',
  'wtorek',
  'środa',
  'czwartek',
  'piątek',
  'sobota',
];

export function parseIsoDate(iso: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return null;
  }
  return date;
}

export function formatPolishDate(iso: string): string {
  const date = parseIsoDate(iso);
  if (!date) return iso;
  const d = date.getUTCDate();
  const m = POLISH_MONTHS_GENITIVE[date.getUTCMonth()];
  const y = date.getUTCFullYear();
  return `${d} ${m} ${y}`;
}

export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export interface IsoWeekInfo {
  dateIso: string;
  isoYear: number;
  isoWeek: number;
  dayOfWeekName: string;
  weekStartIso: string;
  weekEndIso: string;
  dayOfYear: number;
  totalDaysInYear: number;
  daysRemainingInYear: number;
  isLeapYear: boolean;
}

/**
 * Oblicza numer tygodnia zgodnie ze standardem ISO 8601 (tydzień zaczyna się w poniedziałek,
 * a tydzień 1 zawiera pierwszy czwartek roku).
 */
export function getIsoWeekInfo(dateIso: string): IsoWeekInfo | null {
  const date = parseIsoDate(dateIso);
  if (!date) return null;

  const year = date.getUTCFullYear();
  const dayOfWeek = date.getUTCDay(); // 0=nd, 1=pn ... 6=sb
  const isoDow = dayOfWeek === 0 ? 7 : dayOfWeek; // 1=pn ... 7=nd

  // Przesuwamy do czwartku bieżącego tygodnia
  const thursday = addUtcDays(date, 4 - isoDow);
  const isoYear = thursday.getUTCFullYear();
  const jan1OfIsoYear = new Date(Date.UTC(isoYear, 0, 1));
  const diffDays = Math.round((thursday.getTime() - jan1OfIsoYear.getTime()) / 86_400_000);
  const isoWeek = Math.floor(diffDays / 7) + 1;

  const weekStart = addUtcDays(date, 1 - isoDow);
  const weekEnd = addUtcDays(weekStart, 6);

  const jan1 = new Date(Date.UTC(year, 0, 1));
  const dayOfYear = Math.round((date.getTime() - jan1.getTime()) / 86_400_000) + 1;
  const leap = isLeapYear(year);
  const totalDaysInYear = leap ? 366 : 365;

  return {
    dateIso,
    isoYear,
    isoWeek,
    dayOfWeekName: POLISH_DAYS[dayOfWeek],
    weekStartIso: formatUtcIso(weekStart),
    weekEndIso: formatUtcIso(weekEnd),
    dayOfYear,
    totalDaysInYear,
    daysRemainingInYear: totalDaysInYear - dayOfYear,
    isLeapYear: leap,
  };
}

export interface WorkingDaysResult {
  startIso: string;
  endIso: string;
  totalCalendarDays: number;
  workingDays: number;
  weekendDays: number;
  holidayDaysOnWeekdays: number;
  workingHours8h: number;
  holidaysInPeriod: PublicHoliday[];
}

/**
 * Liczy dni robocze pomiędzy dwiema datami (włącznie), pomijając soboty, niedziele
 * oraz polskie święta ustawowo wolne od pracy.
 */
export function countWorkingDays(startIso: string, endIso: string): WorkingDaysResult | null {
  const start = parseIsoDate(startIso);
  const end = parseIsoDate(endIso);
  if (!start || !end) return null;

  const [from, to] = start.getTime() <= end.getTime() ? [start, end] : [end, start];
  const fromYear = from.getUTCFullYear();
  const toYear = to.getUTCFullYear();

  const holidayMap = new Map<string, PublicHoliday>();
  for (let y = fromYear; y <= toYear; y++) {
    const map = getPolishHolidayMap(y);
    map.forEach((v, k) => holidayMap.set(k, v));
  }

  let totalCalendarDays = 0;
  let workingDays = 0;
  let weekendDays = 0;
  let holidayDaysOnWeekdays = 0;
  const holidaysInPeriod: PublicHoliday[] = [];

  // Bezpiecznik przed wielowiekowymi zakresami w UI (limit 50 lat)
  const maxDays = 366 * 50;
  let cursor = from;
  while (cursor.getTime() <= to.getTime() && totalCalendarDays < maxDays) {
    totalCalendarDays++;
    const dow = cursor.getUTCDay();
    const iso = formatUtcIso(cursor);
    const holiday = holidayMap.get(iso);

    if (holiday) {
      holidaysInPeriod.push(holiday);
    }

    if (dow === 0 || dow === 6) {
      weekendDays++;
    } else if (holiday) {
      holidayDaysOnWeekdays++;
    } else {
      workingDays++;
    }

    cursor = addUtcDays(cursor, 1);
  }

  return {
    startIso: formatUtcIso(from),
    endIso: formatUtcIso(to),
    totalCalendarDays,
    workingDays,
    weekendDays,
    holidayDaysOnWeekdays,
    workingHours8h: workingDays * 8,
    holidaysInPeriod,
  };
}

export interface CountdownResult {
  targetIso: string;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalDays: number;
  weeks: number;
  remainingDaysAfterWeeks: number;
  workingDays: number;
  isPast: boolean;
  isToday: boolean;
}

/**
 * Oblicza odliczanie do wybranej daty (północ w dniu docelowym).
 */
export function calculateCountdown(targetIso: string, now: Date = new Date()): CountdownResult | null {
  const target = parseIsoDate(targetIso);
  if (!target) return null;

  const todayIso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
    now.getDate()
  ).padStart(2, '0')}`;
  const todayUtc = parseIsoDate(todayIso)!;

  const targetLocalMidnight = new Date(
    target.getUTCFullYear(),
    target.getUTCMonth(),
    target.getUTCDate(),
    0,
    0,
    0,
    0
  );

  const isToday = targetIso === todayIso;
  const diffMs = targetLocalMidnight.getTime() - now.getTime();
  const isPast = !isToday && diffMs < 0;

  const absMs = Math.abs(diffMs);
  const days = Math.floor(absMs / 86_400_000);
  const hours = Math.floor((absMs % 86_400_000) / 3_600_000);
  const minutes = Math.floor((absMs % 3_600_000) / 60_000);
  const seconds = Math.floor((absMs % 60_000) / 1000);

  const totalDays = Math.round((target.getTime() - todayUtc.getTime()) / 86_400_000);
  const absTotalDays = Math.abs(totalDays);
  const weeks = Math.floor(absTotalDays / 7);
  const remainingDaysAfterWeeks = absTotalDays % 7;

  let workingDays = 0;
  if (!isToday && !isPast) {
    const tomorrow = formatUtcIso(addUtcDays(todayUtc, 1));
    const wd = countWorkingDays(tomorrow, targetIso);
    workingDays = wd ? wd.workingDays : 0;
  }

  return {
    targetIso,
    days,
    hours,
    minutes,
    seconds,
    totalDays,
    weeks,
    remainingDaysAfterWeeks,
    workingDays,
    isPast,
    isToday,
  };
}
