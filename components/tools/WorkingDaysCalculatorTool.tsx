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
            className="mb-1.5 block text-sm font-semibold text-ink"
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
            className="mb-1.5 block text-sm font-semibold text-ink"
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
          <div className="result-banner">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider opacity-85">
                  Liczba dni roboczych w okresie
                </p>
                <p className="mt-1 font-heading text-4xl font-extrabold sm:text-5xl">
                  {result.workingDays} dni roboczych
                </p>
                <p className="mt-1.5 text-sm opacity-90">
                  Wymiar czasu pracy (8 godz./dzień):{' '}
                  <strong>{result.workingHours8h} godzin</strong>
                </p>
              </div>
              <CopyButton
                text={summary}
                label="Kopiuj wynik"
                className="border-white/25 bg-white/15 text-current hover:bg-white/25 dark:border-black/15 dark:bg-black/10"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-line bg-surface-muted/60 p-4">
              <p className="text-xs text-muted">Wszystkie dni kalendarzowe</p>
              <p className="mt-1 font-heading text-2xl font-bold text-ink">
                {result.totalCalendarDays}
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface-muted/60 p-4">
              <p className="text-xs text-muted">Soboty i niedziele</p>
              <p className="mt-1 font-heading text-2xl font-bold text-ink">
                {result.weekendDays}
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface-muted/60 p-4">
              <p className="text-xs text-muted">Święta w dni robocze (pn–pt)</p>
              <p className="mt-1 font-heading text-2xl font-bold text-ink">
                {result.holidayDaysOnWeekdays}
              </p>
            </div>
          </div>

          {result.holidaysInPeriod.length > 0 && (
            <div className="rounded-2xl border border-line bg-surface-muted/60 p-4">
              <h2 className="font-heading text-sm font-bold text-ink">
                Święta przypadające w wybranym zakresie ({result.holidaysInPeriod.length}):
              </h2>
              <ul className="mt-2 space-y-1 text-sm text-muted">
                {result.holidaysInPeriod.map((h) => (
                  <li key={h.date}>
                    <strong className="text-ink">{formatPolishDate(h.date)}</strong> ({h.dayOfWeekName}) – {h.name}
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
