'use client';

import { useMemo, useState } from 'react';
import { Download, Plus, Trash2 } from 'lucide-react';
import { formatPln } from '@/lib/finance';
import { calculateInvoiceTotals, type InvoiceItemInput } from '@/lib/invoice';
import { generateInvoicePdf } from '@/lib/pdf';

function defaultDate(offsetDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;
}

export function InvoiceGeneratorTool() {
  const [invoiceNumber, setInvoiceNumber] = useState('FV/2027/01/01');
  const [place, setPlace] = useState('Warszawa');
  const [issueDate, setIssueDate] = useState(() => defaultDate(0));
  const [saleDate, setSaleDate] = useState(() => defaultDate(0));
  const [dueDate, setDueDate] = useState(() => defaultDate(14));
  const [paymentMethod, setPaymentMethod] = useState('Przelew bankowy');
  const [isVatExempt, setIsVatExempt] = useState(false);
  const [vatExemptionReason, setVatExemptionReason] = useState(
    'Zwolnienie podmiotowe na podstawie art. 113 ust. 1 ustawy o VAT'
  );

  const [seller, setSeller] = useState({
    name: 'Przykładowa Firma Sp. z o.o.',
    nip: '1234567890',
    address: 'ul. Marszałkowska 10/4, 00-001 Warszawa',
    bankAccount: 'PL 12 1020 1026 0000 1234 5678 9012',
  });

  const [buyer, setBuyer] = useState({
    name: 'Klient Biznesowy Jan Kowalski',
    nip: '9876543210',
    address: 'ul. Długa 25, 31-147 Kraków',
  });

  const [items, setItems] = useState<InvoiceItemInput[]>([
    {
      id: '1',
      name: 'Usługa konsultacyjna / projektowa',
      unit: 'szt.',
      quantity: 1,
      netPrice: 1500,
      vatRate: 23,
    },
  ]);

  const [notes, setNotes] = useState('Dziękujemy za skorzystanie z naszych usług.');
  const [downloading, setDownloading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const totals = useMemo(() => calculateInvoiceTotals(items, isVatExempt), [items, isVatExempt]);

  const addItem = () => {
    setItems((prev) => [
      ...prev,
      {
        id: String(Date.now()),
        name: '',
        unit: 'szt.',
        quantity: 1,
        netPrice: 0,
        vatRate: 23,
      },
    ]);
  };

  const removeItem = (id: string) => {
    setItems((prev) => (prev.length > 1 ? prev.filter((item) => item.id !== id) : prev));
  };

  const updateItem = (id: string, patch: Partial<InvoiceItemInput>) => {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  };

  const handleDownload = async () => {
    setDownloading(true);
    setErrorMsg('');
    try {
      await generateInvoicePdf({
        invoiceNumber,
        issueDate,
        saleDate,
        dueDate,
        place,
        paymentMethod,
        isVatExempt,
        vatExemptionReason,
        seller,
        buyer,
        items,
        notes,
      });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Nie udało się wygenerować pliku PDF.');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Typ i dane podstawowe */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="inv-num" className="mb-1 block text-xs font-semibold text-ink">
            Numer faktury
          </label>
          <input
            id="inv-num"
            type="text"
            value={invoiceNumber}
            onChange={(e) => setInvoiceNumber(e.target.value)}
            className="input-field"
          />
        </div>
        <div>
          <label htmlFor="inv-place" className="mb-1 block text-xs font-semibold text-ink">
            Miejsce wystawienia
          </label>
          <input
            id="inv-place"
            type="text"
            value={place}
            onChange={(e) => setPlace(e.target.value)}
            className="input-field"
          />
        </div>
        <div>
          <label htmlFor="inv-issue" className="mb-1 block text-xs font-semibold text-ink">
            Data wystawienia
          </label>
          <input
            id="inv-issue"
            type="date"
            value={issueDate}
            onChange={(e) => setIssueDate(e.target.value)}
            className="input-field"
          />
        </div>
        <div>
          <label htmlFor="inv-sale" className="mb-1 block text-xs font-semibold text-ink">
            Data sprzedaży
          </label>
          <input
            id="inv-sale"
            type="date"
            value={saleDate}
            onChange={(e) => setSaleDate(e.target.value)}
            className="input-field"
          />
        </div>
      </div>

      {/* Płatność i VAT */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="inv-due" className="mb-1 block text-xs font-semibold text-ink">
            Termin płatności
          </label>
          <input
            id="inv-due"
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="input-field"
          />
        </div>
        <div>
          <label htmlFor="inv-method" className="mb-1 block text-xs font-semibold text-ink">
            Forma płatności
          </label>
          <select
            id="inv-method"
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            className="input-field"
          >
            <option value="Przelew bankowy">Przelew bankowy</option>
            <option value="Gotówka">Gotówka</option>
            <option value="Karta płatnicza">Karta płatnicza</option>
            <option value="BLIK">BLIK</option>
          </select>
        </div>
        <div className="flex items-end pb-1">
          <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-ink">
            <input
              type="checkbox"
              checked={isVatExempt}
              onChange={(e) => setIsVatExempt(e.target.checked)}
              className="h-4 w-4 rounded border-line accent-teal-600 focus:ring-accent-from"
            />
            Faktura bez VAT (zwolniony z VAT)
          </label>
        </div>
      </div>

      {isVatExempt && (
        <div>
          <label htmlFor="inv-exempt" className="mb-1 block text-xs font-semibold text-ink">
            Podstawa prawna zwolnienia z VAT
          </label>
          <input
            id="inv-exempt"
            type="text"
            value={vatExemptionReason}
            onChange={(e) => setVatExemptionReason(e.target.value)}
            className="input-field"
          />
        </div>
      )}

      {/* Sprzedawca i Nabywca */}
      <div className="grid gap-6 sm:grid-cols-2">
        <fieldset className="space-y-3 rounded-2xl border border-line bg-surface-muted/40 p-4">
          <legend className="px-2 text-xs font-bold uppercase tracking-wider text-accent-text">
            Sprzedawca
          </legend>
          <div>
            <label htmlFor="seller-name" className="mb-1 block text-xs font-medium text-muted">
              Nazwa firmy / Imię i nazwisko
            </label>
            <input
              id="seller-name"
              type="text"
              value={seller.name}
              onChange={(e) => setSeller({ ...seller, name: e.target.value })}
              className="input-field"
            />
          </div>
          <div>
            <label htmlFor="seller-nip" className="mb-1 block text-xs font-medium text-muted">
              NIP
            </label>
            <input
              id="seller-nip"
              type="text"
              value={seller.nip}
              onChange={(e) => setSeller({ ...seller, nip: e.target.value })}
              className="input-field"
            />
          </div>
          <div>
            <label htmlFor="seller-addr" className="mb-1 block text-xs font-medium text-muted">
              Adres
            </label>
            <input
              id="seller-addr"
              type="text"
              value={seller.address}
              onChange={(e) => setSeller({ ...seller, address: e.target.value })}
              className="input-field"
            />
          </div>
          <div>
            <label htmlFor="seller-bank" className="mb-1 block text-xs font-medium text-muted">
              Numer rachunku bankowego
            </label>
            <input
              id="seller-bank"
              type="text"
              value={seller.bankAccount}
              onChange={(e) => setSeller({ ...seller, bankAccount: e.target.value })}
              className="input-field"
            />
          </div>
        </fieldset>

        <fieldset className="space-y-3 rounded-2xl border border-line bg-surface-muted/40 p-4">
          <legend className="px-2 text-xs font-bold uppercase tracking-wider text-accent-text">
            Nabywca
          </legend>
          <div>
            <label htmlFor="buyer-name" className="mb-1 block text-xs font-medium text-muted">
              Nazwa firmy / Imię i nazwisko
            </label>
            <input
              id="buyer-name"
              type="text"
              value={buyer.name}
              onChange={(e) => setBuyer({ ...buyer, name: e.target.value })}
              className="input-field"
            />
          </div>
          <div>
            <label htmlFor="buyer-nip" className="mb-1 block text-xs font-medium text-muted">
              NIP (opcjonalnie dla osoby prywatnej)
            </label>
            <input
              id="buyer-nip"
              type="text"
              value={buyer.nip}
              onChange={(e) => setBuyer({ ...buyer, nip: e.target.value })}
              className="input-field"
            />
          </div>
          <div>
            <label htmlFor="buyer-addr" className="mb-1 block text-xs font-medium text-muted">
              Adres
            </label>
            <input
              id="buyer-addr"
              type="text"
              value={buyer.address}
              onChange={(e) => setBuyer({ ...buyer, address: e.target.value })}
              className="input-field"
            />
          </div>
        </fieldset>
      </div>

      {/* Pozycje na fakturze */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-base font-bold text-ink">
            Pozycje na fakturze
          </h2>
          <button type="button" onClick={addItem} className="btn-secondary">
            <Plus className="h-4 w-4" aria-hidden="true" />
            Dodaj pozycję
          </button>
        </div>

        <div className="space-y-3">
          {totals.items.map((item, idx) => (
            <div
              key={item.id}
              className="space-y-3 rounded-2xl border border-line bg-surface-muted/60 p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <label className="mb-1 block text-xs font-medium text-muted">
                    {idx + 1}. Nazwa towaru / usługi
                  </label>
                  <input
                    type="text"
                    value={item.name}
                    onChange={(e) => updateItem(item.id, { name: e.target.value })}
                    placeholder="Nazwa pozycji"
                    className="input-field"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  disabled={items.length === 1}
                  aria-label="Usuń pozycję"
                  className="mt-6 rounded-xl p-2 text-muted transition duration-150 hover:bg-rose-50 hover:text-rose-600 disabled:opacity-30 dark:hover:bg-rose-950/40"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                <div>
                  <label className="mb-1 block text-xs font-medium text-muted">
                    Ilość
                  </label>
                  <input
                    type="number"
                    min={0}
                    step="0.01"
                    value={item.quantity}
                    onChange={(e) => updateItem(item.id, { quantity: Number(e.target.value) })}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-muted">
                    J.m.
                  </label>
                  <input
                    type="text"
                    value={item.unit}
                    onChange={(e) => updateItem(item.id, { unit: e.target.value })}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-muted">
                    Cena netto (zł)
                  </label>
                  <input
                    type="number"
                    min={0}
                    step="0.01"
                    value={item.netPrice}
                    onChange={(e) => updateItem(item.id, { netPrice: Number(e.target.value) })}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-muted">
                    VAT
                  </label>
                  <select
                    disabled={isVatExempt}
                    value={isVatExempt ? 0 : item.vatRate}
                    onChange={(e) => updateItem(item.id, { vatRate: Number(e.target.value) })}
                    className="input-field disabled:opacity-60"
                  >
                    <option value={23}>23%</option>
                    <option value={8}>8%</option>
                    <option value={5}>5%</option>
                    <option value={0}>0%</option>
                  </select>
                </div>
                <div className="col-span-2 flex flex-col justify-end sm:col-span-1">
                  <span className="text-[11px] font-medium text-muted">Brutto</span>
                  <span className="py-2 text-sm font-bold text-ink">
                    {formatPln(item.grossValue)} zł
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Uwagi */}
      <div>
        <label htmlFor="inv-notes" className="mb-1 block text-xs font-semibold text-ink">
          Uwagi na fakturze (opcjonalnie)
        </label>
        <input
          id="inv-notes"
          type="text"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="input-field"
        />
      </div>

      {/* Podsumowanie i przycisk PDF */}
      <div className="result-banner flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider opacity-85">
            Podsumowanie faktury
          </p>
          <p className="font-heading text-3xl font-extrabold sm:text-4xl">
            Do zapłaty: {formatPln(totals.totalGross)} PLN
          </p>
          <p className="text-sm opacity-90">
            Netto: {formatPln(totals.totalNet)} zł • VAT: {formatPln(totals.totalVat)} zł
          </p>
        </div>
        <button
          type="button"
          onClick={handleDownload}
          disabled={downloading}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-teal-800 shadow-md transition duration-150 hover:bg-teal-50 disabled:opacity-60"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          {downloading ? 'Generowanie PDF...' : 'Pobierz fakturę PDF'}
        </button>
      </div>

      {errorMsg && (
        <p role="alert" className="text-sm font-medium text-rose-600 dark:text-rose-400">
          {errorMsg}
        </p>
      )}
    </div>
  );
}
