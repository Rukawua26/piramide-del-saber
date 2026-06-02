import React from 'react';
import { Animated, Text, TouchableOpacity, View } from 'react-native';
import { styles } from '../styles/gameStyles';
import { colors } from '../theme/colors';
import { GameState } from '../types/game';

interface BoardProps {
  state: GameState;
  pulseAnim: Animated.Value;
  onSelectLevel: (level: number) => void;
  onResetGame: () => void;
}

export function BoardScreen({ state, pulseAnim, onSelectLevel, onResetGame }: BoardProps) {
  const activeTeamName = state.turn === 'A' ? state.teamA : state.teamB;
  const completedLevels = state.turn === 'A' ? state.completedLevelsA : state.completedLevelsB;

  function isLevelCompleted(level: number) {
    return level < 5 && completedLevels.includes(level);
  }

  return (
    <View style={styles.boardContainer}>
      <View style={styles.scoreRow}>
        <View style={[styles.scoreCard, { borderLeftColor: colors.secondary, borderLeftWidth: 5 }]}>
          <Text style={styles.scoreTeamName}>🔵 {state.teamA}</Text>
          <Text style={styles.scoreText}>{state.scoreA} pts</Text>
          {state.frozenA ? <Text style={styles.frozenBadge}>🧊 Congelado</Text> : null}
        </View>

        <View style={[styles.scoreCard, { borderLeftColor: colors.danger, borderLeftWidth: 5 }]}>
          <Text style={styles.scoreTeamName}>🔴 {state.teamB}</Text>
          <Text style={styles.scoreText}>{state.scoreB} pts</Text>
          {state.frozenB ? <Text style={styles.frozenBadge}>🧊 Congelado</Text> : null}
        </View>
      </View>

      {state.message ? (
        <View style={styles.messageBox}>
          <Text style={styles.messageBoxText}>{state.message}</Text>
        </View>
      ) : null}

      <Animated.View style={[styles.turnBox, { transform: [{ scale: pulseAnim }] }]}>
        <Text style={styles.turnText}>
          Turno de ataque: <Text style={styles.activeTeamText}>{activeTeamName}</Text>
        </Text>
      </Animated.View>

      <Text style={styles.pyramidHeader}>🏛️ SELECCIONA UN PISO DE LA PIRÁMIDE</Text>
      <View style={styles.pyramid}>
        {[
          { level: 5, label: '👑 Nivel 5: Duelo en la Cima', points: '35 Puntos', style: styles.level5 },
          { level: 4, label: '🟥 Nivel 4: Experto', points: '25 Puntos', style: styles.level4 },
          { level: 3, label: '🟧 Nivel 3: Intermedio', points: '20 Puntos', style: styles.level3 },
          { level: 2, label: '🟦 Nivel 2: Básico', points: '15 Puntos', style: styles.level2 },
          { level: 1, label: '🟩 Nivel 1: Iniciado', points: '10 Puntos', style: styles.level1 },
        ].map((item) => {
          const completed = isLevelCompleted(item.level);
          return (
            <TouchableOpacity
              key={item.level}
              style={[styles.pyramidLevel, item.style, completed && styles.levelCompleted]}
              onPress={completed ? undefined : () => onSelectLevel(item.level)}
              activeOpacity={completed ? 1 : 0.7}
            >
              <Text style={[styles.levelText, completed && styles.levelTextCompleted]}>
                {completed ? '✅ ' : ''}{item.label}
              </Text>
              <Text style={styles.levelPoints}>{completed ? 'Completado' : item.points}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <TouchableOpacity style={styles.resetButton} onPress={onResetGame}>
        <Text style={styles.resetButtonText}>🔄 Reiniciar Juego</Text>
      </TouchableOpacity>
    </View>
  );
}
