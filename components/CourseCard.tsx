'use client';

import type { Course } from '@/types';
import { diffColor, diffLabel, LEVEL_META } from '@/lib/difficulty';

interface Props {
  course: Course;
  rank: number;
  best: number | null;
  onClick: () => void;
}

export default function CourseCard({ course, rank, best, onClick }: Props) {
  const col  = diffColor(course.difficulty);
  const lv   = LEVEL_META[course.level];
  const diff = best !== null ? best - course.par : null;

  return (
    <article
      onClick={onClick}
      className="rounded-2xl overflow-hidden shadow-md border border-white/10 cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
      style={{ background: '#1e1e2e' }}
    >
      {/* Coloured header */}
      <div
        className="relative p-5 text-white"
        style={{ background: `linear-gradient(135deg, ${col}cc, ${col})` }}
      >
        <span className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm bg-black/20">
          {rank}
        </span>
        <p className="text-xs opacity-85 mb-1">{lv.label}</p>
        <h2 className="text-lg font-bold leading-tight">{course.name}</h2>
        <p className="text-sm opacity-90 mt-0.5">📍 {course.city}</p>
      </div>

      {/* Body */}
      <div className="p-5">
        {/* Difficulty bar */}
        <div className="mb-3">
          <div className="flex justify-between text-xs text-gray-400 mb-1">
            <span>Vaikeus — {diffLabel(course.difficulty)}</span>
            <span className="font-semibold text-white">{course.difficulty}/100</span>
          </div>
          <div className="h-2 rounded-full overflow-hidden" style={{ background: '#0d0d1a' }}>
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${course.difficulty}%`, background: col }}
            />
          </div>
        </div>

        {/* Level badge */}
        <span
          className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold mt-1"
          style={{ background: lv.badgeBg, color: lv.badgeText }}
        >
          {lv.label}
        </span>

        {/* Stats */}
        <div className="flex gap-5 text-sm text-gray-400 mt-4">
          <Stat label="väylää" value={course.holes} />
          <Stat label="par"    value={course.par} />
          <Stat label="pituus" value={`${(course.length / 1000).toFixed(1)} km`} />
        </div>

        {/* Personal best */}
        {best !== null && diff !== null && (
          <div
            className="mt-4 flex items-center gap-2 text-xs font-bold px-3 py-2 rounded-lg"
            style={{ background: '#10b98120', color: '#10b981' }}
          >
            🏅 Oma ennätys: {best} heittoa
            <span>({diff > 0 ? '+' : ''}{diff === 0 ? 'E' : diff})</span>
          </div>
        )}
      </div>
    </article>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="flex flex-col">
      <span className="font-bold text-white text-base">{value}</span>
      <span className="text-gray-400">{label}</span>
    </div>
  );
}
