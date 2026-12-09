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
            className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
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
            className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
          >
            Staż pracy – pełne lata (poza okresem nauki)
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
            className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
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
            className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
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
            className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
          >
            Liczba miesięcy zatrudnienia w tym roku (1–12)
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
      <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 p-6 text-white shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-100">
              Przysługujący wymiar urlopu
            </p>
            <p className="mt-1 font-heading text-4xl font-extrabold sm:text-5xl">
              {result.proportionalDays} {result.proportionalDays === 1 ? 'dzień' : 'dni'}
            </p>
            <p className="mt-1 text-sm text-indigo-100">
              Odpowiada to {result.hoursEquivalent} godzinom urlopu (przy normie 8 godz./dzień).
            </p>
          </div>
          <CopyButton
            text={copyText}
            label="Kopiuj wynik"
            className="border-white/30 bg-white/15 text-white hover:bg-white/25 dark:border-white/30 dark:bg-white/15 dark:text-white"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
          <p className="text-xs text-slate-500 dark:text-slate-400">Łączny staż urlopowy</p>
          <p className="mt-1 font-heading text-xl font-bold text-slate-900 dark:text-white">
            {result.combinedSeniorityYears} lat
          </p>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            (szkoła: {result.educationYears} + praca: {result.workYearsTotal})
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
          <p className="text-xs text-slate-500 dark:text-slate-400">Próg bazowy (cały etat)</p>
          <p className="mt-1 font-heading text-xl font-bold text-slate-900 dark:text-white">
            {result.baseFullTimeDays} dni / rok
          </p>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            {result.baseFullTimeDays === 26
              ? 'Osiągnięto próg 10 lat stażu'
              : `Do 26 dni brakuje ok. ${result.yearsMissingFor26} lat`}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
          <p className="text-xs text-slate-500 dark:text-slate-400">Wymiar dla etatu (cały rok)</p>
          <p className="mt-1 font-heading text-xl font-bold text-slate-900 dark:text-white">
            {result.fteAdjustedDays} dni
          </p>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Z zaokrągleniem w górę wg KP
          </p>
        </div>
      </div>
    </div>
  );
}
