'use client';

import { useMemo, useState } from 'react';
import { CopyButton } from '@/components/CopyButton';
import { calculateVat, formatPln, type VatDirection } from '@/lib/finance';

const VAT_RATES = [23, 8, 5, 0];

export function VatCalculatorTool() {
  const [amountInput, setAmountInput] = useState('1000');
  const [rate, setRate] = useState<number>(23);
  const [direction, setDirection] = useState<VatDirection>('netto-to-brutto');

  const numericAmount = parseFloat(amountInput.replace(',', '.')) || 0;
  const result = useMemo(
    () => calculateVat(numericAmount, rate, direction),
    [numericAmount, rate, direction]
  );

  const summary = `Stawka VAT: ${result.ratePercent}%\nKwota netto: ${formatPln(
    result.netto
  )} zł\nPodatek VAT: ${formatPln(result.vat)} zł\nKwota brutto: ${formatPln(result.brutto)} zł`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setDirection('netto-to-brutto')}
          className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
            direction === 'netto-to-brutto'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
          }`}
        >
          Netto → Brutto (dolicz VAT)
        </button>
        <button
          type="button"
          onClick={() => setDirection('brutto-to-netto')}
          className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
            direction === 'brutto-to-netto'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
          }`}
        >
          Brutto → Netto (wylicz VAT z ceny)
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="vat-amount"
            className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
          >
            {direction === 'netto-to-brutto' ? 'Kwota netto (PLN)' : 'Kwota brutto (PLN)'}
          </label>
          <input
            id="vat-amount"
            type="number"
            min={0}
            step="0.01"
            value={amountInput}
            onChange={(e) => setAmountInput(e.target.value)}
            className="input-field text-base font-semibold"
          />
        </div>

        <div>
          <span className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200">
            Stawka podatku VAT
          </span>
          <div className="grid grid-cols-4 gap-2">
            {VAT_RATES.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRate(r)}
                aria-pressed={rate === r}
                className={`rounded-xl py-2.5 text-sm font-bold transition ${
                  rate === r
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                {r}%
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-950/60">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Kwota netto
          </p>
          <p className="mt-1 font-heading text-2xl font-extrabold text-slate-900 dark:text-white">
            {formatPln(result.netto)} zł
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-950/60">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Podatek VAT ({result.ratePercent}%)
          </p>
          <p className="mt-1 font-heading text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">
            {formatPln(result.vat)} zł
          </p>
        </div>

        <div className="rounded-xl border border-indigo-200 bg-indigo-50/80 p-5 dark:border-indigo-800 dark:bg-indigo-950/40">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
            Kwota brutto
          </p>
          <p className="mt-1 font-heading text-2xl font-extrabold text-indigo-900 dark:text-white">
            {formatPln(result.brutto)} zł
          </p>
        </div>
      </div>

      <div className="flex justify-end">
        <CopyButton text={summary} label="Kopiuj wyliczenie" />
      </div>
    </div>
  );
}
