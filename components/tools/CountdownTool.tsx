'use client';

import { useEffect, useMemo, useState } from 'react';
import { CopyButton } from '@/components/CopyButton';
import { calculateCountdown, formatPolishDate } from '@/lib/dates';

interface PresetItem {
  label: string;
  getDateIso: (now: Date) => string;
}

function toLocalIso(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;
}

function getNextDateForMonthDay(now: Date, month: number, day: number): string {
  const year = now.getFullYear();
  const candidate = new Date(year, month - 1, day);
  const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (candidate.getTime() <= todayMidnight.getTime()) {
    return `${year + 1}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  }
  return toLocalIso(candidate);
}

const PRESETS: PresetItem[] = [
  {
    label: 'Najbliższy weekend',
    getDateIso: (now) => {
      const dow = now.getDay(); // 0=nd ... 6=sb
      const daysToSaturday = dow === 6 ? 7 : 6 - dow;
      const sat = new Date(now.getFullYear(), now.getMonth(), now.getDate() + daysToSaturday);
      return toLocalIso(sat);
    },
  },
  {
    label: 'Wakacje (27 czerwca)',
    getDateIso: (now) => getNextDateForMonthDay(now, 6, 27),
  },
  {
    label: 'Boże Narodzenie (25 grudnia)',
    getDateIso: (now) => getNextDateForMonthDay(now, 12, 25),
  },
  {
    label: 'Nowy Rok (1 stycznia)',
    getDateIso: (now) => getNextDateForMonthDay(now, 1, 1),
  },
];

export function CountdownTool() {
  const [targetIso, setTargetIso] = useState('2027-06-27');
  const [eventName, setEventName] = useState('Wakacje');
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const initialNow = new Date();
    setNow(initialNow);
    setTargetIso(PRESETS[1].getDateIso(initialNow));

    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const result = useMemo(() => calculateCountdown(targetIso, now), [targetIso, now]);

  const summary = result
    ? result.isToday
      ? `Dzisiaj jest ${eventName || formatPolishDate(result.targetIso)}!`
      : result.isPast
        ? `Od wydarzenia "${eventName || formatPolishDate(result.targetIso)}" (${formatPolishDate(
            result.targetIso
          )}) minęło ${Math.abs(result.totalDays)} dni.`
        : `Do "${eventName || formatPolishDate(result.targetIso)}" (${formatPolishDate(
            result.targetIso
          )}) pozostało ${result.days} dni, ${result.hours} godz., ${result.minutes} min (w tym ${
            result.workingDays
          } dni roboczych).`
    : '';

  return (
    <div className="space-y-6">
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Szybki wybór wydarzenia
        </p>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                const current = new Date();
                setTargetIso(preset.getDateIso(current));
                setEventName(preset.label.split(' (')[0]);
              }}
              className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-sm font-medium text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-indigo-700 dark:hover:bg-indigo-950/60"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="countdown-date"
            className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
          >
            Data docelowa
          </label>
          <input
            id="countdown-date"
            type="date"
            value={targetIso}
            onChange={(e) => setTargetIso(e.target.value)}
            className="input-field"
          />
        </div>
        <div>
          <label
            htmlFor="countdown-label"
            className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
          >
            Nazwa wydarzenia (opcjonalnie)
          </label>
          <input
            id="countdown-label"
            type="text"
            value={eventName}
            onChange={(e) => setEventName(e.target.value)}
            placeholder="np. Urlop, Egzamin, Ślub..."
            className="input-field"
          />
        </div>
      </div>

      {result && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 p-6 text-white shadow-md">
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-100">
              {result.isToday
                ? 'To już dzisiaj!'
                : result.isPast
                  ? 'Wydarzenie z przeszłości'
                  : `Odliczanie do: ${eventName || formatPolishDate(result.targetIso)}`}
            </p>

            {result.isToday ? (
              <p className="mt-2 font-heading text-3xl font-extrabold sm:text-4xl">
                Dzisiaj jest {formatPolishDate(result.targetIso)}!
              </p>
            ) : (
              <div className="mt-4 grid grid-cols-4 gap-3 text-center">
                <TimeUnit value={result.days} label="dni" />
                <TimeUnit value={result.hours} label="godz." />
                <TimeUnit value={result.minutes} label="min" />
                <TimeUnit value={result.seconds} label="sek." />
              </div>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
              <p className="text-xs text-slate-500 dark:text-slate-400">Łącznie w tygodniach</p>
              <p className="mt-1 font-heading text-xl font-bold text-slate-900 dark:text-white">
                {result.weeks} tyg. i {result.remainingDaysAfterWeeks} dni
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
              <p className="text-xs text-slate-500 dark:text-slate-400">Dni robocze w tym czasie</p>
              <p className="mt-1 font-heading text-xl font-bold text-slate-900 dark:text-white">
                {result.workingDays} dni
              </p>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Wybrana data</p>
                <p className="mt-1 font-heading text-base font-bold text-slate-900 dark:text-white">
                  {formatPolishDate(result.targetIso)}
                </p>
              </div>
              <CopyButton text={summary} label="Kopiuj" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function TimeUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="rounded-xl bg-white/15 px-2 py-3 backdrop-blur-sm">
      <div className="font-heading text-2xl font-extrabold sm:text-4xl">
        {String(value).padStart(2, '0')}
      </div>
      <div className="mt-0.5 text-xs font-medium text-indigo-100">{label}</div>
    </div>
  );
}
