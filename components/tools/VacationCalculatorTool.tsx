'use client';

import { useMemo, useState } from 'react';
import { CopyButton } from '@/components/CopyButton';
import {
  calculateVacationEntitlement,
  EDUCATION_OPTIONS,
  type EducationLevel,
} from '@/lib/labor-law';

const FTE_OPTIONS = [
  { label: 'Pełny etat (1/1)', value: 1 },
  { label: '3/4 etatu', value: 0.75 },
  { label: '1/2 etatu', value: 0.5 },
  { label: '1/4 etatu', value: 0.25 },
];

export function VacationCalculatorTool() {
  const [educationLevel, setEducationLevel] = useState<EducationLevel>('higher');
  const [workYears, setWorkYears] = useState(2);
  const [workMonths, setWorkMonths] = useState(0);
  const [fteRatio, setFteRatio] = useState(1);
  const [monthsWorkedInYear, setMonthsWorkedInYear] = useState(12);

  const result = useMemo(
    () =>
      calculateVacationEntitlement({
        educationLevel,
        workYears,
        workMonths,
        fteRatio,
        monthsWorkedInYear,
      }),
    [educationLevel, workYears, workMonths, fteRatio, monthsWorkedInYear]
  );

  const copyText = `Wymiar urlopu wypoczynkowego:\n- Staż z tytułu wykształcenia: ${result.educationYears} lat\n- Staż pracy: ${workYears} lat i ${workMonths} mies.\n- Łączny staż urlopowy: ${result.combinedSeniorityYears} lat\n- Podstawa (pełny etat / cały rok): ${result.baseFullTimeDays} dni\n- Przysługujący urlop (po przeliczeniu etatu i miesięcy): ${result.proportionalDays} dni (${result.hoursEquivalent} godz.)`;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label
            htmlFor="edu-level"
            className="mb-1.5 block text-sm font-semibold text-ink"
          >
            Najwyższy ukończony poziom edukacji
          </label>
          <select
            id="edu-level"
            value={educationLevel}
            onChange={(e) => setEducationLevel(e.target.value as EducationLevel)}
            className="input-field"
          >
            {EDUCATION_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="work-years"
            className="mb-1.5 block text-sm font-semibold text-ink"
          >
            Staż pracy – pełne lata (poza nauką)
          </label>
          <input
            id="work-years"
            type="number"
            min={0}
            max={60}
            value={workYears}
            onChange={(e) => setWorkYears(Math.max(0, Number(e.target.value)))}
            className="input-field"
          />
        </div>

        <div>
          <label
            htmlFor="work-months"
            className="mb-1.5 block text-sm font-semibold text-ink"
          >
            Dodatkowe miesiące pracy
          </label>
          <input
            id="work-months"
            type="number"
            min={0}
            max={11}
            value={workMonths}
            onChange={(e) => setWorkMonths(Math.min(11, Math.max(0, Number(e.target.value))))}
            className="input-field"
          />
        </div>

        <div>
          <label
            htmlFor="fte-ratio"
            className="mb-1.5 block text-sm font-semibold text-ink"
          >
            Wymiar etatu
          </label>
          <select
            id="fte-ratio"
            value={fteRatio}
            onChange={(e) => setFteRatio(Number(e.target.value))}
            className="input-field"
          >
            {FTE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="months-worked"
            className="mb-1.5 block text-sm font-semibold text-ink"
          >
            Miesiące zatrudnienia w tym roku (1–12)
          </label>
          <input
            id="months-worked"
            type="number"
            min={1}
            max={12}
            value={monthsWorkedInYear}
            onChange={(e) =>
              setMonthsWorkedInYear(Math.min(12, Math.max(1, Number(e.target.value) || 1)))
            }
            className="input-field"
          />
        </div>
      </div>

      {/* Wynik */}
      <div className="result-banner">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider opacity-85">
              Przysługujący wymiar urlopu
            </p>
            <p className="mt-1 font-heading text-4xl font-extrabold sm:text-5xl">
              {result.proportionalDays} {result.proportionalDays === 1 ? 'dzień' : 'dni'}
            </p>
            <p className="mt-1.5 text-sm opacity-90">
              Odpowiada to {result.hoursEquivalent} godzinom urlopu (przy normie 8 godz./dzień).
            </p>
          </div>
          <CopyButton
            text={copyText}
            label="Kopiuj wynik"
            className="border-white/25 bg-white/15 text-current hover:bg-white/25 dark:border-black/15 dark:bg-black/10"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-line bg-surface-muted/60 p-4">
          <p className="text-xs text-muted">Łączny staż urlopowy</p>
          <p className="mt-1 font-heading text-xl font-bold text-ink">
            {result.combinedSeniorityYears} lat
          </p>
          <p className="mt-0.5 text-xs text-muted">
            (szkoła: {result.educationYears} + praca: {result.workYearsTotal})
          </p>
        </div>

        <div className="rounded-2xl border border-line bg-surface-muted/60 p-4">
          <p className="text-xs text-muted">Próg bazowy (cały etat)</p>
          <p className="mt-1 font-heading text-xl font-bold text-ink">
            {result.baseFullTimeDays} dni / rok
          </p>
          <p className="mt-0.5 text-xs text-muted">
            {result.baseFullTimeDays === 26
              ? 'Osiągnięto próg 10 lat stażu'
              : `Do 26 dni brakuje ok. ${result.yearsMissingFor26} lat`}
          </p>
        </div>

        <div className="rounded-2xl border border-line bg-surface-muted/60 p-4">
          <p className="text-xs text-muted">Wymiar dla etatu (cały rok)</p>
          <p className="mt-1 font-heading text-xl font-bold text-ink">
            {result.fteAdjustedDays} dni
          </p>
          <p className="mt-0.5 text-xs text-muted">
            Z zaokrągleniem w górę wg KP
          </p>
        </div>
      </div>
    </div>
  );
}
