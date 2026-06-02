import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { styles } from '../styles/gameStyles';
import { GameState } from '../types/game';

interface IntroProps {
  updateState: (updater: Partial<GameState> | ((prev: GameState) => GameState)) => void;
}

export function IntroScreen({ updateState }: IntroProps) {
  return (
    <View style={styles.centerContainer}>
      <Text style={styles.logo}>🏛️</Text>
      <Text style={styles.title}>LA PIRÁMIDE</Text>
      <Text style={styles.subtitle}>DEL SABER BÍBLICO</Text>
      <Text style={styles.tagline}>Edición de Estudio</Text>

      <View style={styles.buttonGroup}>
        <TouchableOpacity style={styles.primaryButton} onPress={() => updateState({ phase: 'config' })}>
          <Text style={styles.primaryButtonText}>⚔️ NUEVA PARTIDA</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryButton} onPress={() => updateState({ phase: 'instructions' })}>
          <Text style={styles.secondaryButtonText}>📖 REGLAS DEL JUEGO</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
