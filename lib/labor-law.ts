import { countWorkingDays, formatPolishDate, parseIsoDate } from './dates';
import { addUtcDays, formatUtcIso, getPolishHolidayMap } from './holidays';

export type EducationLevel =
  | 'none'
  | 'vocational_basic'
  | 'vocational_secondary'
  | 'general_secondary'
  | 'post_secondary'
  | 'higher';

export const EDUCATION_OPTIONS: {
  value: EducationLevel;
  label: string;
  years: number;
}[] = [
  { value: 'none', label: 'Brak ukończonej szkoły ponadpodstawowej / tylko praca', years: 0 },
  { value: 'vocational_basic', label: 'Zasadnicza szkoła zawodowa / branżowa I st. (3 lata)', years: 3 },
  { value: 'general_secondary', label: 'Średnia szkoła ogólnokształcąca / liceum (4 lata)', years: 4 },
  { value: 'vocational_secondary', label: 'Średnia szkoła zawodowa / technikum (5 lat)', years: 5 },
  { value: 'post_secondary', label: 'Szkoła policealna (6 lat)', years: 6 },
  { value: 'higher', label: 'Szkoła wyższa – licencjat, inżynier, magister (8 lat)', years: 8 },
];

export interface VacationInput {
  educationLevel: EducationLevel;
  workYears: number;
  workMonths?: number;
  fteRatio: number; // np. 1, 0.75, 0.5, 0.25
  monthsWorkedInYear: number; // 1..12
}

export interface VacationResult {
  educationYears: number;
  workYearsTotal: number;
  combinedSeniorityYears: number;
  baseFullTimeDays: 20 | 26;
  fteAdjustedDays: number;
  proportionalDays: number;
  hoursEquivalent: number;
  yearsMissingFor26: number;
}

/**
 * Oblicza wymiar urlopu wypoczynkowego zgodnie z Kodeksem pracy (art. 154, 155, 155³ KP).
 * Uproszczenie: funkcja zakłada, że podany staż pracy (workYears/workMonths) dotyczy okresów
 * niepokrywających się z nauką w wybranej szkole (w razie nakładania się okresów KP nakazuje
 * wybrać wariant korzystniejszy dla pracownika).
 */
export function calculateVacationEntitlement(input: VacationInput): VacationResult {
  const edu = EDUCATION_OPTIONS.find((o) => o.value === input.educationLevel);
  const educationYears = edu ? edu.years : 0;

  const safeWorkYears = Math.max(0, input.workYears || 0);
  const safeWorkMonths = Math.max(0, input.workMonths || 0);
  const workYearsTotal = safeWorkYears + safeWorkMonths / 12;

  const combinedSeniorityYears = educationYears + workYearsTotal;
  const baseFullTimeDays: 20 | 26 = combinedSeniorityYears >= 10 ? 26 : 20;

  const safeFte = Math.min(1, Math.max(0.01, input.fteRatio || 1));
  const fteAdjustedDays = Math.min(baseFullTimeDays, Math.ceil(baseFullTimeDays * safeFte));

  const safeMonths = Math.min(12, Math.max(1, Math.round(input.monthsWorkedInYear || 12)));
  const proportionalDays =
    safeMonths === 12
      ? fteAdjustedDays
      : Math.min(fteAdjustedDays, Math.ceil((fteAdjustedDays * safeMonths) / 12));

  const hoursEquivalent = proportionalDays * 8;
  const yearsMissingFor26 =
    combinedSeniorityYears >= 10 ? 0 : Math.max(0, Number((10 - combinedSeniorityYears).toFixed(2)));

  return {
    educationYears,
    workYearsTotal: Number(workYearsTotal.toFixed(2)),
    combinedSeniorityYears: Number(combinedSeniorityYears.toFixed(2)),
    baseFullTimeDays,
    fteAdjustedDays,
    proportionalDays,
    hoursEquivalent,
    yearsMissingFor26,
  };
}

export type ContractKind = 'regular' | 'trial';

export interface NoticePeriodInput {
  contractKind: ContractKind;
  employmentMonths: number; // dla regular: staż u danego pracodawcy w miesiącach
  trialDurationWeeks?: number; // dla trial: 1..12 tygodni (2 tyg. lub 3 mies.)
  submissionDateIso?: string;
}

