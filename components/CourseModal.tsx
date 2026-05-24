'use client';

import { useEffect, useRef, useState } from 'react';
import type { Course, ScoreEntry } from '@/types';
import { diffColor, diffLabel, LEVEL_META, formatDiff } from '@/lib/difficulty';

interface Props {
  course: Course;
  courseScores: ScoreEntry[];
  onAddScore: (throws: number, date: string) => void;
  onDeleteScore: (id: string) => void;
  onClose: () => void;
}

export default function CourseModal({
  course,
  courseScores,
  onAddScore,
  onDeleteScore,
  onClose,
}: Props) {
  const col = diffColor(course.difficulty);
  const lv  = LEVEL_META[course.level];

  const [throws, setThrows] = useState('');
  const [date, setDate]     = useState(new Date().toISOString().slice(0, 10));
  const [err, setErr]       = useState(false);
  const throwsRef           = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function onKey(e: KeyboardEvent) { if (e.key === 'Escape') onClose(); }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  function handleSave() {
    const n = parseInt(throws, 10);
    if (!n || n < 1 || n > 999) {
      setErr(true);
      throwsRef.current?.focus();
      setTimeout(() => setErr(false), 1200);
      return;
    }
    onAddScore(n, date);
    setThrows('');
  }

  const sorted = [...courseScores].sort((a, b) => b.date.localeCompare(a.date));
  const best   = courseScores.length ? Math.min(...courseScores.map((e) => e.throws)) : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
      style={{ background: 'rgba(0,0,0,0.7)' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-2xl shadow-2xl border border-white/10"
        style={{ background: '#1e1e2e', animation: 'modalPop .18s ease' }}
      >
        {/* Header */}
        <div
          className="sticky top-0 z-10 text-white px-6 py-5 rounded-t-2xl"
          style={{ background: `linear-gradient(135deg, ${col}dd, ${col})` }}
        >
          <button
            onClick={onClose}
            className="float-right w-8 h-8 rounded-full bg-black/20 hover:bg-black/40 transition-colors text-white text-sm leading-8 text-center"
            aria-label="Sulje"
          >
            ✕
          </button>
          <p className="text-xs opacity-85 mb-1">{lv.label}</p>
          <h2 className="text-2xl font-bold">{course.name}</h2>
          <p className="text-sm opacity-90 mt-1">
            📍 {course.city} &nbsp;·&nbsp; Vaikeus {course.difficulty}/100 — {diffLabel(course.difficulty)}
          </p>
        </div>

        <div className="px-6 py-5 space-y-5">
          {/* Info grid */}
          <div className="grid grid-cols-2 gap-3">
            <InfoBox label="Väylät" value={`${course.holes} kpl`} />
            <InfoBox label="Par"    value={course.par} />
            <InfoBox label="Pituus" value={`${course.length.toLocaleString('fi-FI')} m`} />
            <InfoBox label="Taso">
              <span
                className="inline-block mt-1 px-3 py-0.5 rounded-full text-xs font-bold"
                style={{ background: lv.badgeBg, color: lv.badgeText }}
              >
                {lv.label}
              </span>
            </InfoBox>
          </div>

          {/* Description */}
          <div
            className="px-4 py-3 rounded-r-xl text-sm leading-relaxed text-gray-300"
            style={{ borderLeft: `4px solid ${col}`, background: '#0d0d1a' }}
            dangerouslySetInnerHTML={{ __html: course.desc }}
          />

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {course.tags.map((t) => (
              <span
                key={t}
                className="text-xs font-semibold px-3 py-1 rounded-full text-white"
                style={{ background: `${col}33`, border: `1px solid ${col}66` }}
              >
                {t}
              </span>
            ))}
          </div>

          {/* Score section */}
          <div className="border-t border-white/10 pt-5">
            <h3 className="font-bold mb-3" style={{ color: col }}>📝 Kirjaa tulos</h3>

            <div className="flex flex-wrap gap-2 mb-4">
              <input
                ref={throwsRef}
                type="number"
                value={throws}
                onChange={(e) => setThrows(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') handleSave(); }}
                placeholder={`Heitot (esim. ${course.par + 3})`}
                min={1}
                max={999}
                className="flex-1 min-w-32 px-4 py-2.5 rounded-xl text-sm outline-none transition-colors text-white placeholder-gray-500"
                style={{
                  background: '#0d0d1a',
                  border: `2px solid ${err ? '#ef4444' : '#333355'}`,
                }}
                onFocus={(e) => (e.currentTarget.style.borderColor = col)}
                onBlur={(e)  => (e.currentTarget.style.borderColor = err ? '#ef4444' : '#333355')}
              />
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="px-4 py-2.5 rounded-xl text-sm outline-none text-white"
                style={{ background: '#0d0d1a', border: '2px solid #333355' }}
              />
              <button
                onClick={handleSave}
                className="font-bold px-5 py-2.5 rounded-xl text-sm text-white transition-all hover:opacity-90 hover:scale-105 whitespace-nowrap"
                style={{ background: `linear-gradient(135deg, ${col}cc, ${col})` }}
              >
                Tallenna
              </button>
            </div>

            {/* Score history */}
            {sorted.length === 0 ? (
              <p className="text-center text-gray-500 text-sm py-3">
                Ei vielä tallennettuja tuloksia tälle radalle.
              </p>
            ) : (
              <>
                <div className="flex items-center gap-3 text-sm mb-3">
                  <span className="font-semibold text-white">{sorted.length} kierrosta</span>
                  {best !== null && (
                    <span className="text-xs font-bold" style={{ color: '#10b981' }}>
                      🏅 Ennätys: {best} ({formatDiff(best - course.par)})
                    </span>
                  )}
                </div>
                <div className="flex flex-col gap-2">
                  {sorted.map((entry) => {
                    const d = entry.throws - course.par;
                    const [bg, fg] =
                      d < 0  ? ['#10b98125', '#10b981'] :
                      d === 0 ? ['#ffffff15', '#aaaaaa'] :
                               ['#ef444425', '#ef4444'];
                    return (
                      <div
                        key={entry.id}
                        className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm"
                        style={{ background: '#0d0d1a' }}
                      >
                        <span className="text-gray-500 min-w-24">{entry.date}</span>
                        <span className="font-bold flex-1 text-white">{entry.throws} heittoa</span>
                        <span
                          className="px-2 py-0.5 rounded-lg text-xs font-bold"
                          style={{ background: bg, color: fg }}
                        >
                          {formatDiff(d)}
                        </span>
                        <button
                          onClick={() => onDeleteScore(entry.id)}
                          className="text-gray-600 hover:text-red-400 transition-colors ml-1"
                          aria-label="Poista"
                        >
                          🗑
                        </button>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoBox({
  label,
  value,
  children,
}: {
  label: string;
  value?: string | number;
  children?: React.ReactNode;
}) {
  return (
    <div className="rounded-xl px-4 py-3" style={{ background: '#0d0d1a' }}>
      <p className="text-xs text-gray-500 uppercase tracking-wider">{label}</p>
      {children ?? <p className="font-bold mt-0.5 text-white">{value}</p>}
    </div>
  );
}
