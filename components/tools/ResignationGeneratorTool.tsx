'use client';

import { useMemo, useState } from 'react';
import { Download } from 'lucide-react';
import { CopyButton } from '@/components/CopyButton';
import { formatPolishDate } from '@/lib/dates';
import { generatePlainDocumentPdf } from '@/lib/pdf';

type ResignationType = 'notice' | 'mutual' | 'without-notice';

function todayIso(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
    now.getDate()
  ).padStart(2, '0')}`;
}

export function ResignationGeneratorTool() {
  const [mode, setMode] = useState<ResignationType>('notice');
  const [city, setCity] = useState('Warszawa');
  const [letterDate, setLetterDate] = useState(() => todayIso());
  const [employeeName, setEmployeeName] = useState('Jan Kowalski');
  const [employeeAddress, setEmployeeAddress] = useState('ul. Kwiatowa 12/3, 00-100 Warszawa');
  const [employerName, setEmployerName] = useState('Firma ABC Sp. z o.o.');
  const [employerAddress, setEmployerAddress] = useState('ul. Biznesowa 5, 00-200 Warszawa');
  const [contractDate, setContractDate] = useState('2024-03-01');
  const [noticePeriod, setNoticePeriod] = useState('1-miesięcznego');
  const [terminationDate, setTerminationDate] = useState('2027-02-28');
  const [downloading, setDownloading] = useState(false);

  const generatedText = useMemo(() => {
    const formattedLetterDate = formatPolishDate(letterDate);
    const formattedContractDate = formatPolishDate(contractDate);
    const formattedTermDate = formatPolishDate(terminationDate);

    const header = `${city}, ${formattedLetterDate} r.\n\n${employeeName}\n${employeeAddress}\n\nDo:\n${employerName}\n${employerAddress}`;

    if (mode === 'mutual') {
      return `${header}

WNIOSEK O ROZWIĄZANIE UMOWY O PRACĘ ZA POROZUMIENIEM STRON

Zwracam się z uprzejmą prośbą o rozwiązanie umowy o pracę zawartej w dniu ${formattedContractDate} r. za porozumieniem stron, na podstawie art. 30 § 1 pkt 1 Kodeksu pracy.

Proponuję, aby stosunek pracy uległ rozwiązaniu z dniem ${formattedTermDate} r.

Proszę o pisemne potwierdzenie wyrażenia zgody na powyższe warunki.


....................................................
(czytelny podpis pracownika)


Wyrażam zgodę / Nie wyrażam zgody*:

....................................................
(data i podpis pracodawcy)`;
    }

    if (mode === 'without-notice') {
      return `${header}

OŚWIADCZENIE O ROZWIĄZANIU UMOWY O PRACĘ BEZ WYPOWIEDZENIA

Na podstawie art. 55 § 1 / § 1¹ Kodeksu pracy rozwiązuję bez zachowania okresu wypowiedzenia umowę o pracę zawartą w dniu ${formattedContractDate} r.

Przyczyną rozwiązania umowy o pracę jest:
[wpisz dokładną przyczynę, np. ciężkie naruszenie podstawowych obowiązków wobec pracownika / orzeczenie lekarskie].


....................................................
(czytelny podpis pracownika)


Potwierdzam odbiór pisma:

....................................................
(data i podpis pracodawcy lub osoby upoważnionej)`;
    }

    return `${header}

WYPOWIEDZENIE UMOWY O PRACĘ

Niniejszym wypowiadam umowę o pracę zawartą w dniu ${formattedContractDate} r. pomiędzy ${employerName} a ${employeeName}, z zachowaniem ${noticePeriod} okresu wypowiedzenia (na podstawie art. 30 § 1 pkt 2 oraz art. 36 § 1 Kodeksu pracy).

Okres wypowiedzenia upłynie w dniu ${formattedTermDate} r.


....................................................
(czytelny podpis pracownika)


Potwierdzam odbiór wypowiedzenia:

