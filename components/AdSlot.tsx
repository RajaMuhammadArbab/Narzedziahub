'use client';

import { useEffect, useRef } from 'react';
import { ADSENSE_PUBLISHER_ID } from '@/lib/config';
import { getCookieConsent } from './CookieBanner';

interface AdSlotProps {
  slotId?: string;
  label?: string;
  className?: string;
}

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

/**
 * Zarezerwowane miejsce na reklamę Google AdSense.
 * Dopóki ADSENSE_PUBLISHER_ID w lib/config.ts jest pusty lub użytkownik nie wyraził
 * zgody na reklamy, komponent nie ładuje żadnego zewnętrznego skryptu.
 */
export function AdSlot({ slotId = '', label = 'Miejsce na reklamę', className = '' }: AdSlotProps) {
  const pushed = useRef(false);
  const isConfigured = Boolean(ADSENSE_PUBLISHER_ID && slotId);

  useEffect(() => {
    if (!isConfigured || pushed.current) return;
    const consent = getCookieConsent();
    if (!consent?.advertising) return;

    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushed.current = true;
    } catch {
      // AdSense jeszcze nie załadowany
    }
  }, [isConfigured]);

  if (!isConfigured) {
    return (
      <aside
        aria-label="Zarezerwowane miejsce reklamowe"
        data-ad-slot={slotId || 'unconfigured'}
        className={`flex min-h-[96px] w-full items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-3 text-center text-xs text-slate-400 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-500 ${className}`}
      >
        <span>{label}</span>
      </aside>
    );
  }

  return (
    <aside
      aria-label="Reklama"
      className={`min-h-[100px] w-full overflow-hidden rounded-2xl ${className}`}
    >
      <ins
        className="adsbygoogle block"
        style={{ display: 'block' }}
        data-ad-client={ADSENSE_PUBLISHER_ID}
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
