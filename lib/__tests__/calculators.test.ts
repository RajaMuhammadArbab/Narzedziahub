import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { PDFDocument } from 'pdf-lib';
import fontkit from '@pdf-lib/fontkit';

import { calculateCountdown, countWorkingDays, getIsoWeekInfo } from '../dates.ts';
import { calculateFuel, calculateVat } from '../finance.ts';
import { computeEasterSunday, formatUtcIso, getPolishHolidays } from '../holidays.ts';
import { calculateInvoiceTotals } from '../invoice.ts';
import {
  calculateNoticePeriod,
  calculateVacationEntitlement,
  calculateVacationEquivalent,
} from '../labor-law.ts';
import { calculatePolishSalary, MIN_WAGE_2027_UOP } from '../salary.ts';
import { analyzeText } from '../text-stats.ts';

test('Easter Sunday algorithm computes accurate 2027 & 2026 dates', () => {
  assert.equal(formatUtcIso(computeEasterSunday(2027)), '2027-03-28');
  assert.equal(formatUtcIso(computeEasterSunday(2026)), '2026-04-05');
  assert.equal(formatUtcIso(computeEasterSunday(2025)), '2025-04-20');
});

test('Polish holidays 2027 include 14 holidays, Wigilia, and 2 Saturdays', () => {
  const holidays2027 = getPolishHolidays(2027);
  assert.equal(holidays2027.length, 14);

  const dates = holidays2027.map((h) => h.date);
  assert.ok(dates.includes('2027-03-28')); // Wielkanoc
  assert.ok(dates.includes('2027-03-29')); // Poniedziałek Wielkanocny
  assert.ok(dates.includes('2027-05-16')); // Zielone Świątki
  assert.ok(dates.includes('2027-05-27')); // Boże Ciało
  assert.ok(dates.includes('2027-12-24')); // Wigilia

  const saturdays = holidays2027.filter((h) => h.isSaturday).map((h) => h.date);
  assert.deepEqual(saturdays, ['2027-05-01', '2027-12-25']);
});

test('Working days calculator skips weekends and Polish holidays', () => {
  // Styczeń 2027: 31 dni; 1.01 (pt - Nowy Rok), 6.01 (śr - Trzech Króli)
  // Weekendy w styczniu 2027: 2-3, 9-10, 16-17, 23-24, 30-31 = 10 dni weekendowych
  // Dni robocze: 31 - 10 - 2 = 19
  const jan2027 = countWorkingDays('2027-01-01', '2027-01-31');
  assert.ok(jan2027);
  assert.equal(jan2027.totalCalendarDays, 31);
  assert.equal(jan2027.weekendDays, 10);
  assert.equal(jan2027.holidayDaysOnWeekdays, 2);
  assert.equal(jan2027.workingDays, 19);
  assert.equal(jan2027.workingHours8h, 152);
});

test('ISO 8601 week number handles edge dates properly', () => {
  const info1 = getIsoWeekInfo('2027-01-01'); // piątek -> tydzień 53 roku 2026
  assert.ok(info1);
  assert.equal(info1.isoYear, 2026);
  assert.equal(info1.isoWeek, 53);

  const info2 = getIsoWeekInfo('2027-01-04'); // poniedziałek -> tydzień 1 roku 2027
  assert.ok(info2);
  assert.equal(info2.isoYear, 2027);
  assert.equal(info2.isoWeek, 1);
});

test('Countdown calculator detects today and future days', () => {
  const fixedNow = new Date(2027, 0, 1, 12, 0, 0);
  const resToday = calculateCountdown('2027-01-01', fixedNow);
  assert.ok(resToday);
  assert.equal(resToday.isToday, true);

  const resFuture = calculateCountdown('2027-01-11', fixedNow);
  assert.ok(resFuture);
  assert.equal(resFuture.totalDays, 10);
  assert.equal(resFuture.isPast, false);
});

test('Vacation calculator applies education credit, 20/26 threshold, FTE and proportional months', () => {
  // Studia (8 lat) + 1 rok pracy = 9 lat -> 20 dni
  const under10 = calculateVacationEntitlement({
    educationLevel: 'higher',
    workYears: 1,
    fteRatio: 1,
    monthsWorkedInYear: 12,
  });
  assert.equal(under10.baseFullTimeDays, 20);
  assert.equal(under10.proportionalDays, 20);

  // Studia (8 lat) + 2 lata pracy = 10 lat -> 26 dni
  const at10 = calculateVacationEntitlement({
    educationLevel: 'higher',
    workYears: 2,
    fteRatio: 1,
    monthsWorkedInYear: 12,
  });
  assert.equal(at10.baseFullTimeDays, 26);

  // 3/4 etatu przy 26 dniach -> ceil(19.5) = 20 dni; 6 miesięcy -> ceil(10) = 10 dni
  const partTime = calculateVacationEntitlement({
    educationLevel: 'higher',
    workYears: 5,
    fteRatio: 0.75,
    monthsWorkedInYear: 6,
  });
  assert.equal(partTime.fteAdjustedDays, 20);
  assert.equal(partTime.proportionalDays, 10);
});

