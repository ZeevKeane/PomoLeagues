export interface Participant {
  id: string;
  username: string;
  timeSeconds: number;
  questionsSolved: number;
  totalQuestions: number;
  points: number;
}

// Sorted by points desc; time (lower is better) used as tiebreaker
export const LEAGUE_PARTICIPANTS: Participant[] = [
  { id: '1', username: 'AlgebraAce',   timeSeconds: 312, questionsSolved: 20, totalQuestions: 20, points: 980 },
  { id: '2', username: 'MathWizard',   timeSeconds: 278, questionsSolved: 19, totalQuestions: 20, points: 940 },
  { id: '3', username: 'PrimeHunter',  timeSeconds: 445, questionsSolved: 19, totalQuestions: 20, points: 900 },
  { id: '4', username: 'CalcKing',     timeSeconds: 390, questionsSolved: 18, totalQuestions: 20, points: 850 },
  { id: '5', username: 'SquareRoot7',  timeSeconds: 501, questionsSolved: 17, totalQuestions: 20, points: 790 },
  { id: '6', username: 'FractalMind',  timeSeconds: 523, questionsSolved: 16, totalQuestions: 20, points: 720 },
  { id: '7', username: 'LogarithmLee', timeSeconds: 610, questionsSolved: 14, totalQuestions: 20, points: 640 },
  { id: '8', username: 'VectorViper',  timeSeconds: 720, questionsSolved: 12, totalQuestions: 20, points: 540 },
];
