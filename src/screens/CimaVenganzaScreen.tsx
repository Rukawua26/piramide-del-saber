import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { styles } from '../styles/gameStyles';
import { colors } from '../theme/colors';
import { GameState, Venganza } from '../types/game';

interface VenganzaProps {
  state: GameState;
  onApplyVenganza: (tipo: Venganza) => void;
}

export function CimaVenganzaScreen({ state, onApplyVenganza }: VenganzaProps) {
  const attackerName = state.turn === 'A' ? state.teamA : state.teamB;
  const defenderName = state.turn === 'A' ? state.teamB : state.teamA;

  return (
    <View style={styles.centerContainer}>
      <Text style={styles.venganzaTitle}>💥 ¡VENGANZA ACTIVADA! 💥</Text>
      <Text style={styles.venganzaSubtitle}>
        El defensor falló el Robo Dorado obligatoriamente activado por el Imán.{'\n'}¡Ahora el atacante{' '}
        <Text style={styles.activeTeamText}>{attackerName}</Text> decide el castigo para <Text style={styles.boldText}>{defenderName}</Text>!
      </Text>

      <View style={styles.buttonGroup}>
        <TouchableOpacity style={[styles.primaryButton, { backgroundColor: colors.danger }]} onPress={() => onApplyVenganza('puntos')}>
          <Text style={styles.primaryButtonText}>🗡️ DEDUCIR -20 PUNTOS</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.primaryButton, { backgroundColor: colors.ice }]} onPress={() => onApplyVenganza('hielo')}>
          <Text style={[styles.primaryButtonText, { color: colors.onPrimary }]}>🧊 CONGELAR PARA EL PRÓXIMO TURNO</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