test('Notice period calculator implements Polish Labor Code termination dates', () => {
  // < 6 mies., złożone w poniedziałek 2027-01-04 -> 2 tygodnie kończy się w sobotę 2027-01-23
  const twoWeeks = calculateNoticePeriod({
    contractKind: 'regular',
    employmentMonths: 3,
    submissionDateIso: '2027-01-04',
  });
  assert.equal(twoWeeks.periodLabel, '2 tygodnie');
  assert.equal(twoWeeks.endDateIso, '2027-01-23');

  // 6..35 mies., złożone 2027-03-31 -> 1 miesiąc kończy się 2027-04-30
  const oneMonth = calculateNoticePeriod({
    contractKind: 'regular',
    employmentMonths: 12,
    submissionDateIso: '2027-03-31',
  });
  assert.equal(oneMonth.periodLabel, '1 miesiąc');
  assert.equal(oneMonth.endDateIso, '2027-04-30');

  // >= 36 mies., złożone 2027-01-15 -> 3 miesiące kończy się 2027-04-30
  const threeMonths = calculateNoticePeriod({
    contractKind: 'regular',
    employmentMonths: 36,
    submissionDateIso: '2027-01-15',
  });
  assert.equal(threeMonths.periodLabel, '3 miesiące');
  assert.equal(threeMonths.endDateIso, '2027-04-30');
});

test('VAT and Fuel calculators return exact rounded amounts', () => {
  const v1 = calculateVat(1000, 23, 'netto-to-brutto');
  assert.equal(v1.netto, 1000);
  assert.equal(v1.vat, 230);
  assert.equal(v1.brutto, 1230);

  const v2 = calculateVat(123, 23, 'brutto-to-netto');
  assert.equal(v2.netto, 100);
  assert.equal(v2.vat, 23);
  assert.equal(v2.brutto, 123);

  const f1 = calculateFuel({
    mode: 'consumption',
    distanceKm: 400,
    fuelLiters: 28,
    pricePerLiter: 6.5,
    passengers: 2,
  });
  assert.equal(f1.avgConsumptionPer100, 7);
  assert.equal(f1.totalCost, 182);
  assert.equal(f1.costPerPerson, 91);
});

test('Invoice totals and text stats work correctly', () => {
  const inv = calculateInvoiceTotals(
    [
      { id: '1', name: 'Usługa A', unit: 'szt.', quantity: 2, netPrice: 100, vatRate: 23 },
      { id: '2', name: 'Książka B', unit: 'szt.', quantity: 1, netPrice: 50, vatRate: 5 },
    ],
    false
  );
  assert.equal(inv.totalNet, 250);
  assert.equal(inv.totalVat, 48.5);
  assert.equal(inv.totalGross, 298.5);

  const stats = analyzeText('Zażółć gęślą jaźń. Drugie zdanie!');
  assert.equal(stats.words, 5);
  assert.equal(stats.sentences, 2);
  assert.equal(stats.paragraphs, 1);
  assert.equal(stats.charactersWithoutSpaces, 29);
});

test('Bundled Roboto TTF font embeds in pdf-lib with Polish diacritics', async () => {
  const fontPath = path.join(process.cwd(), 'public', 'fonts', 'Roboto-Regular.ttf');
  const fontBytes = fs.readFileSync(fontPath);
  const pdfDoc = await PDFDocument.create();
  pdfDoc.registerFontkit(fontkit);
  const font = await pdfDoc.embedFont(fontBytes);
  const page = pdfDoc.addPage();
  page.drawText('Zażółć gęślą jaźń ĄĆĘŁŃÓŚŹŻ', { x: 40, y: 700, font, size: 12 });
  const saved = await pdfDoc.save();
  assert.ok(saved.byteLength > 1000);
});

test('2027 salary calculator computes exact minimum wage net pay', () => {
  const res = calculatePolishSalary({
    grossAmount: MIN_WAGE_2027_UOP,
    contractType: 'uop',
    under26: false,
    pit2: true,
    remoteWorkKuo: false,
    ppkEmployeePercent: 0,
  });
  assert.equal(res.gross, 4950);
  assert.equal(res.totalSocialZUs, 678.65);
  assert.equal(res.healthZUs, 384.42);
  assert.equal(res.pitAdvance, 183);
  assert.equal(res.net, 3703.93);

  const student = calculatePolishSalary({
    grossAmount: 3230,
    contractType: 'zlecenie',
    under26: true,
    pit2: false,
    remoteWorkKuo: false,
    ppkEmployeePercent: 0,
    studentZlecenie: true,
  });
  assert.equal(student.net, 3230);
  assert.equal(student.totalSocialZUs, 0);
});

test('2027 vacation equivalent calculator computes daily and total gross', () => {
  const eq = calculateVacationEquivalent({
    monthlyGrossSalary: 4950,
    unusedDays: 5,
    fteRatio: 1,
    year: 2027,
  });
  assert.ok(eq.coefficientFullTime > 20 && eq.coefficientFullTime < 22);
  assert.ok(eq.dailyRateGross > 200);
  assert.equal(eq.totalEquivalentGross, Math.round(eq.dailyRateGross * 5 * 100) / 100);
});
