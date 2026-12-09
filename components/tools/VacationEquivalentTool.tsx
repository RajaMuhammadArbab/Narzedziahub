'use client';

import { useMemo, useState } from 'react';
import { CopyButton } from '@/components/CopyButton';
import { formatPln } from '@/lib/finance';
import { calculateVacationEquivalent } from '@/lib/labor-law';

export function VacationEquivalentTool() {
  const [salaryInput, setSalaryInput] = useState('4950');
  const [unusedDays, setUnusedDays] = useState('5');
  const [fteRatio, setFteRatio] = useState(1);

  const result = useMemo(
    () =>
      calculateVacationEquivalent({
        monthlyGrossSalary: parseFloat(salaryInput.replace(',', '.')) || 0,
        unusedDays: parseFloat(unusedDays.replace(',', '.')) || 0,
        fteRatio,
        year: 2027,
      }),
    [salaryInput, unusedDays, fteRatio]
  );

  const summary = `Ekwiwalent za urlop 2027:\n- Współczynnik urlopowy 2027: ${
    result.coefficientForFte
  }\n- Stawka za 1 dzień urlopu: ${formatPln(
    result.dailyRateGross
  )} zł brutto\n- Stawka za 1 godzinę: ${formatPln(
    result.hourlyRateGross
  )} zł brutto\n- Łączny ekwiwalent brutto: ${formatPln(result.totalEquivalentGross)} zł`;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="eq-salary" className="mb-1.5 block text-sm font-semibold text-ink">
            Miesięczne wynagrodzenie brutto (zł)
          </label>
          <input
            id="eq-salary"
            type="number"
            min={0}
            step="50"
            value={salaryInput}
            onChange={(e) => setSalaryInput(e.target.value)}
            className="input-field"
          />
        </div>
        <div>
          <label htmlFor="eq-days" className="mb-1.5 block text-sm font-semibold text-ink">
            Niewykorzystane dni urlopu
          </label>
          <input
            id="eq-days"
            type="number"
            min={0}
            max={60}
            step="1"
            value={unusedDays}
            onChange={(e) => setUnusedDays(e.target.value)}
            className="input-field"
          />
        </div>
        <div>
          <label htmlFor="eq-fte" className="mb-1.5 block text-sm font-semibold text-ink">
            Wymiar etatu
          </label>
          <select
            id="eq-fte"
            value={fteRatio}
            onChange={(e) => setFteRatio(Number(e.target.value))}
            className="input-field"
          >
            <option value={1}>Pełny etat (1/1)</option>
            <option value={0.75}>3/4 etatu</option>
            <option value={0.5}>1/2 etatu</option>
            <option value={0.25}>1/4 etatu</option>
          </select>
        </div>
      </div>

      <div className="result-banner">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider opacity-85">
              Ekwiwalent za niewykorzystany urlop (brutto)
            </p>
            <p className="mt-1 font-heading text-4xl font-extrabold sm:text-5xl">
              {formatPln(result.totalEquivalentGross)} zł
            </p>
            <p className="mt-1.5 text-sm opacity-90">
              Współczynnik urlopowy 2027: <strong>{result.coefficientForFte}</strong> (pełny etat:{' '}
              {result.coefficientFullTime})
            </p>
          </div>
          <CopyButton
            text={summary}
            label="Kopiuj wynik"
            className="border-white/25 bg-white/15 text-current hover:bg-white/25 dark:border-black/15 dark:bg-black/10"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-line bg-surface-muted/60 p-4">
          <p className="text-xs text-muted">Stawka za 1 dzień urlopu (brutto)</p>
          <p className="mt-1 font-heading text-xl font-bold text-ink">
            {formatPln(result.dailyRateGross)} zł
          </p>
        </div>
        <div className="rounded-2xl border border-line bg-surface-muted/60 p-4">
          <p className="text-xs text-muted">Stawka za 1 godzinę urlopu (brutto)</p>
          <p className="mt-1 font-heading text-xl font-bold text-ink">
            {formatPln(result.hourlyRateGross)} zł
          </p>
        </div>
      </div>
    </div>
  );
}
