import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { POINTS_WIN } from '../constants/game';
import { styles } from '../styles/gameStyles';
import { GameState } from '../types/game';

interface InstructionsProps {
  updateState: (updater: Partial<GameState> | ((prev: GameState) => GameState)) => void;
}

export function InstructionsScreen({ updateState }: InstructionsProps) {
  return (
    <ScrollView contentContainerStyle={styles.scrollContainer} contentInsetAdjustmentBehavior="automatic">
      <Text style={styles.sectionTitle}>📖 REGLAS DEL JUEGO</Text>
      <View style={styles.card}>
        <Text style={styles.cardHeader}>🏛️ Estructura del Juego</Text>
        <Text style={styles.bodyText}>
          El juego enfrenta a dos equipos por turnos. El primer equipo en llegar o superar los{' '}
          <Text style={styles.boldText}>{POINTS_WIN} puntos</Text> se corona vencedor.
        </Text>

        <Text style={styles.cardHeader}>📊 Niveles 1 al 4 (Flujo Estándar)</Text>
        <Text style={styles.bodyText}>
          • El atacante elige un nivel y responde.{'\n'}• <Text style={styles.successText}>Acierto:</Text> puntos completos (N1: 10, N2: 15, N3: 20, N4: 25).{'\n'}•{' '}
          <Text style={styles.dangerText}>Fallo:</Text> el defensor puede intentar el Robo de puntos (N1: 5, N2: 10, N3: 15, N4: 20).
        </Text>

        <Text style={styles.cardHeader}>👑 Nivel 5: Duelo en la Cima</Text>
        <Text style={styles.bodyText}>
          Antes de revelar la pregunta, el defensor selecciona obligatoriamente un castigo para el atacante:{'\n\n'}⚔️{' '}
          <Text style={styles.boldText}>Sable:</Text> Si el atacante falla la pregunta, sufre una deducción de <Text style={styles.dangerText}>-20 puntos</Text> inmediato.{'\n\n'}🧊{' '}
          <Text style={styles.boldText}>Hielo:</Text> Si el atacante falla, queda <Text style={styles.iceText}>congelado</Text> para su próximo turno.{'\n\n'}🧲{' '}
          <Text style={styles.boldText}>Imán:</Text> Si el atacante falla, el defensor debe responder obligatoriamente la misma pregunta por los{' '}
          <Text style={styles.boldText}>35 puntos completos</Text>.{'\n'}↳ <Text style={styles.boldText}>Si el defensor también falla el robo:</Text> Se activa la{' '}
          <Text style={styles.primaryText}>Venganza</Text>.
        </Text>
      </View>

      <TouchableOpacity style={[styles.primaryButton, { marginTop: 20 }]} onPress={() => updateState({ phase: 'intro' })}>
        <Text style={styles.primaryButtonText}>VOLVER AL INICIO</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
