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
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-heading text-base font-bold text-ink">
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
                className="mb-1 block text-xs font-semibold text-ink"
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
      <div className="space-y-3 border-t border-line pt-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-heading text-base font-bold text-ink">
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

        <pre className="max-w-full overflow-x-auto whitespace-pre-wrap break-words rounded-2xl border border-line bg-surface-muted/60 p-4 font-sans text-sm leading-relaxed text-ink sm:p-6">
          {renderedText}
        </pre>

        <p className="rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs font-medium text-amber-800 dark:text-amber-200">
          Wzór ma charakter informacyjny i nie stanowi porady prawnej.
        </p>
      </div>
    </div>
  );
}
