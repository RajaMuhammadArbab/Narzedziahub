import { round2 } from './finance';

export type SalaryContractType = 'uop' | 'zlecenie';

export interface SalaryInput {
  grossAmount: number;
  contractType: SalaryContractType;
  under26: boolean;
  pit2: boolean; // kwota zmniejszająca 300 zł/mies.
  remoteWorkKuo: boolean; // podwyższone KUP 300 zł zamiast 250 zł (UoP)
  ppkEmployeePercent: number; // np. 0 lub 2
  studentZlecenie?: boolean; // student/uczeń < 26 lat na zleceniu = 0 składek i 0 PIT
  voluntarySicknessZlecenie?: boolean; // dobrowolna składka chorobowa 2.45% na zleceniu
}

export interface SalaryResult {
  gross: number;
  pensionZUs: number; // 9.76%
  disabilityZUs: number; // 1.50%
  sicknessZUs: number; // 2.45%
  totalSocialZUs: number;
  healthZUs: number; // 9%
  kup: number;
  taxBase: number;
  pitAdvance: number;
  ppkEmployee: number;
  net: number;
  employerCost: number;
}

export const MIN_WAGE_2027_UOP = 4950;
export const MIN_HOURLY_2027_ZLECENIE = 32.3;

/**
 * Oblicza wynagrodzenie netto, składki ZUS, zaliczkę PIT oraz koszt pracodawcy (UoP / Zlecenie)
 * według polskich zasad podatkowo-składkowych na 2027 rok (próg 12% PIT, kwota zmniejszająca 300 zł).
 * Uproszczenie: wyliczenie dotyczy pojedynczego miesiąca w I progu podatkowym (do 120 000 zł/rok)
 * bez przekroczenia rocznego limitu 30-krotności składek ZUS.
 */
export function calculatePolishSalary(input: SalaryInput): SalaryResult {
  const gross = round2(Math.max(0, Number.isFinite(input.grossAmount) ? input.grossAmount : 0));

  if (input.contractType === 'zlecenie' && input.studentZlecenie && input.under26) {
    return {
      gross,
      pensionZUs: 0,
      disabilityZUs: 0,
      sicknessZUs: 0,
      totalSocialZUs: 0,
      healthZUs: 0,
      kup: 0,
      taxBase: 0,
      pitAdvance: 0,
      ppkEmployee: 0,
      net: gross,
      employerCost: gross,
    };
  }

  const pensionZUs = round2(gross * 0.0976);
  const disabilityZUs = round2(gross * 0.015);
  const hasSickness = input.contractType === 'uop' || Boolean(input.voluntarySicknessZlecenie);
  const sicknessZUs = hasSickness ? round2(gross * 0.0245) : 0;
  const totalSocialZUs = round2(pensionZUs + disabilityZUs + sicknessZUs);

  const healthBase = Math.max(0, round2(gross - totalSocialZUs));
  const healthZUs = round2(healthBase * 0.09);

  const kup =
    input.contractType === 'uop'
      ? Math.min(healthBase, input.remoteWorkKuo ? 300 : 250)
      : round2(healthBase * 0.2);

  const taxBase = Math.max(0, Math.round(healthBase - kup));

  let pitAdvance = 0;
  if (!input.under26) {
    const taxReduction = input.pit2 ? 300 : 0;
    pitAdvance = Math.max(0, Math.round(taxBase * 0.12 - taxReduction));
  }

  const ppkRate = Math.max(0, input.ppkEmployeePercent || 0) / 100;
  const ppkEmployee = input.contractType === 'uop' ? round2(gross * ppkRate) : 0;

  const net = round2(gross - totalSocialZUs - healthZUs - pitAdvance - ppkEmployee);

  // Szacunkowy koszt pracodawcy (emerytalna 9.76% + rentowa 6.5% + wypadkowa ~1.67% + FP 2.45% + FGŚP 0.1% = 20.48%)
  const employerZUsRate = 0.0976 + 0.065 + 0.0167 + 0.0245 + 0.001;
  const employerPpk = ppkRate > 0 && input.contractType === 'uop' ? round2(gross * 0.015) : 0;
  const employerCost = round2(gross + gross * employerZUsRate + employerPpk);

  return {
    gross,
    pensionZUs,
    disabilityZUs,
    sicknessZUs,
    totalSocialZUs,
    healthZUs,
    kup,
    taxBase,
    pitAdvance,
    ppkEmployee,
    net,
    employerCost,
  };
}
