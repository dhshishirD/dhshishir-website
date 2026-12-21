export type ChapterId = "1" | "2" | "3";

export interface McqQuestion {
  id: string;
  q: string;
  opts: [string, string, string, string];
  ans: number; // 0-3
  exp: string;
  tag?: string;
}

export interface CqQuestion {
  id: string;
  title: string;
  stem: string;
  parts: {
    ka: string;
    kha: string;
    ga: string;
    gha: string;
  };
  answers: {
    ka: string;
    kha: string;
    ga: string;
    gha: string;
  };
}

export interface GlossaryItem {
  en: string;
  bn: string;
  simple: string;
  pc: string;
  prod: string;
}

export interface ChapterProgress {
  bestCtuScore: number;
  ctuTotal: number;
  solvedCqs: string[];
}

export type AllProgress = Record<ChapterId, ChapterProgress>;
