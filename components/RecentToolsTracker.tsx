'use client';

import { useEffect } from 'react';
import { recordRecentTool } from '@/lib/recent-tools';

export function RecentToolsTracker({ slug }: { slug: string }) {
  useEffect(() => {
    recordRecentTool(slug);
  }, [slug]);

  return null;
}
