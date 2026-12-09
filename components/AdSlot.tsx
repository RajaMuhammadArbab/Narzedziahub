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
 * Dopóki ADSENSE_PUBLISHER_ID lub slotId w lib/config.ts są puste, komponent nie renderuje
 * żadnego elementu w DOM (zero pustych odstępów). Skrypty ładują się wyłącznie po zgodzie RODO.
 */
export function AdSlot({ slotId = '', className = '' }: AdSlotProps) {
  const pushed = useRef(false);
  const isConfigured = Boolean(ADSENSE_PUBLISHER_ID.trim() && slotId.trim());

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
    return null;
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
