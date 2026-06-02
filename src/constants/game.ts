import { GameState } from '../types/game';

export const POINTS_WIN = 100;
export const TIME_LIMIT = 40;
export const STORAGE_KEY = '@piramide_game_state';

export const ACIERTO_POINTS: Record<number, number> = {
  1: 10,
  2: 15,
  3: 20,
  4: 25,
  5: 35,
};

export const ROBO_POINTS: Record<number, number> = {
  1: 5,
  2: 10,
  3: 15,
  4: 20,
};

export const initialGameState: GameState = {
  teamA: 'Bereanos',
  teamB: 'Macabeos',
  scoreA: 0,
  scoreB: 0,
  turn: 'A',
  phase: 'presentation',
  frozenA: false,
  frozenB: false,
  usedQuestionIds: [],
  selectedLevel: null,
  activeQuestion: null,
  activeCastigo: null,
  isRoboAttempt: false,
  isGoldenRobo: false,
  selectedOptionIndex: null,
  isAnswerCorrect: null,
  currentResponder: 'A',
  message: '',
  completedLevelsA: [],
  completedLevelsB: [],
};
