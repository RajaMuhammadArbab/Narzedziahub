'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, BookOpen, FileText, Search, Wrench, X } from 'lucide-react';
import { BLOG_POSTS } from '@/data/blog';
import { DOCUMENT_TEMPLATES } from '@/data/templates';
import { TOOLS } from '@/data/tools';

interface SearchEntry {
  href: string;
  title: string;
  subtitle: string;
  group: 'Narzędzia' | 'Wzory pism' | 'Poradnik';
}

const ALL_ENTRIES: SearchEntry[] = [
  ...TOOLS.map((t) => ({
    href: `/${t.slug}`,
    title: t.shortTitle,
    subtitle: `${t.category} • ${t.description}`,
    group: 'Narzędzia' as const,
  })),
  ...DOCUMENT_TEMPLATES.map((tpl) => ({
    href: `/wzory/${tpl.slug}`,
    title: tpl.shortTitle,
    subtitle: `Wzór dokumentu • ${tpl.description}`,
    group: 'Wzory pism' as const,
  })),
  ...BLOG_POSTS.map((post) => ({
    href: `/blog/${post.slug}`,
    title: post.title,
    subtitle: `Poradnik • ${post.category}`,
    group: 'Poradnik' as const,
  })),
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    const onCustomOpen = () => setOpen(true);

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('open-command-palette', onCustomOpen);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('open-command-palette', onCustomOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ALL_ENTRIES.slice(0, 10);
    return ALL_ENTRIES.filter(
      (entry) =>
        entry.title.toLowerCase().includes(q) ||
        entry.subtitle.toLowerCase().includes(q) ||
        entry.group.toLowerCase().includes(q)
    ).slice(0, 12);
  }, [query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const navigate = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (results.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % results.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = results[activeIndex];
      if (target) navigate(target.href);
    }
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Szybkie wyszukiwanie narzędzi"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#0A0F1C]/65 p-4 pt-16 backdrop-blur-sm sm:pt-24"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-3xl border border-line bg-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-line px-5 py-3.5">
          <Search className="h-5 w-5 shrink-0 text-accent-text" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder="Wpisz nazwę narzędzia, wzoru lub tematu (np. faktura, urlop, najem)..."
            className="w-full bg-transparent text-sm text-ink placeholder:text-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Zamknij wyszukiwarkę"
            className="rounded-lg p-1 text-muted transition duration-150 hover:bg-surface-muted hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-2">
          {results.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-muted">
              Brak wyników dla „{query}”. Spróbuj innego słowa kluczowego.
            </p>
          ) : (
            <ul className="space-y-1">
              {results.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <li key={item.href}>
                    <button
                      type="button"
                      onClick={() => navigate(item.href)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={`flex w-full items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 text-left transition duration-150 ${
                        isActive ? 'bg-accent-soft text-ink' : 'text-ink hover:bg-surface-muted/70'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition duration-150 ${
                            isActive
                              ? 'bg-gradient-to-br from-accent-from to-accent-to text-accent-ink'
                              : 'bg-surface-muted text-muted'
                          }`}
                        >
                          {item.group === 'Narzędzia' ? (
                            <Wrench className="h-4 w-4" />
                          ) : item.group === 'Wzory pism' ? (
                            <FileText className="h-4 w-4" />
                          ) : (
                            <BookOpen className="h-4 w-4" />
                          )}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold">{item.title}</p>
                          <p className="truncate text-xs text-muted">{item.subtitle}</p>
                        </div>
                      </div>
                      <ArrowRight
                        className={`h-4 w-4 shrink-0 transition duration-150 ${
                          isActive ? 'translate-x-0.5 text-accent-text' : 'text-muted opacity-40'
                        }`}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-line bg-surface-muted/60 px-5 py-2.5 text-[11px] text-muted">
          <span>Nawigacja: ↑ ↓ oraz Enter</span>
          <span>ESC aby zamknąć</span>
        </div>
      </div>
    </div>
  );
}
