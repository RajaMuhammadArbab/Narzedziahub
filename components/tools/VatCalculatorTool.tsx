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
          className={`rounded-xl px-4 py-2 text-sm font-semibold transition duration-150 ${
            direction === 'netto-to-brutto'
              ? 'bg-gradient-to-r from-accent-from to-accent-to text-accent-ink shadow-sm'
              : 'border border-line bg-surface-muted/70 text-ink hover:bg-surface-muted'
          }`}
        >
          Netto → Brutto (dolicz VAT)
        </button>
        <button
          type="button"
          onClick={() => setDirection('brutto-to-netto')}
          className={`rounded-xl px-4 py-2 text-sm font-semibold transition duration-150 ${
            direction === 'brutto-to-netto'
              ? 'bg-gradient-to-r from-accent-from to-accent-to text-accent-ink shadow-sm'
              : 'border border-line bg-surface-muted/70 text-ink hover:bg-surface-muted'
          }`}
        >
          Brutto → Netto (wylicz VAT z ceny)
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="vat-amount"
            className="mb-1.5 block text-sm font-semibold text-ink"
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
          <span className="mb-1.5 block text-sm font-semibold text-ink">
            Stawka podatku VAT
          </span>
          <div className="grid grid-cols-4 gap-2">
            {VAT_RATES.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRate(r)}
                aria-pressed={rate === r}
                className={`rounded-xl py-2.5 text-sm font-bold transition duration-150 ${
                  rate === r
                    ? 'bg-gradient-to-r from-accent-from to-accent-to text-accent-ink shadow-sm'
                    : 'border border-line bg-surface-muted/60 text-ink hover:bg-surface-muted'
                }`}
              >
                {r}%
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-line bg-surface-muted/60 p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">
            Kwota netto
          </p>
          <p className="mt-1.5 font-heading text-2xl font-extrabold text-ink">
            {formatPln(result.netto)} zł
          </p>
        </div>

        <div className="rounded-2xl border border-line bg-surface-muted/60 p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">
            Podatek VAT ({result.ratePercent}%)
          </p>
          <p className="mt-1.5 font-heading text-2xl font-extrabold text-accent-text">
            {formatPln(result.vat)} zł
          </p>
        </div>

        <div className="rounded-2xl bg-gradient-to-br from-accent-from to-accent-to p-5 text-accent-ink shadow-md">
          <p className="text-xs font-semibold uppercase tracking-wider opacity-85">
            Kwota brutto
          </p>
          <p className="mt-1.5 font-heading text-2xl font-extrabold">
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
