import { Question } from '../data/questions';

export type Team = 'A' | 'B';

export type Phase =
  | 'presentation'
  | 'intro'
  | 'instructions'
  | 'config'
  | 'board'
  | 'cima_castigo'
  | 'question'
  | 'result'
  | 'cima_venganza'
  | 'victory';

export type Castigo = 'sable' | 'hielo' | 'iman';

export type Venganza = 'puntos' | 'hielo';

export interface GameState {
  teamA: string;
  teamB: string;
  scoreA: number;
  scoreB: number;
  turn: Team;
  phase: Phase;
  frozenA: boolean;
  frozenB: boolean;
  usedQuestionIds: number[];
  selectedLevel: number | null;
  activeQuestion: Question | null;
  activeCastigo: Castigo | null;
  isRoboAttempt: boolean;
  isGoldenRobo: boolean;
  selectedOptionIndex: number | null;
  isAnswerCorrect: boolean | null;
  currentResponder: Team;
  message: string;
  completedLevelsA: number[];
  completedLevelsB: number[];
}
