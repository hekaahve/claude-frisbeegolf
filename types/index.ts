export type Level = 'beginner' | 'inter' | 'advanced' | 'pro';

export interface Course {
  id: number;
  name: string;
  city: string;
  holes: number;
  par: number;
  difficulty: number;
  length: number;
  level: Level;
  tags: string[];
  desc: string;
}

export interface ScoreEntry {
  id: string;
  throws: number;
  date: string;
}

export type ScoresMap = Record<number, ScoreEntry[]>;
export type FilterType = 'all' | Level;
