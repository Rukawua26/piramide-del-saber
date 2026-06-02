import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { initialGameState, POINTS_WIN } from '../constants/game';
import { styles } from '../styles/gameStyles';
import { GameState } from '../types/game';

interface VictoryProps {
  state: GameState;
  updateState: (updater: Partial<GameState> | ((prev: GameState) => GameState)) => void;
  onRevancha: () => void;
}

export function VictoryScreen({ state, updateState, onRevancha }: VictoryProps) {
  const winnerName = state.scoreA >= POINTS_WIN ? state.teamA : state.teamB;
  const finalScoreText = `${state.scoreA} — ${state.scoreB}`;

  return (
    <View style={styles.centerContainer}>
      <Text style={styles.trophy}>🏆</Text>
      <Text style={styles.victoryTitle}>¡CAMPEONES!</Text>
      <Text style={styles.victoryWinner}>{winnerName}</Text>
      <Text style={styles.victoryScore}>Marcador Final: {finalScoreText}</Text>

      <View style={styles.buttonGroup}>
        <TouchableOpacity style={styles.primaryButton} onPress={onRevancha}>
          <Text style={styles.primaryButtonText}>🔁 REVANCHA</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => updateState(initialGameState)}
        >
          <Text style={styles.secondaryButtonText}>🏠 VOLVER AL MENÚ</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
