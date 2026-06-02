import React from 'react';
import { KeyboardAvoidingView, Platform, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { styles } from '../styles/gameStyles';
import { colors } from '../theme/colors';
import { GameState } from '../types/game';

interface ConfigProps {
  state: GameState;
  updateState: (updater: Partial<GameState> | ((prev: GameState) => GameState)) => void;
}

export function ConfigScreen({ state, updateState }: ConfigProps) {
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.centerContainer}
    >
      <Text style={styles.sectionTitle}>⚙️ CONFIGURACIÓN</Text>

      <View style={styles.card}>
        <Text style={styles.inputLabel}>🔵 Nombre del Equipo A (Atacante por defecto)</Text>
        <TextInput
          style={styles.input}
          value={state.teamA}
          onChangeText={(text) => updateState({ teamA: text })}
          placeholder="Ej. Bereanos"
          placeholderTextColor={colors.textMuted}
          returnKeyType="next"
        />

        <Text style={[styles.inputLabel, { marginTop: 15 }]}>🔴 Nombre del Equipo B</Text>
        <TextInput
          style={styles.input}
          value={state.teamB}
          onChangeText={(text) => updateState({ teamB: text })}
          placeholder="Ej. Macabeos"
          placeholderTextColor={colors.textMuted}
          returnKeyType="done"
        />
      </View>

      <View style={styles.buttonGroup}>
        <TouchableOpacity style={styles.primaryButton} onPress={() => updateState({ phase: 'board' })}>
          <Text style={styles.primaryButtonText}>🚀 COMENZAR PARTIDA</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryButton} onPress={() => updateState({ phase: 'intro' })}>
          <Text style={styles.secondaryButtonText}>VOLVER</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}
