'use client';

import { useMemo, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { CopyButton } from '@/components/CopyButton';
import { analyzeText } from '@/lib/text-stats';

export function CharacterCounterTool() {
  const [text, setText] = useState('');

  const stats = useMemo(() => analyzeText(text), [text]);

  const summaryText = useMemo(
    () =>
      `Znaki (ze spacjami): ${stats.charactersWithSpaces}\nZnaki (bez spacji): ${stats.charactersWithoutSpaces}\nSłowa: ${stats.words}\nZdania: ${stats.sentences}\nAkapity: ${stats.paragraphs}\nSzacowany czas czytania: ${stats.readingTimeMinutes} min ${stats.readingTimeSeconds} s`,
    [stats]
  );

  const limits = [
    { label: 'SMS (1 wiadomość)', max: 160, current: stats.charactersWithSpaces },
    { label: 'Meta title (SEO)', max: 60, current: stats.charactersWithSpaces },
    { label: 'Meta description (SEO)', max: 160, current: stats.charactersWithSpaces },
    { label: 'Post X / Twitter', max: 280, current: stats.charactersWithSpaces },
  ];

  return (
    <div className="space-y-6">
      <div>
        <div className="mb-2 flex items-center justify-between gap-2">
          <label
            htmlFor="text-counter-input"
            className="text-sm font-semibold text-slate-800 dark:text-slate-200"
          >
            Wklej lub wpisz swój tekst
          </label>
          <div className="flex items-center gap-2">
            <CopyButton text={summaryText} label="Kopiuj statystyki" />
            {text && (
              <button
                type="button"
                onClick={() => setText('')}
                className="btn-secondary text-rose-600 hover:text-rose-700 dark:text-rose-400"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                Wyczyść
              </button>
            )}
          </div>
        </div>
        <textarea
          id="text-counter-input"
          rows={8}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Zacznij pisać lub wklej dowolny tekst, aby natychmiast zobaczyć liczbę znaków, słów i zdań..."
          className="input-field resize-y text-base leading-relaxed"
        />
      </div>

      {/* Wyniki główne */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <StatBox label="Znaki (ze spacjami)" value={stats.charactersWithSpaces} highlight />
        <StatBox label="Znaki (bez spacji)" value={stats.charactersWithoutSpaces} />
        <StatBox label="Słowa" value={stats.words} />
        <StatBox label="Zdania" value={stats.sentences} />
        <StatBox label="Akapity" value={stats.paragraphs} />
        <StatBox
          label="Czas czytania"
          value={
            stats.words === 0
              ? '0 s'
              : stats.readingTimeMinutes > 0
                ? `${stats.readingTimeMinutes} min ${stats.readingTimeSeconds} s`
                : `${stats.readingTimeSeconds} s`
          }
        />
      </div>

      {/* Paski limitów */}
      <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
        <h2 className="font-heading text-sm font-bold text-slate-800 dark:text-slate-200">
          Popularne limity znaków
        </h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {limits.map((lim) => {
            const pct = Math.min(100, Math.round((lim.current / lim.max) * 100));
            const exceeded = lim.current > lim.max;
            return (
              <div key={lim.label} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-slate-700 dark:text-slate-300">{lim.label}</span>
                  <span
                    className={
                      exceeded
                        ? 'font-semibold text-rose-600 dark:text-rose-400'
                        : 'text-slate-500 dark:text-slate-400'
                    }
                  >
                    {lim.current} / {lim.max}
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className={`h-full rounded-full transition-all ${
                      exceeded ? 'bg-rose-500' : 'bg-indigo-600'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function StatBox({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: number | string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border p-4 text-center ${
        highlight
          ? 'border-indigo-200 bg-indigo-50/70 dark:border-indigo-800 dark:bg-indigo-950/40'
          : 'border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-950/50'
      }`}
    >
      <p className="font-heading text-2xl font-extrabold text-slate-900 dark:text-white">
        {value}
      </p>
      <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-400">{label}</p>
    </div>
  );
}
