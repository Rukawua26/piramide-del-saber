import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { styles } from '../styles/gameStyles';
import { colors } from '../theme/colors';
import { Castigo, GameState } from '../types/game';

interface CimaCastigoProps {
  state: GameState;
  onSelectCastigo: (castigo: Castigo) => void;
}

export function CimaCastigoScreen({ state, onSelectCastigo }: CimaCastigoProps) {
  const defenderTeam = state.turn === 'A' ? state.teamB : state.teamA;

  return (
    <View style={styles.centerContainer}>
      <Text style={styles.sectionTitle}>👑 DUELO EN LA CIMA (Nivel 5)</Text>
      <Text style={styles.cimaSubtitle}>
        El defensor <Text style={styles.activeTeamText}>{defenderTeam}</Text> debe elegir el castigo para el atacante:
      </Text>

      <View style={styles.castigoRow}>
        {[
          { id: 'sable', icon: '🗡️', title: 'Sable', color: colors.danger, desc: 'Resta 20 puntos al atacante si falla.' },
          { id: 'hielo', icon: '🧊', title: 'Hielo', color: colors.ice, desc: 'Congela al atacante por 1 turno si falla.' },
          { id: 'iman', icon: '🧲', title: 'Imán', color: colors.purple, desc: 'El defensor DEBE responder por los 35 puntos si el atacante falla.' },
        ].map((castigo) => (
          <TouchableOpacity
            key={castigo.id}
            style={[styles.castigoCard, { borderTopColor: castigo.color, borderTopWidth: 4 }]}
            onPress={() => onSelectCastigo(castigo.id as Castigo)}
          >
            <Text style={styles.castigoIcon}>{castigo.icon}</Text>
            <Text style={styles.castigoTitle}>{castigo.title}</Text>
            <Text style={styles.castigoDesc}>{castigo.desc}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}
