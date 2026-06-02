import { questions, Question } from '../data/questions';
import { ACIERTO_POINTS, initialGameState, POINTS_WIN, ROBO_POINTS } from '../constants/game';
import { Castigo, GameState, Phase, Team, Venganza } from '../types/game';

export interface SelectLevelResult {
  nextState?: Partial<GameState>;
  shouldStartTimer: boolean;
  errorMessage?: string;
}

export interface AnswerResult {
  nextState: Partial<GameState>;
  shouldStartTimer: boolean;
}

function getOpponent(team: Team): Team {
  return team === 'A' ? 'B' : 'A';
}

function clampScore(score: number) {
  return Math.max(0, score);
}

function withVictoryCheck(phase: Phase, scoreA: number, scoreB: number): Phase {
  return phase === 'result' && (scoreA >= POINTS_WIN || scoreB >= POINTS_WIN) ? 'victory' : phase;
}

function getTeamName(state: GameState, team: Team) {
  return team === 'A' ? state.teamA : state.teamB;
}

function pickQuestion(level: number, usedQuestionIds: number[]) {
  const available = questions.filter(
    (question) => question.level === level && !usedQuestionIds.includes(question.id)
  );

  if (available.length > 0) {
    return {
      selectedQuestion: available[Math.floor(Math.random() * available.length)],
      usedQuestionIds: [...usedQuestionIds],
    };
  }

  const allLevelQuestions = questions.filter((question) => question.level === level);
  if (allLevelQuestions.length === 0) return null;

  const selectedQuestion = allLevelQuestions[Math.floor(Math.random() * allLevelQuestions.length)];
  const nextUsedQuestionIds = usedQuestionIds.filter((id) => {
    const question = questions.find((item) => item.id === id);
    return question ? question.level !== level : true;
  });

  return { selectedQuestion, usedQuestionIds: nextUsedQuestionIds };
}

export function selectLevel(state: GameState, level: number): SelectLevelResult {
  const completedLevels = state.turn === 'A' ? state.completedLevelsA : state.completedLevelsB;
  if (completedLevels.includes(level) && level < 5) {
    return {
      shouldStartTimer: false,
      errorMessage: `${getTeamName(state, state.turn)} ya completó el nivel ${level}.`,
    };
  }

  const questionSelection = pickQuestion(level, state.usedQuestionIds);
  if (!questionSelection) {
    return {
      shouldStartTimer: false,
      errorMessage: `No hay preguntas cargadas para el nivel ${level}`,
    };
  }

  const { selectedQuestion, usedQuestionIds } = questionSelection;
  const nextUsedIds = [...usedQuestionIds, selectedQuestion.id];

  if (level === 5) {
    return {
      shouldStartTimer: false,
      nextState: {
        selectedLevel: 5,
        activeQuestion: selectedQuestion,
        usedQuestionIds: nextUsedIds,
        phase: 'cima_castigo',
        activeCastigo: null,
        isRoboAttempt: false,
        isGoldenRobo: false,
        currentResponder: state.turn,
      },
    };
  }

  return {
    shouldStartTimer: true,
    nextState: {
      selectedLevel: level,
      activeQuestion: selectedQuestion,
      usedQuestionIds: nextUsedIds,
      phase: 'question',
      isRoboAttempt: false,
      isGoldenRobo: false,
      currentResponder: state.turn,
      selectedOptionIndex: null,
      isAnswerCorrect: null,
    },
  };
}

export function selectCastigo(castigo: Castigo): Partial<GameState> {
  return {
    activeCastigo: castigo,
    phase: 'question',
    selectedOptionIndex: null,
    isAnswerCorrect: null,
  };
}

