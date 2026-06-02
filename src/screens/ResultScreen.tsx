import React, { useEffect, useRef } from 'react';
import { Animated, Text, TouchableOpacity, View } from 'react-native';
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

  const scaleAnim = useRef(new Animated.Value(0)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, { toValue: 1, friction: 5, tension: 40, useNativeDriver: true }),
      Animated.timing(opacityAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
    ]).start();
  }, [scaleAnim, opacityAnim]);

  const titleColor = isCorrect ? colors.success : colors.danger;

  return (
    <View style={styles.centerContainer}>
      <Animated.Text
        style={[
          styles.resultTitle,
          { color: titleColor, transform: [{ scale: scaleAnim }], opacity: opacityAnim },
        ]}
      >
        {isCorrect ? '✅ ¡CORRECTO!' : '❌ ¡INCORRECTO!'}
      </Animated.Text>

      <Animated.View style={[styles.card, { opacity: opacityAnim }]}>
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
      </Animated.View>

      <TouchableOpacity style={styles.primaryButton} onPress={onNextTurn}>
        <Text style={styles.primaryButtonText}>CONTINUAR</Text>
      </TouchableOpacity>
    </View>
  );
}
