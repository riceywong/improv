import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { theme } from '../theme';
import { PauseIcon } from './PauseIcon';
import { PlayIcon } from './PlayIcon';
import { RestartIcon } from './RestartIcon';

interface GameControlsProps {
  isPaused: boolean;
  onPause: () => void;
  onResume: () => void;
  onPrevious: () => void;
  onNext: () => void;
  canGoPrevious: boolean;
  canGoNext: boolean;
  isLastCharacter?: boolean;
  onRestart?: () => void;
}

export const GameControls: React.FC<GameControlsProps> = ({
  isPaused,
  onPause,
  onResume,
  onPrevious,
  onNext,
  canGoPrevious,
  canGoNext,
  isLastCharacter = false,
  onRestart,
}) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.button, !canGoPrevious && styles.buttonDisabled]}
        onPress={onPrevious}
        disabled={!canGoPrevious}
      >
        <Text style={styles.buttonText}>←</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={isPaused ? onResume : onPause}
      >
        {isPaused ? (
          <PlayIcon size={24} color={theme.colors.surface} />
        ) : (
          <PauseIcon size={24} color={theme.colors.surface} />
        )}
      </TouchableOpacity>

      {isLastCharacter ? (
        <TouchableOpacity
          style={styles.button}
          onPress={onRestart}
        >
          <RestartIcon size={24} color={theme.colors.surface} />
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          style={[styles.button, !canGoNext && styles.buttonDisabled]}
          onPress={onNext}
          disabled={!canGoNext}
        >
          <Text style={styles.buttonText}>→</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: theme.spacing.sm,
    gap: theme.spacing.md,
  },
  button: {
    backgroundColor: '#403E3F',
    width: 56,
    height: 56,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDisabled: {
    backgroundColor: theme.colors.disabled,
    opacity: 0.5,
  },
  buttonText: {
    color: theme.colors.surface,
    fontSize: 24,
    fontFamily: theme.fonts.body.semiBold,
  },
});
