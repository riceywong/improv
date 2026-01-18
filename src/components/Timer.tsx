import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../theme';

interface TimerProps {
  timeLeft: number;
}

export const Timer: React.FC<TimerProps> = ({ timeLeft }) => {
  const isRed = timeLeft <= 3;
  return (
    <View style={styles.container}>
      <Text style={[styles.timerText, isRed && styles.timerTextRed]}>
        {timeLeft}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  timerText: {
    fontSize: 36,
    fontFamily: theme.fonts.heading.bold,
    color: theme.colors.text,
    letterSpacing: 0.5,
  },
  timerTextRed: {
    color: '#B75200',
  },
});
