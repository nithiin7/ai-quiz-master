
import { LeaderboardEntry } from './types';

export const SUGGESTED_TOPICS: string[] = [
  'History of AI',
  'Python Basics',
  'World Capitals',
  'React Hooks',
  'The Solar System',
  'Famous Inventions'
];

export const MOCK_LEADERBOARD: LeaderboardEntry[] = [
  { name: 'Alice', score: 5, topic: 'History of AI' },
  { name: 'Bob', score: 5, topic: 'Python Basics' },
  { name: 'Charlie', score: 4, topic: 'World Capitals' },
  { name: 'Diana', score: 4, topic: 'React Hooks' },
  { name: 'Eve', score: 3, topic: 'The Solar System' },
];

export const QUIZ_TIMER_DURATION = 20; // seconds