function processStandardAnswer(state: GameState, isCorrect: boolean, level: number) {
  const attacker = state.turn;
  const defender = getOpponent(attacker);
  let scoreAChange = 0;
  let scoreBChange = 0;
  let nextPhase: Phase = 'result';
  let isRobo = state.isRoboAttempt;
  let nextResponder = state.currentResponder;
  let message = '';

  if (!isRobo) {
    if (isCorrect) {
      const points = ACIERTO_POINTS[level];
      if (attacker === 'A') scoreAChange = points;
      else scoreBChange = points;
      message = `¡Respuesta Correcta!\n+${points} puntos para el equipo ${getTeamName(state, attacker)}.`;
    } else {
      isRobo = true;
      nextResponder = defender;
      nextPhase = 'question';
      message = `¡Incorrecto! El equipo ${getTeamName(state, defender)} tiene oportunidad de robo.`;
    }
  } else {
    if (isCorrect) {
      const points = ROBO_POINTS[level];
      if (defender === 'A') scoreAChange = points;
      else scoreBChange = points;
      message = `¡Robo Exitoso!\n+${points} puntos para el equipo ${getTeamName(state, defender)}.`;
    } else {
      message = 'Robo fallido. No se otorgan puntos adicionales.';
    }
    isRobo = false;
  }

  return { scoreAChange, scoreBChange, nextPhase, isRobo, nextResponder, message };
}

function processCimaAnswer(state: GameState, isCorrect: boolean) {
  const attacker = state.turn;
  const defender = getOpponent(attacker);
  let scoreAChange = 0;
  let scoreBChange = 0;
  let nextPhase: Phase = 'result';
  let isGolden = state.isGoldenRobo;
  let nextResponder = state.currentResponder;
  let message = '';
  let freezeA = state.frozenA;
  let freezeB = state.frozenB;

  if (!isGolden) {
    if (isCorrect) {
      const points = ACIERTO_POINTS[5];
      if (attacker === 'A') scoreAChange = points;
      else scoreBChange = points;
      message = `¡Épico! Respuesta correcta en la Cima.\n+${points} puntos para ${getTeamName(state, attacker)}. El castigo queda descartado.`;
    } else if (!state.activeCastigo) {
      message = 'No se encontró un castigo activo para la Cima. No se aplican penalizaciones.';
    } else if (state.activeCastigo === 'sable') {
      if (attacker === 'A') scoreAChange = -20;
      else scoreBChange = -20;
      message = `¡Incorrecto!\nSe aplica el Sable: -20 puntos para ${getTeamName(state, attacker)}.`;
    } else if (state.activeCastigo === 'hielo') {
      if (attacker === 'A') freezeA = true;
      else freezeB = true;
      message = `¡Incorrecto!\nSe aplica el Hielo: ${getTeamName(state, attacker)} queda congelado para su próximo ataque.`;
    } else if (state.activeCastigo === 'iman') {
      isGolden = true;
      nextResponder = defender;
      nextPhase = 'question';
      message = `¡Incorrecto!\nSe activa el Imán. El defensor ${getTeamName(state, defender)} debe responder obligatoriamente por 35 puntos.`;
    }
  } else {
    if (isCorrect) {
      const points = ACIERTO_POINTS[5];
      if (defender === 'A') scoreAChange = points;
      else scoreBChange = points;
      message = `¡Robo Dorado Exitoso!\n+35 puntos para ${getTeamName(state, defender)}.`;
      nextPhase = 'result';
    } else {
      nextPhase = 'cima_venganza';
      message = `¡Incorrecto!\nEl defensor falló el Robo Dorado. ¡Se desata la VENGANZA de ${getTeamName(state, attacker)}!`;
    }
    isGolden = false;
  }

  return { scoreAChange, scoreBChange, nextPhase, isGolden, nextResponder, message, freezeA, freezeB };
}

