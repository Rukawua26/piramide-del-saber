import React, { useEffect, useRef } from 'react';
import { Animated, Text, TouchableOpacity, View } from 'react-native';
import { styles } from '../styles/gameStyles';
import { colors } from '../theme/colors';
import { GameState } from '../types/game';

interface IntroProps {
  updateState: (updater: Partial<GameState> | ((prev: GameState) => GameState)) => void;
}

export function IntroScreen({ updateState }: IntroProps) {
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const logoScale = useRef(new Animated.Value(0.5)).current;
  const titleOpacity = useRef(new Animated.Value(0)).current;
  const subtitleOpacity = useRef(new Animated.Value(0)).current;
  const buttonsOpacity = useRef(new Animated.Value(0)).current;
  const buttonsTranslate = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(logoOpacity, { toValue: 1, duration: 600, useNativeDriver: true }),
        Animated.spring(logoScale, { toValue: 1, friction: 4, useNativeDriver: true }),
      ]),
      Animated.timing(titleOpacity, { toValue: 1, duration: 400, useNativeDriver: true }),
      Animated.timing(subtitleOpacity, { toValue: 1, duration: 400, useNativeDriver: true }),
      Animated.parallel([
        Animated.timing(buttonsOpacity, { toValue: 1, duration: 500, useNativeDriver: true }),
        Animated.timing(buttonsTranslate, { toValue: 0, duration: 500, useNativeDriver: true }),
      ]),
    ]).start();
  }, [logoOpacity, logoScale, titleOpacity, subtitleOpacity, buttonsOpacity, buttonsTranslate]);

  return (
    <View style={styles.centerContainer}>
      <Animated.Text style={[styles.logo, { opacity: logoOpacity, transform: [{ scale: logoScale }] }]}>
        🏛️
      </Animated.Text>
      <Animated.Text style={[styles.title, { opacity: titleOpacity }]}>LA PIRÁMIDE</Animated.Text>
      <Animated.Text style={[styles.subtitle, { opacity: subtitleOpacity }]}>DEL SABER BÍBLICO</Animated.Text>
      <Text style={styles.tagline}>Edición de Estudio</Text>

      <Animated.View
        style={[
          styles.buttonGroup,
          { opacity: buttonsOpacity, transform: [{ translateY: buttonsTranslate }] },
        ]}
      >
        <TouchableOpacity style={styles.primaryButton} onPress={() => updateState({ phase: 'config' })}>
          <Text style={styles.primaryButtonText}>⚔️ NUEVA PARTIDA</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryButton} onPress={() => updateState({ phase: 'instructions' })}>
          <Text style={styles.secondaryButtonText}>📖 REGLAS DEL JUEGO</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}