export interface NoticePeriodResult {
  periodLabel: string;
  ruleExplanation: string;
  endDateIso: string | null;
  endDatePolish: string | null;
}

function addWorkingDaysSkippingWeekendsAndHolidays(startUtc: Date, workingDaysCount: number): Date {
  let cursor = startUtc;
  let remaining = workingDaysCount;
  while (remaining > 0) {
    cursor = addUtcDays(cursor, 1);
    const dow = cursor.getUTCDay();
    if (dow === 0 || dow === 6) continue;
    const holidayMap = getPolishHolidayMap(cursor.getUTCFullYear());
    if (holidayMap.has(formatUtcIso(cursor))) continue;
    remaining--;
  }
  return cursor;
}

function endOfWeeksNotice(submissionUtc: Date, weeks: number): Date {
  // Okres liczony w tygodniach kończy się w sobotę po upływie N pełnych tygodni (art. 30 § 2¹ KP)
  const dow = submissionUtc.getUTCDay(); // 0=nd ... 6=sb
  const daysToNextSunday = 7 - dow; // dla nd=7, pn=6 ... sb=1
  const nextSunday = addUtcDays(submissionUtc, daysToNextSunday);
  return addUtcDays(nextSunday, weeks * 7 - 1);
}

function endOfMonthsNotice(submissionUtc: Date, months: number): Date {
  // Okres liczony w miesiącach zaczyna biec 1. dnia kolejnego miesiąca i kończy się ostatniego dnia N-tego miesiąca
  const year = submissionUtc.getUTCFullYear();
  const month = submissionUtc.getUTCMonth(); // 0..11
  // Dzień 0 miesiąca (month + 1 + months) to ostatni dzień (month + months)
  return new Date(Date.UTC(year, month + 1 + months, 0));
}

/**
 * Oblicza okres wypowiedzenia umowy o pracę (art. 34 oraz art. 36 § 1 Kodeksu pracy)
 * wraz z datą ustania stosunku pracy.
 * Uproszczenie: przy 3 dniach roboczych (okres próbny <= 2 tyg.) przyjmujemy standardowy
 * 5-dniowy tydzień pracy (pn–pt) z wyłączeniem polskich świąt ustawowych.
 */
