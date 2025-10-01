// FIX: Import `ReactElement` to resolve JSX type errors in this file.
import type { ReactElement } from 'react';

export interface QuizQuestion {
  question: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
}

export interface Topic {
  name: string;
  description: string;
  // FIX: Use the imported `ReactElement` type instead of the global `JSX.Element`.
  icon: ReactElement;
  explanationContent: string;
  quizContent: QuizQuestion[];
}

export type View = 'topicSelector' | 'explanation' | 'quiz' | 'problemSolver';

export interface ViewState {
    view: View;
    topic: Topic | null;
}
