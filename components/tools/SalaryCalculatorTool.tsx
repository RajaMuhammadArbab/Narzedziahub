'use client';

import { useMemo, useState } from 'react';
import { CopyButton } from '@/components/CopyButton';
import { formatPln } from '@/lib/finance';
import {
  calculatePolishSalary,
  MIN_HOURLY_2027_ZLECENIE,
  MIN_WAGE_2027_UOP,
  type SalaryContractType,
} from '@/lib/salary';

export function SalaryCalculatorTool() {
  const [contractType, setContractType] = useState<SalaryContractType>('uop');
  const [grossInput, setGrossInput] = useState(String(MIN_WAGE_2027_UOP));
  const [under26, setUnder26] = useState(false);
  const [pit2, setPit2] = useState(true);
  const [remoteKuo, setRemoteKuo] = useState(false);
  const [ppkEnabled, setPpkEnabled] = useState(false);
  const [studentZlecenie, setStudentZlecenie] = useState(false);
  const [voluntarySickness, setVoluntarySickness] = useState(false);

  const grossAmount = parseFloat(grossInput.replace(',', '.')) || 0;

  const result = useMemo(
    () =>
      calculatePolishSalary({
        grossAmount,
        contractType,
        under26,
        pit2,
        remoteWorkKuo: remoteKuo,
        ppkEmployeePercent: ppkEnabled ? 2 : 0,
        studentZlecenie,
        voluntarySicknessZlecenie: voluntarySickness,
      }),
    [
      grossAmount,
      contractType,
      under26,
      pit2,
      remoteKuo,
      ppkEnabled,
      studentZlecenie,
      voluntarySickness,
    ]
  );

  const summary = `Wynagrodzenie (${
    contractType === 'uop' ? 'Umowa o pracę' : 'Umowa zlecenie'
  }):\nBrutto: ${formatPln(result.gross)} zł\nSkładki społeczne ZUS: ${formatPln(
    result.totalSocialZUs
  )} zł\nSkładka zdrowotna (9%): ${formatPln(result.healthZUs)} zł\nZaliczka PIT: ${formatPln(
    result.pitAdvance
  )} zł\nNetto (na rękę): ${formatPln(result.net)} zł\nSzacowany koszt pracodawcy: ${formatPln(
    result.employerCost
  )} zł`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setContractType('uop')}
          className={`rounded-xl px-4 py-2 text-sm font-semibold transition duration-150 ${
            contractType === 'uop'
              ? 'bg-gradient-to-r from-accent-from to-accent-to text-accent-ink shadow-sm'
              : 'border border-line bg-surface-muted/70 text-ink hover:bg-surface-muted'
          }`}
        >
          Umowa o pracę
        </button>
        <button
          type="button"
          onClick={() => setContractType('zlecenie')}
          className={`rounded-xl px-4 py-2 text-sm font-semibold transition duration-150 ${
            contractType === 'zlecenie'
              ? 'bg-gradient-to-r from-accent-from to-accent-to text-accent-ink shadow-sm'
              : 'border border-line bg-surface-muted/70 text-ink hover:bg-surface-muted'
          }`}
        >
          Umowa zlecenie
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="sal-gross" className="mb-1.5 block text-sm font-semibold text-ink">
            Wynagrodzenie brutto (PLN)
          </label>
          <input
            id="sal-gross"
            type="number"
            min={0}
            step="10"
            value={grossInput}
            onChange={(e) => setGrossInput(e.target.value)}
            className="input-field text-base font-semibold"
          />
          <div className="mt-2 flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => {
                setContractType('uop');
                setGrossInput(String(MIN_WAGE_2027_UOP));
              }}
              className="rounded-lg border border-line bg-surface-muted/70 px-2.5 py-1 text-xs font-medium text-muted transition hover:text-ink"
            >
              Minimalna 2027: 4 950 zł
            </button>
            <button
              type="button"
              onClick={() => {
                setContractType('zlecenie');
                setGrossInput(String(Math.round(MIN_HOURLY_2027_ZLECENIE * 160 * 100) / 100));
              }}
              className="rounded-lg border border-line bg-surface-muted/70 px-2.5 py-1 text-xs font-medium text-muted transition hover:text-ink"
            >
              Zlecenie 160h × 32,30 zł
            </button>
          </div>
        </div>

        <div className="space-y-2.5 rounded-2xl border border-line bg-surface-muted/50 p-4 text-sm">
          <label className="flex cursor-pointer items-center gap-2.5 text-ink">
            <input
              type="checkbox"
              checked={under26}
              onChange={(e) => setUnder26(e.target.checked)}
              className="h-4 w-4 rounded border-line accent-teal-600"
            />
            Ulga dla młodych (do 26 lat – 0% PIT)
          </label>

          {!under26 && (
            <label className="flex cursor-pointer items-center gap-2.5 text-ink">
              <input
                type="checkbox"
                checked={pit2}
                onChange={(e) => setPit2(e.target.checked)}
                className="h-4 w-4 rounded border-line accent-teal-600"
              />
              Złożony PIT-2 (kwota zmniejszająca 300 zł)
            </label>
          )}

          {contractType === 'uop' ? (
            <>
              <label className="flex cursor-pointer items-center gap-2.5 text-ink">
                <input
                  type="checkbox"
                  checked={remoteKuo}
                  onChange={(e) => setRemoteKuo(e.target.checked)}
                  className="h-4 w-4 rounded border-line accent-teal-600"
                />
                Podwyższone KUP 300 zł (dojazd spoza miejscowości)
              </label>
              <label className="flex cursor-pointer items-center gap-2.5 text-ink">
                <input
                  type="checkbox"
                  checked={ppkEnabled}
                  onChange={(e) => setPpkEnabled(e.target.checked)}
                  className="h-4 w-4 rounded border-line accent-teal-600"
                />
                Uczestnictwo w PPK (wpłata pracownika 2%)
              </label>
            </>
          ) : (
            <>
              <label className="flex cursor-pointer items-center gap-2.5 text-ink">
                <input
                  type="checkbox"
                  checked={studentZlecenie}
                  onChange={(e) => {
                    setStudentZlecenie(e.target.checked);
                    if (e.target.checked) setUnder26(true);
                  }}
                  className="h-4 w-4 rounded border-line accent-teal-600"
                />
                Uczeń lub student do 26. roku życia (0 ZUS i 0 PIT)
              </label>
              {!studentZlecenie && (
                <label className="flex cursor-pointer items-center gap-2.5 text-ink">
                  <input
                    type="checkbox"
                    checked={voluntarySickness}
                    onChange={(e) => setVoluntarySickness(e.target.checked)}
                    className="h-4 w-4 rounded border-line accent-teal-600"
                  />
                  Dobrowolna składka chorobowa (2,45%)
                </label>
              )}
            </>
          )}
        </div>
      </div>

      <div className="result-banner">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider opacity-85">
              Wynagrodzenie netto (na rękę)
            </p>
            <p className="mt-1 font-heading text-4xl font-extrabold sm:text-5xl">
              {formatPln(result.net)} zł
            </p>
            <p className="mt-1.5 text-sm opacity-90">
              Brutto: <strong>{formatPln(result.gross)} zł</strong> • Koszt pracodawcy:{' '}
              <strong>{formatPln(result.employerCost)} zł</strong>
            </p>
          </div>
          <CopyButton
            text={summary}
            label="Kopiuj wyliczenie"
            className="border-white/25 bg-white/15 text-current hover:bg-white/25 dark:border-black/15 dark:bg-black/10"
          />
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-line bg-surface-muted/60 p-4">
          <p className="text-xs text-muted">ZUS społeczne</p>
          <p className="mt-1 font-heading text-lg font-bold text-ink">
            {formatPln(result.totalSocialZUs)} zł
          </p>
        </div>
        <div className="rounded-2xl border border-line bg-surface-muted/60 p-4">
          <p className="text-xs text-muted">Składka zdrowotna (9%)</p>
          <p className="mt-1 font-heading text-lg font-bold text-ink">
            {formatPln(result.healthZUs)} zł
          </p>
        </div>
        <div className="rounded-2xl border border-line bg-surface-muted/60 p-4">
          <p className="text-xs text-muted">Zaliczka na PIT</p>
          <p className="mt-1 font-heading text-lg font-bold text-ink">
            {formatPln(result.pitAdvance)} zł
          </p>
        </div>
        <div className="rounded-2xl border border-line bg-surface-muted/60 p-4">
          <p className="text-xs text-muted">PPK pracownika</p>
          <p className="mt-1 font-heading text-lg font-bold text-ink">
            {formatPln(result.ppkEmployee)} zł
          </p>
        </div>
      </div>
    </div>
  );
}
