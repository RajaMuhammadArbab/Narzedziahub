const RECENT_KEY = 'recent_tools_v1';
const MAX_RECENT = 4;

export function recordRecentTool(slug: string) {
  if (typeof window === 'undefined' || !slug) return;
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    const list: string[] = raw ? (JSON.parse(raw) as string[]) : [];
    const updated = [slug, ...list.filter((item) => item !== slug)].slice(0, MAX_RECENT);
    localStorage.setItem(RECENT_KEY, JSON.stringify(updated));
  } catch {
    // Ignoruj brak dostępu do localStorage
  }
}

export function getRecentToolSlugs(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}