export function calculateNoticePeriod(input: NoticePeriodInput): NoticePeriodResult {
  const submissionUtc = input.submissionDateIso ? parseIsoDate(input.submissionDateIso) : null;

  if (input.contractKind === 'trial') {
    const weeks = Math.max(1, input.trialDurationWeeks || 12);
    if (weeks <= 2) {
      const endUtc = submissionUtc ? addWorkingDaysSkippingWeekendsAndHolidays(submissionUtc, 3) : null;
      return {
        periodLabel: '3 dni robocze',
        ruleExplanation:
          'Dla umowy na okres próbny nieprzekraczający 2 tygodni okres wypowiedzenia wynosi 3 dni robocze (art. 34 pkt 1 KP).',
        endDateIso: endUtc ? formatUtcIso(endUtc) : null,
        endDatePolish: endUtc ? formatPolishDate(formatUtcIso(endUtc)) : null,
      };
    }
    if (weeks < 12) {
      const endUtc = submissionUtc ? endOfWeeksNotice(submissionUtc, 1) : null;
      return {
        periodLabel: '1 tydzień',
        ruleExplanation:
          'Dla umowy na okres próbny dłuższy niż 2 tygodnie i krótszy niż 3 miesiące okres wypowiedzenia wynosi 1 tydzień i kończy się w sobotę (art. 34 pkt 2 KP).',
        endDateIso: endUtc ? formatUtcIso(endUtc) : null,
        endDatePolish: endUtc ? formatPolishDate(formatUtcIso(endUtc)) : null,
      };
    }
    const endUtc = submissionUtc ? endOfWeeksNotice(submissionUtc, 2) : null;
    return {
      periodLabel: '2 tygodnie',
      ruleExplanation:
        'Dla umowy na okres próbny wynoszący 3 miesiące okres wypowiedzenia wynosi 2 tygodnie i kończy się w sobotę (art. 34 pkt 3 KP).',
      endDateIso: endUtc ? formatUtcIso(endUtc) : null,
      endDatePolish: endUtc ? formatPolishDate(formatUtcIso(endUtc)) : null,
    };
  }

  const months = Math.max(0, input.employmentMonths || 0);
  if (months < 6) {
    const endUtc = submissionUtc ? endOfWeeksNotice(submissionUtc, 2) : null;
    return {
      periodLabel: '2 tygodnie',
      ruleExplanation:
        'Przy zatrudnieniu u danego pracodawcy krótszym niż 6 miesięcy okres wypowiedzenia wynosi 2 tygodnie i kończy się w sobotę (art. 36 § 1 pkt 1 KP).',
      endDateIso: endUtc ? formatUtcIso(endUtc) : null,
      endDatePolish: endUtc ? formatPolishDate(formatUtcIso(endUtc)) : null,
    };
  }

  if (months < 36) {
    const endUtc = submissionUtc ? endOfMonthsNotice(submissionUtc, 1) : null;
    return {
      periodLabel: '1 miesiąc',
      ruleExplanation:
        'Przy zatrudnieniu u danego pracodawcy wynoszącym co najmniej 6 miesięcy, ale krótszym niż 3 lata, okres wypowiedzenia wynosi 1 miesiąc i kończy się w ostatni dzień miesiąca (art. 36 § 1 pkt 2 KP).',
      endDateIso: endUtc ? formatUtcIso(endUtc) : null,
      endDatePolish: endUtc ? formatPolishDate(formatUtcIso(endUtc)) : null,
    };
  }

  const endUtc = submissionUtc ? endOfMonthsNotice(submissionUtc, 3) : null;
  return {
    periodLabel: '3 miesiące',
    ruleExplanation:
      'Przy zatrudnieniu u danego pracodawcy wynoszącym co najmniej 3 lata okres wypowiedzenia wynosi 3 miesiące i kończy się w ostatni dzień miesiąca (art. 36 § 1 pkt 3 KP).',
    endDateIso: endUtc ? formatUtcIso(endUtc) : null,
    endDatePolish: endUtc ? formatPolishDate(formatUtcIso(endUtc)) : null,
  };
}

export interface VacationEquivalentInput {
  monthlyGrossSalary: number;
  unusedDays: number;
  fteRatio: number;
  year?: number;
  customCoefficient?: number;
}

export interface VacationEquivalentResult {
  coefficientFullTime: number;
  coefficientForFte: number;
  dailyRateGross: number;
  hourlyRateGross: number;
  totalEquivalentGross: number;
}

/**
 * Oblicza ekwiwalent pieniężny za niewykorzystany urlop wypoczynkowy.
 * Współczynnik urlopowy wyliczamy jako liczba dni roboczych w roku / 12 (proporcjonalnie do etatu).
 */
export function calculateVacationEquivalent(
  input: VacationEquivalentInput
): VacationEquivalentResult {
  const year = input.year || 2027;
  const wd = countWorkingDays(`${year}-01-01`, `${year}-12-31`);
  const defaultCoeff = wd ? Math.round((wd.workingDays / 12) * 100) / 100 : 21;

  const coefficientFullTime =
    input.customCoefficient && input.customCoefficient > 0 ? input.customCoefficient : defaultCoeff;

  const safeFte = Math.min(1, Math.max(0.01, input.fteRatio || 1));
  const coefficientForFte = Math.round(coefficientFullTime * safeFte * 100) / 100;

  const salary = Math.max(0, input.monthlyGrossSalary || 0);
  const days = Math.max(0, input.unusedDays || 0);

  const dailyRateGross =
    coefficientForFte > 0 ? Math.round((salary / coefficientForFte) * 100) / 100 : 0;
  const hourlyRateGross = Math.round((dailyRateGross / 8) * 100) / 100;
  const totalEquivalentGross = Math.round(dailyRateGross * days * 100) / 100;

  return {
    coefficientFullTime,
    coefficientForFte,
    dailyRateGross,
    hourlyRateGross,
    totalEquivalentGross,
  };
}
