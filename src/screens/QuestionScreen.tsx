import React from 'react';
import { Animated, Text, TouchableOpacity, View } from 'react-native';
import { styles } from '../styles/gameStyles';
import { colors } from '../theme/colors';
import { GameState } from '../types/game';

interface QuestionProps {
  state: GameState;
  timeLeft: number;
  timerAnim: Animated.Value;
  onOptionSelect: (optionIndex: number) => void;
}

export function QuestionScreen({ state, timeLeft, timerAnim, onOptionSelect }: QuestionProps) {
  if (!state.activeQuestion) return null;

  const responderName = state.currentResponder === 'A' ? state.teamA : state.teamB;
  const responderColor = state.currentResponder === 'A' ? colors.secondary : colors.danger;

  return (
    <View style={styles.questionContainer}>
      <View style={styles.questionHeader}>
        <Text style={styles.questionCategory}>
          📂 {state.activeQuestion.category} · 📖 {state.activeQuestion.book}
        </Text>
        <Text style={styles.questionLevelBadge}>Piso {state.activeQuestion.level}</Text>
      </View>

      <View style={[styles.responderBadge, { backgroundColor: responderColor }]}>
        <Text style={styles.responderBadgeText}>
          {state.isRoboAttempt
            ? `🔄 ROBO DE PUNTOS: ${responderName}`
            : state.isGoldenRobo
              ? `🧲 IMÁN ACTIVADO: ${responderName}`
              : `🎯 RESPONDE: ${responderName}`}
        </Text>
      </View>

      <View style={styles.timerContainer}>
        <View style={styles.timerBackground}>
          <Animated.View
            style={[
              styles.timerFill,
              {
                width: timerAnim.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }),
                backgroundColor: timeLeft < 10 ? colors.danger : colors.primary,
              },
            ]}
          />
        </View>
        <Text style={[styles.timerText, { color: timeLeft < 10 ? colors.danger : colors.text }]}>⏳ 00:{timeLeft < 10 ? `0${timeLeft}` : timeLeft}</Text>
      </View>

      <View style={styles.questionCard}>
        <Text style={styles.questionText}>{state.activeQuestion.question}</Text>
      </View>

      <View style={styles.optionsList}>
        {state.activeQuestion.options.map((option, index) => {
          const isSelected = state.selectedOptionIndex === index;

          return (
            <TouchableOpacity
              key={option}
              style={[styles.optionButton, isSelected ? styles.optionButtonSelected : null]}
              onPress={() => onOptionSelect(index)}
              disabled={state.selectedOptionIndex !== null}
            >
              <Text style={[styles.optionLabel, isSelected ? styles.optionLabelSelected : null]}>
                {['A', 'B', 'C', 'D'][index]}
              </Text>
              <Text style={[styles.optionText, isSelected ? styles.optionTextSelected : null]}>{option}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}
