import {
  AlignLeft,
  Briefcase,
  CalendarClock,
  CalendarDays,
  CalendarHeart,
  FileSignature,
  FileSpreadsheet,
  FileText,
  FileUser,
  Fuel,
  Palmtree,
  Percent,
  Sun,
  Timer,
  Wrench,
} from 'lucide-react';

const ICON_MAP = {
  FileSpreadsheet,
  FileUser,
  FileSignature,
  Palmtree,
  CalendarClock,
  Briefcase,
  CalendarDays,
  Timer,
  CalendarHeart,
  Sun,
  Percent,
  Fuel,
  AlignLeft,
  FileText,
} as const;

export function ToolIcon({ name, className = 'h-5 w-5' }: { name: string; className?: string }) {
  const Icon = ICON_MAP[name as keyof typeof ICON_MAP] ?? Wrench;
  return <Icon className={className} aria-hidden="true" />;
}
