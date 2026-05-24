'use client';

import { useState, useMemo } from 'react';
import { COURSES } from '@/data/courses';
import { useScores } from '@/hooks/useScores';
import FilterBar from '@/components/FilterBar';
import CourseCard from '@/components/CourseCard';
import CourseModal from '@/components/CourseModal';
import type { FilterType } from '@/types';

export default function Home() {
  const [filter, setFilter] = useState<FilterType>('all');
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const { scores, addScore, deleteScore, bestScore } = useScores();

  const filtered = useMemo(
    () => (filter === 'all' ? COURSES : COURSES.filter((c) => c.level === filter)),
    [filter],
  );

  const selectedCourse = selectedId !== null ? COURSES.find((c) => c.id === selectedId) ?? null : null;

  // Global stats
  const totalRounds = Object.values(scores).reduce((s, a) => s + (a?.length ?? 0), 0);
  const playedCount = COURSES.filter((c) => bestScore(c.id) !== null).length;
  const allBests = COURSES.map((c) => {
    const b = bestScore(c.id);
    return b !== null ? b - c.par : null;
  }).filter((v): v is number => v !== null);
  const overallBest = allBests.length ? Math.min(...allBests) : null;

  return (
    <>
      {/* Header */}
      <header
        className="text-white px-6 py-9 text-center"
        style={{ background: 'linear-gradient(135deg, #0a2e1a 0%, #0d6b38 55%, #11a850 100%)' }}
      >
        <h1 className="text-3xl font-extrabold tracking-tight mb-1">
          🥏 Keski-Suomen Frisbeegolf-radat
        </h1>
        <p className="opacity-85 text-sm">Vaikeimmasta helpompaan — kirjaa omat tuloksesi</p>

        {/* Stats chips */}
        <div className="flex flex-wrap justify-center gap-2 mt-4">
          <Chip>🏃 {playedCount} / {COURSES.length} rataa pelattu</Chip>
          <Chip>📋 {totalRounds} kierrosta yhteensä</Chip>
          {overallBest !== null ? (
            <Chip>🏅 Paras: {overallBest > 0 ? '+' : ''}{overallBest === 0 ? 'E' : overallBest}</Chip>
          ) : (
            <Chip>🎯 Ei vielä tuloksia – aloita pelaaminen!</Chip>
          )}
        </div>
      </header>

      {/* Controls */}
      <div className="max-w-5xl mx-auto px-5 mt-6 mb-1">
        <FilterBar current={filter} onChange={setFilter} />
      </div>

      {/* Course grid */}
      <main className="max-w-5xl mx-auto px-5 py-5 pb-16">
        {filtered.length === 0 ? (
          <p className="text-center text-gray-400 py-16">Ei ratoja valitulla suodattimella.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((course, i) => (
              <CourseCard
                key={course.id}
                course={course}
                rank={i + 1}
                best={bestScore(course.id)}
                onClick={() => setSelectedId(course.id)}
              />
            ))}
          </div>
        )}
      </main>

      {/* Modal */}
      {selectedCourse && (
        <CourseModal
          course={selectedCourse}
          courseScores={scores[selectedCourse.id] ?? []}
          onAddScore={(throws, date) => addScore(selectedCourse.id, throws, date)}
          onDeleteScore={(id) => deleteScore(selectedCourse.id, id)}
          onClose={() => setSelectedId(null)}
        />
      )}
    </>
  );
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="bg-white/20 border border-white/30 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
      {children}
    </span>
  );
}
