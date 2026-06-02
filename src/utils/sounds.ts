import type { AudioPlayer } from 'expo-audio';
import selectSound from '../assets/sounds/select.wav';
import correctSound from '../assets/sounds/correct.wav';
import wrongSound from '../assets/sounds/wrong.wav';
import warningSound from '../assets/sounds/warning.wav';
import victorySound from '../assets/sounds/victory.wav';

type SoundEffect = 'select' | 'correct' | 'wrong' | 'warning' | 'victory';

const soundAssets: Record<SoundEffect, number> = {
  select: selectSound,
  correct: correctSound,
  wrong: wrongSound,
  warning: warningSound,
  victory: victorySound,
};

const players: Partial<Record<SoundEffect, AudioPlayer>> = {};
let hasConfiguredAudio = false;

async function configureAudio() {
  if (hasConfiguredAudio) return;
  hasConfiguredAudio = true;

  try {
    const { setAudioModeAsync } = await import('expo-audio');
    await setAudioModeAsync({
      allowsRecording: false,
      interruptionMode: 'mixWithOthers',
      playsInSilentMode: true,
      shouldPlayInBackground: false,
      shouldRouteThroughEarpiece: false,
    });
  } catch (error) {
    console.warn('No se pudo configurar el modo de audio:', error);
  }
}

async function getPlayer(effect: SoundEffect) {
  if (!players[effect]) {
    const { createAudioPlayer } = await import('expo-audio');
    players[effect] = createAudioPlayer(soundAssets[effect], {
      keepAudioSessionActive: false,
      updateInterval: 1000,
    });
    players[effect].volume = 0.55;
  }

  return players[effect];
}

export async function playSound(effect: SoundEffect) {
  try {
    await configureAudio();
    const player = await getPlayer(effect);
    await player.seekTo(0);
    await player.play();
  } catch (error) {
    console.warn('No se pudo reproducir sonido:', error);
  }
}
