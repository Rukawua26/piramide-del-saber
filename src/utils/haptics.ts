import { Platform } from 'react-native';
import * as Haptics from 'expo-haptics';

function runHaptic(effect: () => Promise<void>) {
  if (Platform.OS === 'web') return;

  void effect().catch((error) => {
    console.warn('No se pudo ejecutar haptic feedback:', error);
  });
}

export function hapticSelection() {
  runHaptic(() => Haptics.selectionAsync());
}

export function hapticLightImpact() {
  runHaptic(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light));
}

export function hapticMediumImpact() {
  runHaptic(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium));
}

export function hapticSuccess() {
  runHaptic(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success));
}

export function hapticWarning() {
  runHaptic(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning));
}

export function hapticError() {
  runHaptic(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error));
}
