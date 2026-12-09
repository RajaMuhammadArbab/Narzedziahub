'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Cookie, Settings2, X } from 'lucide-react';
import { ADSENSE_PUBLISHER_ID, GA_MEASUREMENT_ID } from '@/lib/config';

export interface CookiePreferences {
  necessary: true;
  analytics: boolean;
  advertising: boolean;
  updatedAt: string;
}

const STORAGE_KEY = 'cookie_consent_v1';

export function getCookieConsent(): CookiePreferences | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CookiePreferences;
    if (typeof parsed.analytics !== 'boolean' || typeof parsed.advertising !== 'boolean') {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function loadConsentScripts(prefs: CookiePreferences) {
  if (typeof document === 'undefined') return;

  if (prefs.analytics && GA_MEASUREMENT_ID && !document.getElementById('ga-script')) {
    const script = document.createElement('script');
    script.id = 'ga-script';
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
    document.head.appendChild(script);

    const inline = document.createElement('script');
    inline.id = 'ga-inline';
    inline.textContent = `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${GA_MEASUREMENT_ID}', { anonymize_ip: true });`;
    document.head.appendChild(inline);
  }

  if (prefs.advertising && ADSENSE_PUBLISHER_ID && !document.getElementById('adsense-script')) {
    const adScript = document.createElement('script');
    adScript.id = 'adsense-script';
    adScript.async = true;
    adScript.crossOrigin = 'anonymous';
    adScript.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(ADSENSE_PUBLISHER_ID)}`;
    document.head.appendChild(adScript);
  }
}

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [advertising, setAdvertising] = useState(false);

  useEffect(() => {
    const saved = getCookieConsent();
    if (!saved) {
      setVisible(true);
    } else {
      setAnalytics(saved.analytics);
      setAdvertising(saved.advertising);
      loadConsentScripts(saved);
    }

    const handleOpen = () => {
      const current = getCookieConsent();
      if (current) {
        setAnalytics(current.analytics);
        setAdvertising(current.advertising);
      }
      setShowSettings(true);
      setVisible(true);
    };

    window.addEventListener('open-cookie-settings', handleOpen);
    return () => window.removeEventListener('open-cookie-settings', handleOpen);
  }, []);

  const savePreferences = (nextAnalytics: boolean, nextAdvertising: boolean) => {
    const prefs: CookiePreferences = {
      necessary: true,
      analytics: nextAnalytics,
      advertising: nextAdvertising,
      updatedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignoruj błędy localStorage
    }
    setAnalytics(nextAnalytics);
    setAdvertising(nextAdvertising);
    setVisible(false);
    setShowSettings(false);
    loadConsentScripts(prefs);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal={showSettings}
      aria-labelledby="cookie-banner-title"
      className="fixed inset-x-0 bottom-0 z-50 p-4 sm:p-6"
    >
      <div className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-5 shadow-xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400">
              <Cookie className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2
                id="cookie-banner-title"
                className="font-heading text-base font-bold text-slate-900 dark:text-white"
              >
                Szanujemy Twoją prywatność (RODO i cookies)
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Używamy niezbędnej pamięci lokalnej (np. do zapamiętania motywu jasnego/ciemnego).
                Opcjonalne pliki cookies analityczne i reklamowe uruchamiamy wyłącznie po Twojej
                zgodzie. Więcej informacji znajdziesz w{' '}
                <Link
                  href="/polityka-cookies"
                  className="font-medium text-indigo-600 underline hover:text-indigo-500 dark:text-indigo-400"
                >
                  Polityce cookies
                </Link>
                .
              </p>
            </div>
          </div>

          {showSettings && (
            <button
              type="button"
              onClick={() => setVisible(false)}
              aria-label="Zamknij ustawienia cookies"
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {showSettings && (
          <div className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  Niezbędne (zawsze aktywne)
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Zapamiętanie trybu ciemnego oraz Twoich decyzji dotyczących zgody.
                </p>
              </div>
              <span className="rounded-lg bg-emerald-100 px-2.5 py-1 text-xs font-medium text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                Aktywne
              </span>
            </div>

            <label className="flex cursor-pointer items-center justify-between gap-4 border-t border-slate-200 pt-3 dark:border-slate-800">
              <div>
                <span className="block text-sm font-semibold text-slate-900 dark:text-white">
                  Analityczne
                </span>
                <span className="block text-xs text-slate-500 dark:text-slate-400">
                  Pomagają zrozumieć, które narzędzia są najchętniej wybierane (anonimowe statystyki).
                </span>
              </div>
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between gap-4 border-t border-slate-200 pt-3 dark:border-slate-800">
              <div>
                <span className="block text-sm font-semibold text-slate-900 dark:text-white">
                  Reklamowe
                </span>
                <span className="block text-xs text-slate-500 dark:text-slate-400">
                  Pozwalają na wyświetlanie reklam wspierających bezpłatne działanie serwisu.
                </span>
              </div>
              <input
                type="checkbox"
                checked={advertising}
                onChange={(e) => setAdvertising(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
            </label>
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center justify-end gap-2.5">
          {!showSettings ? (
            <button
              type="button"
              onClick={() => setShowSettings(true)}
              className="btn-secondary"
            >
              <Settings2 className="h-4 w-4" aria-hidden="true" />
              Ustawienia
            </button>
          ) : (
            <button
              type="button"
              onClick={() => savePreferences(analytics, advertising)}
              className="btn-secondary"
            >
              Zapisz wybrane
            </button>
          )}
          <button
            type="button"
            onClick={() => savePreferences(false, false)}
            className="btn-secondary"
          >
            Odrzucam opcjonalne
          </button>
          <button
            type="button"
            onClick={() => savePreferences(true, true)}
            className="btn-primary"
          >
            Akceptuję wszystkie
          </button>
        </div>
      </div>
    </div>
  );
}
