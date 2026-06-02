import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { styles } from '../styles/gameStyles';
import { colors } from '../theme/colors';
import { GameState } from '../types/game';

interface ResultProps {
  state: GameState;
  onNextTurn: () => void;
}

export function ResultScreen({ state, onNextTurn }: ResultProps) {
  if (!state.activeQuestion) return null;

  const isCorrect = state.isAnswerCorrect;
  const optionLetters = ['A', 'B', 'C', 'D'];
  const correctOptLetter = optionLetters[state.activeQuestion.correctIndex];
  const correctOptText = state.activeQuestion.options[state.activeQuestion.correctIndex];

  return (
    <View style={styles.centerContainer}>
      <Text style={[styles.resultTitle, { color: isCorrect ? colors.success : colors.danger }]}>
        {isCorrect ? '✅ ¡CORRECTO!' : '❌ ¡INCORRECTO!'}
      </Text>

      <View style={styles.card}>
        <Text style={styles.resultMessage}>{state.message}</Text>

        <View style={styles.referenceContainer}>
          <Text style={styles.referenceLabel}>Referencia Bíblica:</Text>
          <Text style={styles.referenceText}>📖 {state.activeQuestion.reference}</Text>
        </View>

        {!isCorrect ? (
          <View style={styles.correctAnswerContainer}>
            <Text style={styles.correctAnswerLabel}>Respuesta correcta:</Text>
            <Text style={styles.correctAnswerText}>
              {correctOptLetter}) {correctOptText}
            </Text>
          </View>
        ) : null}
      </View>

      <TouchableOpacity style={styles.primaryButton} onPress={onNextTurn}>
        <Text style={styles.primaryButtonText}>CONTINUAR</Text>
      </TouchableOpacity>
    </View>
  );
}