export function processAnswer(state: GameState, optionIndex: number): AnswerResult | null {
  if (!state.activeQuestion || state.phase !== 'question') return null;

  const isCorrect = optionIndex === state.activeQuestion.correctIndex;
  const level = state.selectedLevel || 1;
  let scoreAChange = 0;
  let scoreBChange = 0;
  let nextPhase: Phase = 'result';
  let isRobo = state.isRoboAttempt;
  let isGolden = state.isGoldenRobo;
  let nextResponder = state.currentResponder;
  let message = '';
  let freezeA = state.frozenA;
  let freezeB = state.frozenB;

  if (level < 5) {
    const result = processStandardAnswer(state, isCorrect, level);
    scoreAChange = result.scoreAChange;
    scoreBChange = result.scoreBChange;
    nextPhase = result.nextPhase;
    isRobo = result.isRobo;
    nextResponder = result.nextResponder;
    message = result.message;
  } else {
    const result = processCimaAnswer(state, isCorrect);
    scoreAChange = result.scoreAChange;
    scoreBChange = result.scoreBChange;
    nextPhase = result.nextPhase;
    isGolden = result.isGolden;
    nextResponder = result.nextResponder;
    message = result.message;
    freezeA = result.freezeA;
    freezeB = result.freezeB;
  }

  const nextScoreA = clampScore(state.scoreA + scoreAChange);
  const nextScoreB = clampScore(state.scoreB + scoreBChange);
  nextPhase = withVictoryCheck(nextPhase, nextScoreA, nextScoreB);

  let completedLevelsA = state.completedLevelsA;
  let completedLevelsB = state.completedLevelsB;

  if (isCorrect && level < 5 && nextPhase !== 'question') {
    if (state.currentResponder === 'A' && !completedLevelsA.includes(level)) {
      completedLevelsA = [...completedLevelsA, level];
    } else if (state.currentResponder === 'B' && !completedLevelsB.includes(level)) {
      completedLevelsB = [...completedLevelsB, level];
    }
  }

  const isMovingToNextResponder = nextPhase === 'question';

  return {
    shouldStartTimer: nextPhase === 'question',
    nextState: {
      scoreA: nextScoreA,
      scoreB: nextScoreB,
      selectedOptionIndex: isMovingToNextResponder || optionIndex < 0 ? null : optionIndex,
      isAnswerCorrect: isMovingToNextResponder ? null : isCorrect,
      isRoboAttempt: isRobo,
      isGoldenRobo: isGolden,
      phase: nextPhase,
      currentResponder: nextResponder,
      message,
      frozenA: freezeA,
      frozenB: freezeB,
      completedLevelsA,
      completedLevelsB,
    },
  };
}

export function applyVenganza(state: GameState, tipo: Venganza): Partial<GameState> {
  const defender = getOpponent(state.turn);
  let scoreAChange = 0;
  let scoreBChange = 0;
  let freezeA = state.frozenA;
  let freezeB = state.frozenB;
  let message = '';

  if (tipo === 'puntos') {
    if (defender === 'A') scoreAChange = -20;
    else scoreBChange = -20;
    message = `Venganza aplicada: -20 puntos para ${getTeamName(state, defender)}.`;
  } else {
    if (defender === 'A') freezeA = true;
    else freezeB = true;
    message = `Venganza aplicada: ${getTeamName(state, defender)} queda congelado.`;
  }

  const nextScoreA = clampScore(state.scoreA + scoreAChange);
  const nextScoreB = clampScore(state.scoreB + scoreBChange);

  return {
    scoreA: nextScoreA,
    scoreB: nextScoreB,
    phase: nextScoreA >= POINTS_WIN || nextScoreB >= POINTS_WIN ? 'victory' : 'result',
    frozenA: freezeA,
    frozenB: freezeB,
    message,
  };
}

export function nextTurn(state: GameState): Partial<GameState> {
  let turn: Team = state.turn === 'A' ? 'B' : 'A';
  let message = '';
  let freezeA = state.frozenA;
  let freezeB = state.frozenB;

  if (turn === 'A' && freezeA) {
    freezeA = false;
    turn = 'B';
    message = `El equipo ${state.teamA} estaba congelado. Pierde su turno de ataque.`;

    if (freezeB) {
      freezeB = false;
      turn = 'A';
      message = 'Ambos equipos estaban congelados. Se descongelan y continúa el juego.';
    }
  } else if (turn === 'B' && freezeB) {
    freezeB = false;
    turn = 'A';
    message = `El equipo ${state.teamB} estaba congelado. Pierde su turno de ataque.`;

    if (freezeA) {
      freezeA = false;
      turn = 'B';
      message = 'Ambos equipos estaban congelados. Se descongelan y continúa el juego.';
    }
  }

  return {
    turn,
    phase: 'board',
    selectedLevel: null,
    activeQuestion: null,
    activeCastigo: null,
    isRoboAttempt: false,
    isGoldenRobo: false,
    selectedOptionIndex: null,
    isAnswerCorrect: null,
    frozenA: freezeA,
    frozenB: freezeB,
    message,
  };
}

export function revancha(state: GameState): GameState {
  return {
    ...initialGameState,
    teamA: state.teamA,
    teamB: state.teamB,
    phase: 'board',
  };
}
