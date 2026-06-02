import { useEffect, useRef, useState } from 'react';
import { Animated } from 'react-native';
import { TIME_LIMIT } from '../constants/game';

export function useTimer(onTimeout: () => void, pulseActive: boolean) {
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT);
  const [timerActive, setTimerActive] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timeoutAtRef = useRef<number | null>(null);
  const onTimeoutRef = useRef(onTimeout);

  const timerAnim = useRef(new Animated.Value(1)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  onTimeoutRef.current = onTimeout;

  function clearTimerInterval() {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }

  function stopTimer() {
    clearTimerInterval();
    timeoutAtRef.current = null;
    setTimerActive(false);
  }

  function startTimer() {
    clearTimerInterval();
    timeoutAtRef.current = Date.now() + TIME_LIMIT * 1000;
    timerAnim.setValue(1);
    setTimeLeft(TIME_LIMIT);
    setTimerActive(true);
  }

  useEffect(() => {
    if (!pulseActive) {
      pulseAnim.setValue(1);
      return undefined;
    }

    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.08,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );
    pulse.start();
    return () => pulse.stop();
  }, [pulseActive, pulseAnim]);

  useEffect(() => {
    if (!timerActive) return undefined;

    intervalRef.current = setInterval(() => {
      if (!timeoutAtRef.current) return;

      const msLeft = Math.max(0, timeoutAtRef.current - Date.now());
      const nextTimeLeft = Math.ceil(msLeft / 1000);
      const progress = msLeft / (TIME_LIMIT * 1000);

      setTimeLeft(nextTimeLeft);
      Animated.timing(timerAnim, {
        toValue: progress,
        duration: 200,
        useNativeDriver: false,
      }).start();

      if (msLeft <= 0) {
        stopTimer();
        onTimeoutRef.current();
      }
    }, 250);

    return clearTimerInterval;
  }, [timerActive, timerAnim]);

  useEffect(() => clearTimerInterval, []);

  return {
    timeLeft,
    timerAnim,
    pulseAnim,
    startTimer,
    stopTimer,
  };
}
