import { useEffect, useRef, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { initialGameState, STORAGE_KEY } from '../constants/game';
import { GameState, Phase } from '../types/game';

export type StateUpdater = Partial<GameState> | ((prev: GameState) => GameState);

const validPhases: Phase[] = [
  'presentation',
  'intro',
  'instructions',
  'config',
  'board',
  'cima_castigo',
  'question',
  'result',
  'cima_venganza',
  'victory',
];

function isValidSavedState(value: unknown): value is GameState {
  if (!value || typeof value !== 'object') return false;

  const state = value as Partial<GameState>;
  return (
    typeof state.teamA === 'string' &&
    typeof state.teamB === 'string' &&
    typeof state.scoreA === 'number' &&
    typeof state.scoreB === 'number' &&
    state.scoreA >= 0 &&
    state.scoreB >= 0 &&
    (state.turn === 'A' || state.turn === 'B') &&
    typeof state.phase === 'string' &&
    validPhases.includes(state.phase as Phase)
  );
}

export function useGameState() {
  const [state, setState] = useState<GameState>(initialGameState);
  const [hasLoadedState, setHasLoadedState] = useState(false);
  const saveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    async function loadState() {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as Record<string, unknown>;
          if (isValidSavedState(parsed)) {
            setState({
              ...initialGameState,
              ...parsed,
              completedLevelsA: Array.isArray(parsed.completedLevelsA) ? parsed.completedLevelsA : [],
              completedLevelsB: Array.isArray(parsed.completedLevelsB) ? parsed.completedLevelsB : [],
            } as GameState);
          }
        }
      } catch (error) {
        console.error('Failed to load game state', error);
      } finally {
        setHasLoadedState(true);
      }
    }

    loadState();
  }, []);

  useEffect(() => {
    if (!hasLoadedState) return;

    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }

    saveTimeoutRef.current = setTimeout(() => {
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state)).catch((error) => {
        console.error('Failed to save game state', error);
      });
    }, 500);

    return () => {
      if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
    };
  }, [hasLoadedState, state]);

  function updateState(updater: StateUpdater) {
    setState((prev) => (typeof updater === 'function' ? updater(prev) : { ...prev, ...updater }));
  }

  return {
    state,
    hasLoadedState,
    setState,
    updateState,
  };
}
