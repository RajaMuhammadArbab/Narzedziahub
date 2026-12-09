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
          className={`rounded-xl px-4 py-2 text-sm font-semibold transition duration-150 ${
            mode === 'trip-cost'
              ? 'bg-gradient-to-r from-accent-from to-accent-to text-accent-ink shadow-sm'
              : 'border border-line bg-surface-muted/70 text-ink hover:bg-surface-muted'
          }`}
        >
          Policz koszt podróży (znam spalanie)
        </button>
        <button
          type="button"
          onClick={() => setMode('consumption')}
          className={`rounded-xl px-4 py-2 text-sm font-semibold transition duration-150 ${
            mode === 'consumption'
              ? 'bg-gradient-to-r from-accent-from to-accent-to text-accent-ink shadow-sm'
              : 'border border-line bg-surface-muted/70 text-ink hover:bg-surface-muted'
          }`}
        >
          Policz średnie spalanie (znam litry)
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label
            htmlFor="fuel-distance"
            className="mb-1.5 block text-sm font-semibold text-ink"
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
              className="mb-1.5 block text-sm font-semibold text-ink"
            >
              Spalanie (l/100 km)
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
              className="mb-1.5 block text-sm font-semibold text-ink"
            >
              Paliwo (litry)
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
            className="mb-1.5 block text-sm font-semibold text-ink"
          >
            Cena (zł / litr)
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
            className="mb-1.5 block text-sm font-semibold text-ink"
          >
            Liczba osób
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

      <div className="result-banner">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider opacity-85">
              {mode === 'trip-cost' ? 'Szacowany koszt przejazdu' : 'Średnie spalanie auta'}
            </p>
            <p className="mt-1 font-heading text-4xl font-extrabold sm:text-5xl">
              {mode === 'trip-cost'
                ? `${formatPln(result.totalCost)} zł`
                : `${result.avgConsumptionPer100} l / 100 km`}
            </p>
            <p className="mt-1.5 text-sm opacity-90">
              Zużycie na trasie: <strong>{result.totalLiters} l</strong> • Koszt całkowity:{' '}
              <strong>{formatPln(result.totalCost)} zł</strong>
            </p>
          </div>
          <CopyButton
            text={summary}
            label="Kopiuj wyliczenie"
            className="border-white/25 bg-white/15 text-current hover:bg-white/25 dark:border-black/15 dark:bg-black/10"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-line bg-surface-muted/60 p-4">
          <p className="text-xs text-muted">Średnie spalanie</p>
          <p className="mt-1 font-heading text-xl font-bold text-ink">
            {result.avgConsumptionPer100} l/100 km
          </p>
        </div>
        <div className="rounded-2xl border border-line bg-surface-muted/60 p-4">
          <p className="text-xs text-muted">Koszt przejechania 100 km</p>
          <p className="mt-1 font-heading text-xl font-bold text-ink">
            {formatPln(result.costPer100Km)} zł
          </p>
        </div>
        <div className="rounded-2xl border border-line bg-surface-muted/60 p-4">
          <p className="text-xs text-muted">Koszt na 1 osobę</p>
          <p className="mt-1 font-heading text-xl font-bold text-ink">
            {formatPln(result.costPerPerson)} zł
          </p>
        </div>
      </div>
    </div>
  );
}
