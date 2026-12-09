'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { FileText, History } from 'lucide-react';
import { TOOL_CATEGORIES, TOOLS, getToolBySlug, type ToolMeta } from '@/data/tools';
import { getRecentToolSlugs } from '@/lib/recent-tools';
import { ToolIcon } from './ToolIcon';

export function ToolSidebar({ currentSlug }: { currentSlug: string }) {
  const [recentTools, setRecentTools] = useState<ToolMeta[]>([]);

  useEffect(() => {
    const slugs = getRecentToolSlugs().filter((s) => s !== currentSlug);
    const resolved = slugs
      .map((s) => getToolBySlug(s))
      .filter((t): t is ToolMeta => Boolean(t));
    setRecentTools(resolved.slice(0, 3));
  }, [currentSlug]);

  return (
    <>
      {/* Pasek szybkiego przełączania na mobile/tablet */}
      <div className="mb-6 lg:hidden">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Przełącz narzędzie
        </p>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {TOOLS.map((tool) => {
            const active = tool.slug === currentSlug;
            return (
              <Link
                key={tool.slug}
                href={`/${tool.slug}`}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition ${
                  active
                    ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                <ToolIcon name={tool.icon} className="h-3.5 w-3.5" />
                {tool.shortTitle}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Boczny panel SaaS na desktopie */}
      <aside aria-label="Szybka nawigacja po narzędziach" className="hidden lg:block">
        <div className="sticky top-24 space-y-5">
          {recentTools.length > 0 && (
            <div className="card-surface p-4">
              <p className="mb-2.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <History className="h-3.5 w-3.5 text-indigo-500" aria-hidden="true" />
                Ostatnio używane
              </p>
              <ul className="space-y-1">
                {recentTools.map((tool) => (
                  <li key={tool.slug}>
                    <Link
                      href={`/${tool.slug}`}
                      className="flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-xs font-medium text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-700 dark:text-slate-300 dark:hover:bg-indigo-950/60 dark:hover:text-indigo-300"
                    >
                      <ToolIcon name={tool.icon} className="h-4 w-4 text-indigo-500" />
                      <span className="truncate">{tool.shortTitle}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="card-surface p-4">
            <div className="space-y-4">
              {TOOL_CATEGORIES.map((category) => {
                const items = TOOLS.filter((t) => t.category === category);
                return (
                  <div key={category}>
                    <p className="mb-1.5 px-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      {category}
                    </p>
                    <ul className="space-y-0.5">
                      {items.map((tool) => {
                        const active = tool.slug === currentSlug;
                        return (
                          <li key={tool.slug}>
                            <Link
                              href={`/${tool.slug}`}
                              className={`flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-xs font-semibold transition ${
                                active
                                  ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-sm'
                                  : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white'
                              }`}
                            >
                              <ToolIcon
                                name={tool.icon}
                                className={`h-4 w-4 shrink-0 ${
                                  active ? 'text-white' : 'text-indigo-500 dark:text-indigo-400'
                                }`}
                              />
                              <span className="truncate">{tool.shortTitle}</span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 border-t border-slate-200 pt-3 dark:border-slate-800">
              <Link
                href="/wzory"
                className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-indigo-950/50 dark:hover:text-indigo-300"
              >
                <FileText className="h-4 w-4 text-indigo-500" aria-hidden="true" />
                <span>Zobacz 10 wzorów pism →</span>
              </Link>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
