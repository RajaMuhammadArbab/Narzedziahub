'use client';

import { useMemo, useState } from 'react';
import { CopyButton } from '@/components/CopyButton';
import { countWorkingDays, formatPolishDate } from '@/lib/dates';

export function WorkingDaysCalculatorTool() {
  const [startIso, setStartIso] = useState('2027-01-01');
  const [endIso, setEndIso] = useState('2027-01-31');

  const result = useMemo(() => countWorkingDays(startIso, endIso), [startIso, endIso]);

  const summary = result
    ? `Okres: ${formatPolishDate(result.startIso)} – ${formatPolishDate(
        result.endIso
      )}\nDni robocze: ${result.workingDays} (${result.workingHours8h} godz. pracy)\nDni kalendarzowe: ${
        result.totalCalendarDays
      }\nSoboty i niedziele: ${result.weekendDays}\nŚwięta w dni robocze: ${
        result.holidayDaysOnWeekdays
      }`
    : '';

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="wd-start"
            className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
          >
            Data początkowa (włącznie)
          </label>
          <input
            id="wd-start"
            type="date"
            value={startIso}
            onChange={(e) => setStartIso(e.target.value)}
            className="input-field"
          />
        </div>
        <div>
          <label
            htmlFor="wd-end"
            className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
          >
            Data końcowa (włącznie)
          </label>
          <input
            id="wd-end"
            type="date"
            value={endIso}
            onChange={(e) => setEndIso(e.target.value)}
            className="input-field"
          />
        </div>
      </div>

      {result && (
        <>
          <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 p-6 text-white shadow-md">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-indigo-100">
                  Liczba dni roboczych w okresie
                </p>
                <p className="mt-1 font-heading text-4xl font-extrabold sm:text-5xl">
                  {result.workingDays} dni roboczych
                </p>
                <p className="mt-1 text-sm text-indigo-100">
                  Wymiar czasu pracy (8 godz./dzień):{' '}
                  <strong className="text-white">{result.workingHours8h} godzin</strong>
                </p>
              </div>
              <CopyButton
                text={summary}
                label="Kopiuj wynik"
                className="border-white/30 bg-white/15 text-white hover:bg-white/25 dark:border-white/30 dark:bg-white/15 dark:text-white"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
              <p className="text-xs text-slate-500 dark:text-slate-400">Wszystkie dni kalendarzowe</p>
              <p className="mt-1 font-heading text-2xl font-bold text-slate-900 dark:text-white">
                {result.totalCalendarDays}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
              <p className="text-xs text-slate-500 dark:text-slate-400">Soboty i niedziele</p>
              <p className="mt-1 font-heading text-2xl font-bold text-slate-900 dark:text-white">
                {result.weekendDays}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Święta w dni robocze (pn–pt)
              </p>
              <p className="mt-1 font-heading text-2xl font-bold text-slate-900 dark:text-white">
                {result.holidayDaysOnWeekdays}
              </p>
            </div>
          </div>

          {result.holidaysInPeriod.length > 0 && (
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
              <h2 className="font-heading text-sm font-bold text-slate-900 dark:text-white">
                Święta przypadające w wybranym zakresie ({result.holidaysInPeriod.length}):
              </h2>
              <ul className="mt-2 space-y-1 text-sm text-slate-600 dark:text-slate-300">
                {result.holidaysInPeriod.map((h) => (
                  <li key={h.date}>
                    <strong>{formatPolishDate(h.date)}</strong> ({h.dayOfWeekName}) – {h.name}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </>
      )}
    </div>
  );
}