....................................................
(data i podpis pracodawcy lub osoby upoważnionej)`;
  }, [
    mode,
    city,
    letterDate,
    employeeName,
    employeeAddress,
    employerName,
    employerAddress,
    contractDate,
    noticePeriod,
    terminationDate,
  ]);

  const handleDownloadPdf = async () => {
    setDownloading(true);
    try {
      const title =
        mode === 'mutual'
          ? 'Wniosek o rozwiązanie umowy za porozumieniem stron'
          : mode === 'without-notice'
            ? 'Rozwiązanie umowy o pracę bez wypowiedzenia'
            : 'Wypowiedzenie umowy o pracę';
      await generatePlainDocumentPdf({
        title,
        body: generatedText,
        footerNote: 'Wzór ma charakter informacyjny i nie stanowi porady prawnej.',
        filename: 'wypowiedzenie-umowy-o-prace.pdf',
      });
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setMode('notice')}
          className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
            mode === 'notice'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
          }`}
        >
          Z zachowaniem okresu wypowiedzenia
        </button>
        <button
          type="button"
          onClick={() => setMode('mutual')}
          className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
            mode === 'mutual'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
          }`}
        >
          Za porozumieniem stron
        </button>
        <button
          type="button"
          onClick={() => setMode('without-notice')}
          className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
            mode === 'without-notice'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
          }`}
        >
          Bez wypowiedzenia (art. 55 KP)
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="res-city" className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Miejscowość
          </label>
          <input
            id="res-city"
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="input-field"
          />
        </div>
        <div>
          <label htmlFor="res-date" className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Data sporządzenia pisma
          </label>
          <input
            id="res-date"
            type="date"
            value={letterDate}
            onChange={(e) => setLetterDate(e.target.value)}
            className="input-field"
          />
        </div>

        <div>
          <label htmlFor="res-emp-name" className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Imię i nazwisko pracownika
          </label>
          <input
            id="res-emp-name"
            type="text"
            value={employeeName}
            onChange={(e) => setEmployeeName(e.target.value)}
            className="input-field"
          />
        </div>
        <div>
          <label htmlFor="res-emp-addr" className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Adres pracownika
          </label>
          <input
            id="res-emp-addr"
            type="text"
            value={employeeAddress}
            onChange={(e) => setEmployeeAddress(e.target.value)}
            className="input-field"
          />
        </div>

        <div>
          <label htmlFor="res-comp-name" className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Nazwa pracodawcy
          </label>
          <input
            id="res-comp-name"
            type="text"
            value={employerName}
            onChange={(e) => setEmployerName(e.target.value)}
            className="input-field"
          />
        </div>
        <div>
          <label htmlFor="res-comp-addr" className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Adres pracodawcy
          </label>
          <input
            id="res-comp-addr"
            type="text"
            value={employerAddress}
            onChange={(e) => setEmployerAddress(e.target.value)}
            className="input-field"
          />
        </div>

        <div>
          <label htmlFor="res-contract" className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Data zawarcia umowy o pracę
          </label>
          <input
            id="res-contract"
            type="date"
            value={contractDate}
            onChange={(e) => setContractDate(e.target.value)}
            className="input-field"
          />
        </div>

        {mode === 'notice' && (
          <div>
            <label htmlFor="res-period" className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Okres wypowiedzenia
            </label>
            <select
              id="res-period"
              value={noticePeriod}
              onChange={(e) => setNoticePeriod(e.target.value)}
              className="input-field"
            >
              <option value="2-tygodniowego">2 tygodnie</option>
              <option value="1-miesięcznego">1 miesiąc</option>
              <option value="3-miesięcznego">3 miesiące</option>
              <option value="3-dniowego">3 dni robocze (okres próbny)</option>
              <option value="1-tygodniowego">1 tydzień (okres próbny)</option>
            </select>
          </div>
        )}

        {mode !== 'without-notice' && (
          <div>
            <label htmlFor="res-end" className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
              {mode === 'mutual' ? 'Proponowany dzień rozwiązania umowy' : 'Data upływu okresu wypowiedzenia'}
            </label>
            <input
              id="res-end"
              type="date"
              value={terminationDate}
              onChange={(e) => setTerminationDate(e.target.value)}
              className="input-field"
            />
          </div>
        )}
      </div>

      {/* Podgląd dokumentu */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-heading text-base font-bold text-slate-900 dark:text-white">
            Gotowa treść dokumentu (do skopiowania do Worda lub pobrania jako PDF)
          </h2>
          <div className="flex flex-wrap gap-2">
            <CopyButton text={generatedText} label="Kopiuj treść (Word / DOCX)" />
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={downloading}
              className="btn-primary"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              {downloading ? 'Generowanie...' : 'Pobierz PDF'}
            </button>
          </div>
        </div>

        <pre className="whitespace-pre-wrap rounded-2xl border border-slate-200 bg-slate-50 p-6 font-sans text-sm leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200">
          {generatedText}
        </pre>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Wzór ma charakter informacyjny i nie stanowi porady prawnej.
        </p>
      </div>
    </div>
  );
}
