'use client';

import { useMemo, useState } from 'react';
import { Download, RotateCcw } from 'lucide-react';
import { CopyButton } from '@/components/CopyButton';
import { renderTemplateText, type DocumentTemplate } from '@/data/templates';
import { generatePlainDocumentPdf } from '@/lib/pdf';

export function TemplateEditor({ template }: { template: DocumentTemplate }) {
  const initialValues = useMemo(() => {
    const map: Record<string, string> = {};
    for (const f of template.fields) {
      map[f.key] = f.defaultValue;
    }
    return map;
  }, [template]);

  const [values, setValues] = useState<Record<string, string>>(initialValues);
  const [downloading, setDownloading] = useState(false);

  const renderedText = useMemo(
    () => renderTemplateText(template.templateBody, values),
    [template.templateBody, values]
  );

  const handleDownloadPdf = async () => {
    setDownloading(true);
    try {
      await generatePlainDocumentPdf({
        title: template.shortTitle,
        body: renderedText,
        footerNote: 'Wzór ma charakter informacyjny i nie stanowi porady prawnej.',
        filename: `${template.slug}.pdf`,
      });
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Formularz pól */}
      <div>
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 className="font-heading text-base font-bold text-slate-900 dark:text-white">
            Uzupełnij dane do wzoru
          </h2>
          <button
            type="button"
            onClick={() => setValues(initialValues)}
            className="btn-secondary px-3 py-1.5 text-xs"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Przywróć przykładowe dane
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {template.fields.map((field) => (
            <div key={field.key} className={field.multiline ? 'sm:col-span-2' : ''}>
              <label
                htmlFor={`tpl-${field.key}`}
                className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                {field.label}
              </label>
              {field.multiline ? (
                <textarea
                  id={`tpl-${field.key}`}
                  rows={3}
                  value={values[field.key] ?? ''}
                  onChange={(e) => setValues((prev) => ({ ...prev, [field.key]: e.target.value }))}
                  className="input-field"
                />
              ) : (
                <input
                  id={`tpl-${field.key}`}
                  type="text"
                  value={values[field.key] ?? ''}
                  onChange={(e) => setValues((prev) => ({ ...prev, [field.key]: e.target.value }))}
                  className="input-field"
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Podgląd i eksport */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-heading text-base font-bold text-slate-900 dark:text-white">
            Gotowy dokument
          </h2>
          <div className="flex flex-wrap gap-2">
            <CopyButton text={renderedText} label="Kopiuj treść" />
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
          {renderedText}
        </pre>

        <p className="rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-2.5 text-xs font-medium text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200">
          Wzór ma charakter informacyjny i nie stanowi porady prawnej.
        </p>
      </div>
    </div>
  );
}
