'use client';

import { useMemo, useState } from 'react';
import { CopyButton } from '@/components/CopyButton';
import { calculateFuel, formatPln, type FuelMode } from '@/lib/finance';

export function FuelCalculatorTool() {
  const [mode, setMode] = useState<FuelMode>('trip-cost');
  const [distanceKm, setDistanceKm] = useState('350');
  const [avgConsumption, setAvgConsumption] = useState('6.8');
  const [fuelLiters, setFuelLiters] = useState('25');
  const [pricePerLiter, setPricePerLiter] = useState('6.35');
  const [passengers, setPassengers] = useState('1');

  const result = useMemo(
    () =>
      calculateFuel({
        mode,
        distanceKm: parseFloat(distanceKm.replace(',', '.')) || 1,
        avgConsumptionPer100: parseFloat(avgConsumption.replace(',', '.')) || 0,
        fuelLiters: parseFloat(fuelLiters.replace(',', '.')) || 0,
        pricePerLiter: parseFloat(pricePerLiter.replace(',', '.')) || 0,
        passengers: parseInt(passengers, 10) || 1,
      }),
    [mode, distanceKm, avgConsumption, fuelLiters, pricePerLiter, passengers]
  );

  const summary = `Dystans: ${result.distanceKm} km\nŚrednie spalanie: ${
    result.avgConsumptionPer100
  } l/100 km\nZużyte paliwo: ${result.totalLiters} l\nCałkowity koszt trasy: ${formatPln(
    result.totalCost
  )} zł\nKoszt 100 km: ${formatPln(result.costPer100Km)} zł\nKoszt na osobę: ${formatPln(
    result.costPerPerson
  )} zł`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setMode('trip-cost')}
          className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
            mode === 'trip-cost'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
          }`}
        >
          Policz koszt podróży (znam spalanie)
        </button>
        <button
          type="button"
          onClick={() => setMode('consumption')}
          className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
            mode === 'consumption'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
          }`}
        >
          Policz średnie spalanie (znam litry)
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label
            htmlFor="fuel-distance"
            className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
          >
            Dystans (km)
          </label>
          <input
            id="fuel-distance"
            type="number"
            min={1}
            step="1"
            value={distanceKm}
            onChange={(e) => setDistanceKm(e.target.value)}
            className="input-field"
          />
        </div>

        {mode === 'trip-cost' ? (
          <div>
            <label
              htmlFor="fuel-avg"
              className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
            >
              Średnie spalanie (l / 100 km)
            </label>
            <input
              id="fuel-avg"
              type="number"
              min={0}
              step="0.1"
              value={avgConsumption}
              onChange={(e) => setAvgConsumption(e.target.value)}
              className="input-field"
            />
          </div>
        ) : (
          <div>
            <label
              htmlFor="fuel-liters"
              className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
            >
              Zatankowane paliwo (litry)
            </label>
            <input
              id="fuel-liters"
              type="number"
              min={0}
              step="0.1"
              value={fuelLiters}
              onChange={(e) => setFuelLiters(e.target.value)}
              className="input-field"
            />
          </div>
        )}

        <div>
          <label
            htmlFor="fuel-price"
            className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
          >
            Cena paliwa (zł / litr)
          </label>
          <input
            id="fuel-price"
            type="number"
            min={0}
            step="0.01"
            value={pricePerLiter}
            onChange={(e) => setPricePerLiter(e.target.value)}
            className="input-field"
          />
        </div>

        <div>
          <label
            htmlFor="fuel-passengers"
            className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
          >
            Liczba osób w aucie
          </label>
          <input
            id="fuel-passengers"
            type="number"
            min={1}
            max={9}
            value={passengers}
            onChange={(e) => setPassengers(e.target.value)}
            className="input-field"
          />
        </div>
      </div>

      <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 p-6 text-white shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-100">
              {mode === 'trip-cost' ? 'Szacowany koszt przejazdu' : 'Średnie spalanie auta'}
            </p>
            <p className="mt-1 font-heading text-4xl font-extrabold sm:text-5xl">
              {mode === 'trip-cost'
                ? `${formatPln(result.totalCost)} zł`
                : `${result.avgConsumptionPer100} l / 100 km`}
            </p>
            <p className="mt-1 text-sm text-indigo-100">
              Zużycie na trasie: <strong className="text-white">{result.totalLiters} l</strong> •
              Koszt całkowity:{' '}
              <strong className="text-white">{formatPln(result.totalCost)} zł</strong>
            </p>
          </div>
          <CopyButton
            text={summary}
            label="Kopiuj wyliczenie"
            className="border-white/30 bg-white/15 text-white hover:bg-white/25 dark:border-white/30 dark:bg-white/15 dark:text-white"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
          <p className="text-xs text-slate-500 dark:text-slate-400">Średnie spalanie</p>
          <p className="mt-1 font-heading text-xl font-bold text-slate-900 dark:text-white">
            {result.avgConsumptionPer100} l/100 km
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
          <p className="text-xs text-slate-500 dark:text-slate-400">Koszt przejechania 100 km</p>
          <p className="mt-1 font-heading text-xl font-bold text-slate-900 dark:text-white">
            {formatPln(result.costPer100Km)} zł
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
          <p className="text-xs text-slate-500 dark:text-slate-400">Koszt na 1 osobę</p>
          <p className="mt-1 font-heading text-xl font-bold text-slate-900 dark:text-white">
            {formatPln(result.costPerPerson)} zł
          </p>
        </div>
      </div>
    </div>
  );
}
