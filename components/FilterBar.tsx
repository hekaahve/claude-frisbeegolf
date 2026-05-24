'use client';

import type { FilterType } from '@/types';

const FILTERS: { value: FilterType; label: string }[] = [
  { value: 'all',      label: 'Kaikki radat' },
  { value: 'beginner', label: '🌱 Aloittelija' },
  { value: 'inter',    label: '⭐ Harrastaja' },
  { value: 'advanced', label: '🔥 Edistynyt' },
  { value: 'pro',      label: '🏆 Ammattilainen' },
];

interface Props {
  current: FilterType;
  onChange: (f: FilterType) => void;
}

export default function FilterBar({ current, onChange }: Props) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Suodata:</span>
      {FILTERS.map((f) => (
        <button
          key={f.value}
          onClick={() => onChange(f.value)}
          className={`btn-filter px-4 py-1.5 rounded-full border-2 text-sm font-semibold${current === f.value ? ' active' : ''}`}
          style={{
            borderColor: current === f.value ? '#11a850' : '#444',
            color: current === f.value ? '#fff' : '#ccc',
            background: current === f.value ? '#11a850' : 'transparent',
          }}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
