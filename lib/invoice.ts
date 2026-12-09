import { round2 } from './finance';

export interface InvoiceItemInput {
  id: string;
  name: string;
  unit: string;
  quantity: number;
  netPrice: number;
  vatRate: number; // 23, 8, 5, 0 (lub 0 dla zwolnionych)
}

export interface CalculatedInvoiceItem extends InvoiceItemInput {
  netValue: number;
  vatValue: number;
  grossValue: number;
}

export interface VatBreakdownRow {
  vatRate: number;
  netTotal: number;
  vatTotal: number;
  grossTotal: number;
}

export interface InvoiceTotals {
  items: CalculatedInvoiceItem[];
  vatBreakdown: VatBreakdownRow[];
  totalNet: number;
  totalVat: number;
  totalGross: number;
}

/**
 * Oblicza pozycje faktury, zestawienie stawek VAT oraz sumy końcowe.
 */
export function calculateInvoiceTotals(
  items: InvoiceItemInput[],
  isVatExempt: boolean
): InvoiceTotals {
  const calculatedItems: CalculatedInvoiceItem[] = items.map((item) => {
    const qty = Math.max(0, Number.isFinite(item.quantity) ? item.quantity : 0);
    const price = Math.max(0, Number.isFinite(item.netPrice) ? item.netPrice : 0);
    const rate = isVatExempt ? 0 : Math.max(0, Number.isFinite(item.vatRate) ? item.vatRate : 0);

    const netValue = round2(qty * price);
    const vatValue = round2(netValue * (rate / 100));
    const grossValue = round2(netValue + vatValue);

    return {
      ...item,
      quantity: qty,
      netPrice: price,
      vatRate: rate,
      netValue,
      vatValue,
      grossValue,
    };
  });

  const breakdownMap = new Map<number, VatBreakdownRow>();
  for (const item of calculatedItems) {
    const existing = breakdownMap.get(item.vatRate);
    if (existing) {
      existing.netTotal = round2(existing.netTotal + item.netValue);
      existing.vatTotal = round2(existing.vatTotal + item.vatValue);
      existing.grossTotal = round2(existing.grossTotal + item.grossValue);
    } else {
      breakdownMap.set(item.vatRate, {
        vatRate: item.vatRate,
        netTotal: item.netValue,
        vatTotal: item.vatValue,
        grossTotal: item.grossValue,
      });
    }
  }

  const vatBreakdown = Array.from(breakdownMap.values()).sort((a, b) => b.vatRate - a.vatRate);
  const totalNet = round2(calculatedItems.reduce((sum, i) => sum + i.netValue, 0));
  const totalVat = round2(calculatedItems.reduce((sum, i) => sum + i.vatValue, 0));
  const totalGross = round2(calculatedItems.reduce((sum, i) => sum + i.grossValue, 0));

  return {
    items: calculatedItems,
    vatBreakdown,
    totalNet,
    totalVat,
    totalGross,
  };
}
