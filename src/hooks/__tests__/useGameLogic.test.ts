import { describe, expect, it } from '@jest/globals';
import { initialGameState } from '../../constants/game';
import { questions } from '../../data/questions';
import { GameState } from '../../types/game';
import {
  applyVenganza,
  nextTurn,
  processAnswer,
  revancha,
  selectCastigo,
  selectLevel,
} from '../useGameLogic';

function buildState(overrides: Partial<GameState> = {}): GameState {
  return {
    ...initialGameState,
    phase: 'board',
    ...overrides,
  };
}

describe('useGameLogic pure rules', () => {
  describe('selectLevel', () => {
    it('selects a standard-level question and starts timer', () => {
      const result = selectLevel(buildState(), 1);

      expect(result.errorMessage).toBeUndefined();
      expect(result.shouldStartTimer).toBe(true);
      expect(result.nextState?.phase).toBe('question');
      expect(result.nextState?.selectedLevel).toBe(1);
      expect(result.nextState?.activeQuestion?.level).toBe(1);
      expect(result.nextState?.usedQuestionIds).toHaveLength(1);
    });

    it('selects level 5 question without starting timer until castigo is selected', () => {
      const result = selectLevel(buildState(), 5);

      expect(result.errorMessage).toBeUndefined();
      expect(result.shouldStartTimer).toBe(false);
      expect(result.nextState?.phase).toBe('cima_castigo');
      expect(result.nextState?.selectedLevel).toBe(5);
      expect(result.nextState?.activeQuestion?.level).toBe(5);
    });

    it('blocks level selection if current team already completed it', () => {
      const result = selectLevel(
        buildState({ turn: 'A', completedLevelsA: [1, 2], completedLevelsB: [] }),
        1
      );

      expect(result.errorMessage).toBeDefined();
      expect(result.errorMessage?.toLowerCase()).toContain('ya completó');
      expect(result.shouldStartTimer).toBe(false);
    });

    it('allows level selection for a different team that did not complete it', () => {
      const result = selectLevel(
        buildState({ turn: 'B', completedLevelsA: [1, 2], completedLevelsB: [] }),
        1
      );

      expect(result.errorMessage).toBeUndefined();
      expect(result.shouldStartTimer).toBe(true);
      expect(result.nextState?.selectedLevel).toBe(1);
    });

    it('always allows level 5 regardless of completion', () => {
      const result = selectLevel(
        buildState({ turn: 'A', completedLevelsA: [5], completedLevelsB: [] }),
        5
      );

      expect(result.errorMessage).toBeUndefined();
      expect(result.shouldStartTimer).toBe(false);
      expect(result.nextState?.phase).toBe('cima_castigo');
    });
  });

  describe('selectCastigo', () => {
    it('sets castigo and moves to question phase', () => {
      expect(selectCastigo('iman')).toEqual({
        activeCastigo: 'iman',
        phase: 'question',
        selectedOptionIndex: null,
        isAnswerCorrect: null,
      });
    });
  });

  describe('processAnswer for levels 1-4', () => {
    const levelOneQuestion = questions.find((question) => question.level === 1)!;

    it('adds full points when attacker answers correctly', () => {
      const result = processAnswer(
        buildState({
          phase: 'question',
          selectedLevel: 1,
          activeQuestion: levelOneQuestion,
          turn: 'A',
          currentResponder: 'A',
        }),
        levelOneQuestion.correctIndex
      );

      expect(result?.shouldStartTimer).toBe(false);
      expect(result?.nextState.scoreA).toBe(10);
      expect(result?.nextState.scoreB).toBe(0);
      expect(result?.nextState.phase).toBe('result');
      expect(result?.nextState.isAnswerCorrect).toBe(true);
    });

    it('enables robbery when attacker answers incorrectly', () => {
      const wrongOption = (levelOneQuestion.correctIndex + 1) % 4;
      const result = processAnswer(
        buildState({
          phase: 'question',
          selectedLevel: 1,
          activeQuestion: levelOneQuestion,
          turn: 'A',
          currentResponder: 'A',
        }),
        wrongOption
      );

      expect(result?.shouldStartTimer).toBe(true);
      expect(result?.nextState.phase).toBe('question');
      expect(result?.nextState.isRoboAttempt).toBe(true);
      expect(result?.nextState.selectedOptionIndex).toBeNull();
      expect(result?.nextState.isAnswerCorrect).toBeNull();
      expect(result?.nextState.currentResponder).toBe('B');
      expect(result?.nextState.scoreA).toBe(0);
      expect(result?.nextState.scoreB).toBe(0);
    });

    it('adds robbery points to defender when robbery succeeds', () => {
      const result = processAnswer(
        buildState({
          phase: 'question',
          selectedLevel: 1,
          activeQuestion: levelOneQuestion,
          turn: 'A',
          currentResponder: 'B',
          isRoboAttempt: true,
        }),
        levelOneQuestion.correctIndex
      );

      expect(result?.shouldStartTimer).toBe(false);
      expect(result?.nextState.scoreA).toBe(0);
      expect(result?.nextState.scoreB).toBe(5);
      expect(result?.nextState.isRoboAttempt).toBe(false);
      expect(result?.nextState.phase).toBe('result');
    });

    it('does not add points when robbery fails', () => {
      const wrongOption = (levelOneQuestion.correctIndex + 1) % 4;
      const result = processAnswer(
        buildState({
          phase: 'question',
          selectedLevel: 1,
          activeQuestion: levelOneQuestion,
          turn: 'A',
          currentResponder: 'B',
          isRoboAttempt: true,
        }),
        wrongOption
      );

      expect(result?.nextState.scoreA).toBe(0);
      expect(result?.nextState.scoreB).toBe(0);
      expect(result?.nextState.isRoboAttempt).toBe(false);
      expect(result?.nextState.phase).toBe('result');
    });

    it('marks level as completed for attacking team on correct answer', () => {
      const result = processAnswer(
        buildState({
          phase: 'question',
          selectedLevel: 1,
          activeQuestion: levelOneQuestion,
          turn: 'A',
          currentResponder: 'A',
        }),
        levelOneQuestion.correctIndex
      );

      expect(result?.nextState.completedLevelsA).toEqual([1]);
      expect(result?.nextState.completedLevelsB).toEqual([]);
    });

    it('marks level as completed for defending team on successful robbery', () => {
      const result = processAnswer(
        buildState({
          phase: 'question',
          selectedLevel: 1,
          activeQuestion: levelOneQuestion,
          turn: 'A',
          currentResponder: 'B',
          isRoboAttempt: true,
        }),
        levelOneQuestion.correctIndex
      );

      expect(result?.nextState.completedLevelsA).toEqual([]);
      expect(result?.nextState.completedLevelsB).toEqual([1]);
    });

    it('does not mark level as completed when answer is wrong', () => {
      const wrongOption = (levelOneQuestion.correctIndex + 1) % 4;
      const result = processAnswer(
        buildState({
          phase: 'question',
          selectedLevel: 1,
          activeQuestion: levelOneQuestion,
          turn: 'A',
          currentResponder: 'A',
        }),
        wrongOption
      );

      expect(result?.nextState.completedLevelsA).toEqual([]);
      expect(result?.nextState.completedLevelsB).toEqual([]);
    });

    it('preserves existing completed levels when adding new ones', () => {
      const result = processAnswer(
        buildState({
          phase: 'question',
          selectedLevel: 2,
          activeQuestion: questions.find((q) => q.level === 2)!,
          turn: 'A',
          currentResponder: 'A',
          completedLevelsA: [1],
          completedLevelsB: [],
        }),
        questions.find((q) => q.level === 2)!.correctIndex
      );

      expect(result?.nextState.completedLevelsA).toEqual([1, 2]);
    });
  });

  describe('processAnswer for level 5', () => {
    const levelFiveQuestion = questions.find((question) => question.level === 5)!;

    it('adds 35 points when attacker answers correctly in cima', () => {
      const result = processAnswer(
        buildState({
          phase: 'question',
          selectedLevel: 5,
          activeQuestion: levelFiveQuestion,
          activeCastigo: 'sable',
          turn: 'A',
          currentResponder: 'A',
        }),
        levelFiveQuestion.correctIndex
      );

      expect(result?.nextState.scoreA).toBe(35);
      expect(result?.nextState.phase).toBe('result');
      expect(result?.nextState.isAnswerCorrect).toBe(true);
    });

    it('deducts 20 points with sable when attacker fails', () => {
      const wrongOption = (levelFiveQuestion.correctIndex + 1) % 4;
      const result = processAnswer(
        buildState({
          phase: 'question',
          selectedLevel: 5,
          activeQuestion: levelFiveQuestion,
          activeCastigo: 'sable',
          scoreA: 30,
          turn: 'A',
          currentResponder: 'A',
        }),
        wrongOption
      );

      expect(result?.nextState.scoreA).toBe(10);
      expect(result?.nextState.phase).toBe('result');
    });

    it('freezes attacker with hielo when attacker fails', () => {
      const wrongOption = (levelFiveQuestion.correctIndex + 1) % 4;
      const result = processAnswer(
        buildState({
          phase: 'question',
          selectedLevel: 5,
          activeQuestion: levelFiveQuestion,
          activeCastigo: 'hielo',
          turn: 'A',
          currentResponder: 'A',
        }),
        wrongOption
      );

      expect(result?.nextState.frozenA).toBe(true);
      expect(result?.nextState.frozenB).toBe(false);
      expect(result?.nextState.phase).toBe('result');
    });

    it('activates golden robbery with iman when attacker fails', () => {
      const wrongOption = (levelFiveQuestion.correctIndex + 1) % 4;
      const result = processAnswer(
        buildState({
          phase: 'question',
          selectedLevel: 5,
          activeQuestion: levelFiveQuestion,
          activeCastigo: 'iman',
          turn: 'A',
          currentResponder: 'A',
        }),
        wrongOption
      );

      expect(result?.shouldStartTimer).toBe(true);
      expect(result?.nextState.phase).toBe('question');
      expect(result?.nextState.isGoldenRobo).toBe(true);
      expect(result?.nextState.selectedOptionIndex).toBeNull();
      expect(result?.nextState.isAnswerCorrect).toBeNull();
      expect(result?.nextState.currentResponder).toBe('B');
    });

    it('moves to venganza when golden robbery fails', () => {
      const wrongOption = (levelFiveQuestion.correctIndex + 1) % 4;
      const result = processAnswer(
        buildState({
          phase: 'question',
          selectedLevel: 5,
          activeQuestion: levelFiveQuestion,
          activeCastigo: 'iman',
          isGoldenRobo: true,
          turn: 'A',
          currentResponder: 'B',
        }),
        wrongOption
      );

      expect(result?.shouldStartTimer).toBe(false);
      expect(result?.nextState.phase).toBe('cima_venganza');
      expect(result?.nextState.isGoldenRobo).toBe(false);
    });
  });

  describe('applyVenganza', () => {
    it('deducts 20 points from defender', () => {
      const result = applyVenganza(buildState({ turn: 'A', scoreB: 40 }), 'puntos');

      expect(result.scoreB).toBe(20);
      expect(result.phase).toBe('result');
    });

    it('freezes defender', () => {
      const result = applyVenganza(buildState({ turn: 'A' }), 'hielo');

      expect(result.frozenB).toBe(true);
      expect(result.frozenA).toBe(false);
    });
  });

  describe('nextTurn', () => {
    it('switches active team on normal turn', () => {
      const result = nextTurn(buildState({ turn: 'A' }));

      expect(result.turn).toBe('B');
      expect(result.phase).toBe('board');
    });

    it('skips frozen team turn and unfreezes it', () => {
      const result = nextTurn(buildState({ turn: 'A', frozenB: true }));

      expect(result.turn).toBe('A');
      expect(result.frozenB).toBe(false);
      expect(result.message?.toLowerCase()).toContain('pierde su turno');
    });

    it('unfreezes both teams if both are frozen', () => {
      const result = nextTurn(buildState({ turn: 'A', frozenA: true, frozenB: true }));

      expect(result.turn).toBe('B');
      expect(result.frozenA).toBe(false);
      expect(result.frozenB).toBe(false);
      expect(result.message).toContain('Ambos equipos');
    });
  });

  describe('victory and revancha', () => {
    it('moves to victory when a score reaches 100', () => {
      const levelFiveQuestion = questions.find((question) => question.level === 5)!;
      const result = processAnswer(
        buildState({
          phase: 'question',
          selectedLevel: 5,
          activeQuestion: levelFiveQuestion,
          activeCastigo: 'sable',
          scoreA: 80,
          turn: 'A',
          currentResponder: 'A',
        }),
        levelFiveQuestion.correctIndex
      );

      expect(result?.nextState.scoreA).toBe(115);
      expect(result?.nextState.phase).toBe('victory');
    });

    it('keeps team names when starting revancha', () => {
      const result = revancha(buildState({ teamA: 'Equipo Uno', teamB: 'Equipo Dos', scoreA: 100 }));

      expect(result.teamA).toBe('Equipo Uno');
      expect(result.teamB).toBe('Equipo Dos');
      expect(result.scoreA).toBe(0);
      expect(result.scoreB).toBe(0);
      expect(result.phase).toBe('board');
    });
  });
});
