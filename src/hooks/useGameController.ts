import { useEffect, useRef } from 'react';
import { Alert } from 'react-native';
import { initialGameState } from '../constants/game';
import { questions } from '../data/questions';
import { Castigo, GameState, Venganza } from '../types/game';
import {
  hapticError,
  hapticLightImpact,
  hapticMediumImpact,
  hapticSelection,
  hapticSuccess,
  hapticWarning,
} from '../utils/haptics';
import { validateQuestions } from '../utils/questionValidation';
import { playSound } from '../utils/sounds';
import {
  applyVenganza,
  nextTurn,
  processAnswer,
  revancha,
  selectCastigo,
  selectLevel,
} from './useGameLogic';
import { useGameState } from './useGameState';
import { useTimer } from './useTimer';

export function useGameController() {
  const { state, hasLoadedState, updateState } = useGameState();
  const stateRef = useRef<GameState>(state);
  const hasResumedSavedQuestionRef = useRef(false);
  const isProcessingAnswerRef = useRef(false);

  stateRef.current = state;

  function handleTimeOut() {
    if (isProcessingAnswerRef.current) return;

    isProcessingAnswerRef.current = true;
    handleProcessAnswer(-1);
    isProcessingAnswerRef.current = false;
  }

  const { timeLeft, timerAnim, pulseAnim, startTimer, stopTimer } = useTimer(handleTimeOut, state.phase === 'board');

  useEffect(() => {
    const errors = validateQuestions(questions);
    if (errors.length > 0) {
      console.warn('Errores en preguntas:\n' + errors.join('\n'));
    }
  }, []);

  useEffect(() => {
    if (!hasLoadedState || hasResumedSavedQuestionRef.current) return;

    hasResumedSavedQuestionRef.current = true;
    if (stateRef.current.phase === 'question') {
      startTimer();
    }
  }, [hasLoadedState, startTimer]);

  function handleSelectLevel(level: number) {
    const result = selectLevel(stateRef.current, level);

    if (result.errorMessage) {
      hapticError();
      playSound('wrong');
      Alert.alert('Error', result.errorMessage);
      return;
    }

    if (!result.nextState) return;

    level === 5 ? hapticMediumImpact() : hapticSelection();
    playSound('select');
    updateState(result.nextState);
    if (result.shouldStartTimer) {
      startTimer();
    }
  }

  function handleSelectCastigo(castigo: Castigo) {
    hapticMediumImpact();
    playSound('warning');
    updateState(selectCastigo(castigo));
    startTimer();
  }

  function handleProcessAnswer(optionIndex: number) {
    const result = processAnswer(stateRef.current, optionIndex);
    if (!result) {
      isProcessingAnswerRef.current = false;
      return;
    }

    if (result.nextState.phase === 'victory') {
      hapticSuccess();
      playSound('victory');
    } else if (result.nextState.phase === 'cima_venganza' || result.shouldStartTimer) {
      hapticWarning();
      playSound('warning');
    } else if (result.nextState.isAnswerCorrect) {
      hapticSuccess();
      playSound('correct');
    } else {
      hapticError();
      playSound('wrong');
    }

    updateState(result.nextState);
    if (result.shouldStartTimer) {
      startTimer();
    }
  }

  function handleOptionSelect(optionIndex: number) {
    if (stateRef.current.isAnswerCorrect !== null || stateRef.current.selectedOptionIndex !== null || isProcessingAnswerRef.current) return;

    isProcessingAnswerRef.current = true;
    hapticLightImpact();
    playSound('select');
    stopTimer();
    updateState({ selectedOptionIndex: optionIndex });

    setTimeout(() => {
      handleProcessAnswer(optionIndex);
      isProcessingAnswerRef.current = false;
    }, 350);
  }

  function handleApplyVenganza(tipo: Venganza) {
    hapticMediumImpact();
    playSound('warning');
    updateState(applyVenganza(stateRef.current, tipo));
  }

  function handleNextTurn() {
    hapticSelection();
    playSound('select');
    updateState(nextTurn(stateRef.current));
  }

  function handleResetGame() {
    hapticWarning();
    playSound('warning');
    Alert.alert('Reiniciar juego', '¿Estás seguro de que quieres volver a empezar?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Reiniciar',
        style: 'destructive',
        onPress: () => {
          hapticMediumImpact();
          playSound('warning');
          updateState(initialGameState);
          stopTimer();
        },
      },
    ]);
  }

  function handleRevancha() {
    hapticMediumImpact();
    playSound('select');
    updateState(revancha(stateRef.current));
    stopTimer();
  }

  return {
    state,
    timeLeft,
    timerAnim,
    pulseAnim,
    updateState,
    handleSelectLevel,
    handleSelectCastigo,
    handleOptionSelect,
    handleApplyVenganza,
    handleNextTurn,
    handleResetGame,
    handleRevancha,
  };
}
