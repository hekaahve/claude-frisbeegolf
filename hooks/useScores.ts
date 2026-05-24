'use client';

import { useState, useEffect } from 'react';
import type { ScoresMap } from '@/types';

const STORAGE_KEY = 'keski_fris_scores';

export function useScores() {
  const [scores, setScores] = useState<ScoresMap>({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setScores(JSON.parse(raw));
    } catch {
      // localStorage unavailable or corrupt — start fresh
    }
  }, []);

  function persist(next: ScoresMap) {
    setScores(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {}
  }

  function addScore(courseId: number, throws: number, date: string) {
    const entry = { id: Date.now().toString(36), throws, date };
    persist({
      ...scores,
      [courseId]: [...(scores[courseId] ?? []), entry],
    });
  }

  function deleteScore(courseId: number, scoreId: string) {
    persist({
      ...scores,
      [courseId]: (scores[courseId] ?? []).filter((e) => e.id !== scoreId),
    });
  }

  function bestScore(courseId: number): number | null {
    const arr = scores[courseId];
    if (!arr?.length) return null;
    return Math.min(...arr.map((e) => e.throws));
  }

  return { scores, addScore, deleteScore, bestScore };
}
