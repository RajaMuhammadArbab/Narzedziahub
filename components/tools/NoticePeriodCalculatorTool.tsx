'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { CopyButton } from '@/components/CopyButton';
import { calculateNoticePeriod, type ContractKind } from '@/lib/labor-law';

function todayIso(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
    now.getDate()
  ).padStart(2, '0')}`;
}

export function NoticePeriodCalculatorTool() {
  const [contractKind, setContractKind] = useState<ContractKind>('regular');
  const [employmentYears, setEmploymentYears] = useState(1);
  const [employmentMonthsExtra, setEmploymentMonthsExtra] = useState(0);
  const [trialDurationWeeks, setTrialDurationWeeks] = useState(12);
  const [submissionDateIso, setSubmissionDateIso] = useState('2027-01-15');

  useEffect(() => {
    setSubmissionDateIso(todayIso());
  }, []);

  const totalMonths = employmentYears * 12 + employmentMonthsExtra;

  const result = useMemo(
    () =>
      calculateNoticePeriod({
        contractKind,
        employmentMonths: totalMonths,
        trialDurationWeeks,
        submissionDateIso,
      }),
    [contractKind, totalMonths, trialDurationWeeks, submissionDateIso]
  );

  const summary = `Okres wypowiedzenia: ${result.periodLabel}${
    result.endDatePolish ? `\nOstatni dzień zatrudnienia: ${result.endDatePolish}` : ''
  }\nPodstawa: ${result.ruleExplanation}`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setContractKind('regular')}
          className={`rounded-xl px-4 py-2 text-sm font-semibold transition duration-150 ${
            contractKind === 'regular'
              ? 'bg-gradient-to-r from-accent-from to-accent-to text-accent-ink shadow-sm'
              : 'border border-line bg-surface-muted/70 text-ink hover:bg-surface-muted'
          }`}
        >
          Umowa na czas określony / nieokreślony
        </button>
        <button
          type="button"
          onClick={() => setContractKind('trial')}
          className={`rounded-xl px-4 py-2 text-sm font-semibold transition duration-150 ${
            contractKind === 'trial'
              ? 'bg-gradient-to-r from-accent-from to-accent-to text-accent-ink shadow-sm'
              : 'border border-line bg-surface-muted/70 text-ink hover:bg-surface-muted'
          }`}
        >
          Umowa na okres próbny
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {contractKind === 'regular' ? (
          <>
            <div>
              <label
                htmlFor="notice-years"
                className="mb-1.5 block text-sm font-semibold text-ink"
              >
                Lata pracy u pracodawcy
              </label>
              <input
                id="notice-years"
                type="number"
                min={0}
                max={50}
                value={employmentYears}
                onChange={(e) => setEmploymentYears(Math.max(0, Number(e.target.value)))}
                className="input-field"
              />
            </div>
            <div>
              <label
                htmlFor="notice-months"
                className="mb-1.5 block text-sm font-semibold text-ink"
              >
                Dodatkowe miesiące
              </label>
              <input
                id="notice-months"
                type="number"
                min={0}
                max={11}
                value={employmentMonthsExtra}
                onChange={(e) =>
                  setEmploymentMonthsExtra(Math.min(11, Math.max(0, Number(e.target.value))))
                }
                className="input-field"
              />
            </div>
          </>
        ) : (
          <div className="sm:col-span-2">
            <label
              htmlFor="trial-duration"
              className="mb-1.5 block text-sm font-semibold text-ink"
            >
              Okres, na jaki zawarto umowę próbną
            </label>
            <select
              id="trial-duration"
              value={trialDurationWeeks}
              onChange={(e) => setTrialDurationWeeks(Number(e.target.value))}
              className="input-field"
            >
              <option value={2}>Do 2 tygodni</option>
              <option value={8}>Powyżej 2 tygodni (np. 1 lub 2 miesiące)</option>
              <option value={12}>3 miesiące</option>
            </select>
          </div>
        )}

        <div>
          <label
            htmlFor="submission-date"
            className="mb-1.5 block text-sm font-semibold text-ink"
          >
            Planowana data złożenia
          </label>
          <input
            id="submission-date"
            type="date"
            value={submissionDateIso}
            onChange={(e) => setSubmissionDateIso(e.target.value)}
            className="input-field"
          />
        </div>
      </div>

      <div className="result-banner">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider opacity-85">
              Twój okres wypowiedzenia
            </p>
            <p className="mt-1 font-heading text-4xl font-extrabold sm:text-5xl">
              {result.periodLabel}
            </p>
            {result.endDatePolish && (
              <p className="mt-2 text-sm opacity-90">
                Umowa rozwiąże się w dniu: <strong>{result.endDatePolish}</strong>
              </p>
            )}
          </div>
          <CopyButton
            text={summary}
            label="Kopiuj wynik"
            className="border-white/25 bg-white/15 text-current hover:bg-white/25 dark:border-black/15 dark:bg-black/10"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-surface-muted/60 p-4">
        <p className="max-w-lg text-sm text-muted">
          {result.ruleExplanation}
        </p>
        <Link href="/wypowiedzenie-umowy" className="btn-primary shrink-0">
          Wygeneruj pismo →
        </Link>
      </div>
    </div>
  );
}
