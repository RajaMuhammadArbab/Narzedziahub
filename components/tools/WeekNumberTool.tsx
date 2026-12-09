'use client';

import { useEffect, useMemo, useState } from 'react';
import { CopyButton } from '@/components/CopyButton';
import { formatPolishDate, getIsoWeekInfo } from '@/lib/dates';

function getTodayLocalIso(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
    now.getDate()
  ).padStart(2, '0')}`;
}

export function WeekNumberTool() {
  const [todayIso, setTodayIso] = useState('2027-01-04');
  const [selectedIso, setSelectedIso] = useState('2027-01-04');

  useEffect(() => {
    const today = getTodayLocalIso();
    setTodayIso(today);
    setSelectedIso(today);
  }, []);

  const todayInfo = useMemo(() => getIsoWeekInfo(todayIso), [todayIso]);
  const selectedInfo = useMemo(() => getIsoWeekInfo(selectedIso), [selectedIso]);

  const copySummary = selectedInfo
    ? `Data: ${formatPolishDate(selectedInfo.dateIso)} (${selectedInfo.dayOfWeekName})\nTydzień roku (ISO 8601): ${selectedInfo.isoWeek} (rok ISO ${selectedInfo.isoYear})\nZakres tygodnia: ${formatPolishDate(selectedInfo.weekStartIso)} – ${formatPolishDate(selectedInfo.weekEndIso)}\nDzień roku: ${selectedInfo.dayOfYear} z ${selectedInfo.totalDaysInYear}`
    : '';

  return (
    <div className="space-y-6">
      {todayInfo && (
        <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 p-6 text-white shadow-md">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-100">
            Dzisiaj ({formatPolishDate(todayInfo.dateIso)}, {todayInfo.dayOfWeekName})
          </p>
          <div className="mt-2 flex flex-wrap items-baseline gap-3">
            <span className="font-heading text-4xl font-extrabold sm:text-5xl">
              Tydzień {todayInfo.isoWeek}
            </span>
            <span className="text-sm text-indigo-100">
              ({formatPolishDate(todayInfo.weekStartIso)} – {formatPolishDate(todayInfo.weekEndIso)})
            </span>
          </div>
          <p className="mt-2 text-sm text-indigo-100">
            To {todayInfo.dayOfYear}. dzień roku z {todayInfo.totalDaysInYear}. Do końca roku
            pozostało {todayInfo.daysRemainingInYear} dni.
          </p>
        </div>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-xs flex-1">
          <label
            htmlFor="week-date-input"
            className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
          >
            Sprawdź numer tygodnia dla dowolnej daty
          </label>
          <input
            id="week-date-input"
            type="date"
            value={selectedIso}
            onChange={(e) => setSelectedIso(e.target.value)}
            className="input-field"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedIso(todayIso)}
            className="btn-secondary"
          >
            Ustaw dzisiejszą datę
          </button>
          <CopyButton text={copySummary} label="Kopiuj wynik" />
        </div>
      </div>

      {selectedInfo && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-4 dark:border-indigo-800 dark:bg-indigo-950/40">
            <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
              Numer tygodnia (ISO 8601)
            </p>
            <p className="mt-1 font-heading text-3xl font-extrabold text-indigo-700 dark:text-indigo-300">
              {selectedInfo.isoWeek}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Rok ISO: {selectedInfo.isoYear}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/50">
            <p className="text-xs font-medium text-slate-600 dark:text-slate-400">Zakres tygodnia</p>
            <p className="mt-1 font-heading text-base font-bold text-slate-900 dark:text-white">
              {formatPolishDate(selectedInfo.weekStartIso)}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              do {formatPolishDate(selectedInfo.weekEndIso)}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/50">
            <p className="text-xs font-medium text-slate-600 dark:text-slate-400">Dzień tygodnia</p>
            <p className="mt-1 font-heading text-xl font-bold capitalize text-slate-900 dark:text-white">
              {selectedInfo.dayOfWeekName}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {selectedInfo.isLeapYear ? 'Rok przestępny (366 dni)' : 'Rok zwykły (365 dni)'}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/50">
            <p className="text-xs font-medium text-slate-600 dark:text-slate-400">Dzień roku</p>
            <p className="mt-1 font-heading text-2xl font-bold text-slate-900 dark:text-white">
              {selectedInfo.dayOfYear} / {selectedInfo.totalDaysInYear}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Pozostało: {selectedInfo.daysRemainingInYear} dni
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
