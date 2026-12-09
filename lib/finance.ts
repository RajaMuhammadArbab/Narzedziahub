export type VatDirection = 'netto-to-brutto' | 'brutto-to-netto';

export interface VatResult {
  netto: number;
  vat: number;
  brutto: number;
  ratePercent: number;
}

export function round2(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function formatPln(value: number): string {
  return new Intl.NumberFormat('pl-PL', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

/**
 * Przelicza kwotę netto <-> brutto dla wybranej stawki VAT (23%, 8%, 5%, 0%).
 */
export function calculateVat(
  amount: number,
  ratePercent: number,
  direction: VatDirection
): VatResult {
  const safeAmount = Math.max(0, Number.isFinite(amount) ? amount : 0);
  const safeRate = Math.max(0, Number.isFinite(ratePercent) ? ratePercent : 0);
  const multiplier = 1 + safeRate / 100;

  if (direction === 'netto-to-brutto') {
    const netto = round2(safeAmount);
    const brutto = round2(netto * multiplier);
    const vat = round2(brutto - netto);
    return { netto, vat, brutto, ratePercent: safeRate };
  }

  const brutto = round2(safeAmount);
  const netto = round2(brutto / multiplier);
  const vat = round2(brutto - netto);
  return { netto, vat, brutto, ratePercent: safeRate };
}

export type FuelMode = 'consumption' | 'trip-cost';

export interface FuelInput {
  mode: FuelMode;
  distanceKm: number;
  fuelLiters?: number; // wymagane w trybie 'consumption'
  avgConsumptionPer100?: number; // wymagane w trybie 'trip-cost'
  pricePerLiter: number;
  passengers?: number;
}

export interface FuelResult {
  distanceKm: number;
  avgConsumptionPer100: number;
  totalLiters: number;
  totalCost: number;
  costPer100Km: number;
  costPerPerson: number;
}

/**
 * Oblicza średnie spalanie paliwa na 100 km lub szacowany koszt przejazdu.
 */
export function calculateFuel(input: FuelInput): FuelResult {
  const distanceKm = Math.max(0.1, Number.isFinite(input.distanceKm) ? input.distanceKm : 0.1);
  const pricePerLiter = Math.max(0, Number.isFinite(input.pricePerLiter) ? input.pricePerLiter : 0);
  const passengers = Math.max(1, Math.round(input.passengers || 1));

  let totalLiters = 0;
  let avgConsumptionPer100 = 0;

  if (input.mode === 'consumption') {
    totalLiters = Math.max(0, Number.isFinite(input.fuelLiters) ? input.fuelLiters! : 0);
    avgConsumptionPer100 = (totalLiters / distanceKm) * 100;
  } else {
    avgConsumptionPer100 = Math.max(
      0,
      Number.isFinite(input.avgConsumptionPer100) ? input.avgConsumptionPer100! : 0
    );
    totalLiters = (distanceKm * avgConsumptionPer100) / 100;
  }

  const totalCost = round2(totalLiters * pricePerLiter);
  const costPer100Km = round2(avgConsumptionPer100 * pricePerLiter);
  const costPerPerson = round2(totalCost / passengers);

  return {
    distanceKm: round2(distanceKm),
    avgConsumptionPer100: round2(avgConsumptionPer100),
    totalLiters: round2(totalLiters),
    totalCost,
    costPer100Km,
    costPerPerson,
  };
}
