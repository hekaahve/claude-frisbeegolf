export type Level = 'beginner' | 'inter' | 'advanced' | 'pro';

export function diffColor(d: number): string {
  if (d >= 80) return '#e5003c';
  if (d >= 65) return '#f4633a';
  if (d >= 48) return '#f7b731';
  return '#11c26d';
}

export function diffLabel(d: number): string {
  if (d >= 80) return 'Erittäin vaikea';
  if (d >= 65) return 'Haastava';
  if (d >= 48) return 'Kohtalainen';
  return 'Helppo';
}

export const LEVEL_META: Record<
  string,
  { label: string; badgeBg: string; badgeText: string }
> = {
  beginner: { label: '🌱 Aloittelijalle',   badgeBg: '#10b981', badgeText: '#ffffff' },
  inter:    { label: '⭐ Harrastajalle',    badgeBg: '#f59e0b', badgeText: '#000000' },
  advanced: { label: '🔥 Edistyneelle',    badgeBg: '#f97316', badgeText: '#ffffff' },
  pro:      { label: '🏆 Ammattilaiselle', badgeBg: '#ef4444', badgeText: '#ffffff' },
};

export function formatDiff(diff: number): string {
  if (diff < 0) return String(diff);
  if (diff === 0) return 'E';
  return `+${diff}`;
}
