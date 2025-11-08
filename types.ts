
export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface QuizData {
  quiz: QuizQuestion[];
}

export interface LeaderboardEntry {
  name: string;
  score: number;
  topic: string;
}

export enum Screen {
  GENERATOR,
  PLAYER,
  RESULTS,
  LEADERBOARD,
}
