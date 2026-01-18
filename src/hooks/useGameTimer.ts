import { useState, useEffect, useRef, useCallback } from 'react';
import { Audio } from 'expo-av';

interface UseGameTimerProps {
  initialTime: number;
  onTimerEnd: () => void;
  enabled: boolean;
  volumeOn?: boolean;
}

export const useGameTimer = ({ initialTime, onTimerEnd, enabled, volumeOn = true }: UseGameTimerProps) => {
  const [timeLeft, setTimeLeft] = useState(initialTime);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const soundRef = useRef<Audio.Sound | null>(null);

  // Load sound effect
  useEffect(() => {
    const loadSound = async () => {
      try {
        // Try to load the sound file, but don't fail if it doesn't exist
        const { sound } = await Audio.Sound.createAsync(
          require('../../assets/timer-beep.mp3')
        );
        soundRef.current = sound;
      } catch (error) {
        // Sound file not found or couldn't load - app will work without sound
        console.warn('Timer sound not available. Add timer-beep.mp3 to assets folder for sound effects.');
        soundRef.current = null;
      }
    };
    loadSound();

    return () => {
      if (soundRef.current) {
        soundRef.current.unloadAsync().catch(console.error);
      }
    };
  }, []);

  // Reset timer when initialTime changes
  useEffect(() => {
    setTimeLeft(initialTime);
  }, [initialTime]);

  // Timer countdown logic
  useEffect(() => {
    if (!enabled || isPaused || timeLeft <= 0) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          // Play sound and trigger callback (only if volume is on)
          if (volumeOn && soundRef.current) {
            soundRef.current.replayAsync().catch(() => {
              // Ignore sound playback errors
            });
          }
          setTimeout(() => {
            onTimerEnd();
          }, 100);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [enabled, isPaused, timeLeft, onTimerEnd, volumeOn]);

  const pause = useCallback(() => {
    setIsPaused(true);
  }, []);

  const resume = useCallback(() => {
    setIsPaused(false);
  }, []);

  const reset = useCallback((newTime?: number) => {
    setTimeLeft(newTime ?? initialTime);
    setIsPaused(false);
  }, [initialTime]);

  return {
    timeLeft,
    isPaused,
    pause,
    resume,
    reset,
  };
};
