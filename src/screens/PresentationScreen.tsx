import React, { useEffect, useRef } from 'react';
import { Animated, Image, Text, TouchableWithoutFeedback, View } from 'react-native';
import { colors } from '../theme/colors';

interface PresentationProps {
  onComplete: () => void;
}

export function PresentationScreen({ onComplete }: PresentationProps) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const copyrightFade = useRef(new Animated.Value(0)).current;
  const hintFade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.timing(fadeAnim, { toValue: 1, duration: 1000, useNativeDriver: true }),
      Animated.timing(copyrightFade, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.timing(hintFade, { toValue: 1, duration: 600, useNativeDriver: true }),
    ]).start();

    const timer = setTimeout(() => {
      onComplete();
    }, 10000);

    return () => clearTimeout(timer);
  }, [fadeAnim, copyrightFade, hintFade, onComplete]);

  return (
    <TouchableWithoutFeedback onPress={onComplete}>
      <View style={{ flex: 1, backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center' }}>
        <Animated.View style={{ opacity: fadeAnim, alignItems: 'center' }}>
          <Image
            source={require('../../assets/splash-icon.png')}
            style={{ width: 200, height: 200, resizeMode: 'contain', marginBottom: 30 }}
          />
          <Text style={{ fontSize: 32, fontWeight: '900', color: colors.primary, letterSpacing: 2, textAlign: 'center' }}>
            LA PIRÁMIDE
          </Text>
          <Text style={{ fontSize: 22, fontWeight: '700', color: colors.text, letterSpacing: 1, textAlign: 'center' }}>
            DEL SABER BÍBLICO
          </Text>
        </Animated.View>

        <Animated.View
          style={{
            position: 'absolute',
            bottom: 80,
            opacity: copyrightFade,
            alignItems: 'center',
          }}
        >
          <Text style={{ fontSize: 12, color: colors.textMuted, textAlign: 'center', lineHeight: 18 }}>
            © 2026 Miguel Angel Oñate
          </Text>
          <Text style={{ fontSize: 11, color: colors.textMuted, textAlign: 'center' }}>
            Todos los derechos reservados
          </Text>
        </Animated.View>

        <Animated.Text
          style={{
            position: 'absolute',
            bottom: 40,
            opacity: hintFade,
            fontSize: 13,
            color: colors.textMuted,
          }}
        >
          Toca para continuar
        </Animated.Text>
      </View>
    </TouchableWithoutFeedback>
  );
}
