import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Character, GameSettings, GameHistory } from '../types';
import { CharacterDisplay } from '../components/CharacterDisplay';
import { Timer } from '../components/Timer';
import { GameControls } from '../components/GameControls';
import { RotateIcon } from '../components/RotateIcon';
import { useGameTimer } from '../hooks/useGameTimer';
import { saveGameHistory } from '../utils/gameStorage';
import { generateRandomCharacters } from '../utils/characterGenerator';
import { RootStackParamList } from '../types';
import { theme } from '../theme';

// Preserve rotation across entire app session
let sessionRotation = 0;

type GameScreenProps = NativeStackScreenProps<RootStackParamList, 'Game'>;

export const GameScreen: React.FC<GameScreenProps> = ({ navigation, route }) => {
  const { settings, characters: initialCharacters } = route.params;
  const [characters, setCharacters] = useState<Character[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(3);
  const [countdownPaused, setCountdownPaused] = useState(false);
  const [rotation, setRotation] = useState(sessionRotation);

  useEffect(() => {
    initializeGame();
  }, []);

  // Countdown timer
  useEffect(() => {
    if (countdown === null || countdown === 0 || countdownPaused) return;

    const timer = setTimeout(() => {
      if (countdown > 1) {
        setCountdown(countdown - 1);
      } else {
        setCountdown(null);
        setGameStarted(true);
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [countdown, countdownPaused]);

  const initializeGame = async () => {
    if (initialCharacters) {
      // Replay mode - use provided characters
      setCharacters(initialCharacters);
    } else {
      // New game - generate random characters
      const generated = await generateRandomCharacters(settings, settings.selectedCategories);
      if (generated.length === 0) {
        Alert.alert('Error', 'Could not load characters. Please try again.');
        navigation.goBack();
        return;
      }
      setCharacters(generated);
    }
    // Don't set gameStarted here - wait for countdown
  };

  const handleTimerEnd = useCallback(() => {
    if (currentIndex < characters.length - 1) {
      // Move to next character
      setCurrentIndex((prev) => prev + 1);
    } else {
      // Game complete
      handleGameComplete();
    }
  }, [currentIndex, characters.length]);

  const { timeLeft, isPaused, pause, resume, reset } = useGameTimer({
    initialTime: settings.displayTime,
    onTimerEnd: handleTimerEnd,
    enabled: gameStarted && characters.length > 0,
    volumeOn: settings.volumeOn,
  });

  // Reset timer when character changes
  useEffect(() => {
    if (gameStarted && characters.length > 0) {
      reset(settings.displayTime);
      // Rotation is preserved across characters and games
    }
  }, [currentIndex, gameStarted, settings.displayTime, reset]);

  const handleGameComplete = async () => {
    const gameHistory: GameHistory = {
      id: Date.now().toString(),
      timestamp: new Date(),
      characters,
      settings,
    };
    await saveGameHistory(gameHistory);

    Alert.alert('Game Complete!', 'Great job!', [
      {
        text: 'OK',
        onPress: () => navigation.navigate('Home'),
      },
    ]);
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < characters.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      handleGameComplete();
    }
  };

  if (characters.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.loadingText}>Loading...</Text>
      </SafeAreaView>
    );
  }

  // Show countdown screen
  if (countdown !== null) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => navigation.navigate('Home')}
          >
            <Text style={styles.closeButtonText}>✕</Text>
          </TouchableOpacity>
          <View style={styles.headerContent}>
            <Text style={styles.progressText}>
              0 / {characters.length}
            </Text>
            <Timer timeLeft={countdown} />
          </View>
          <TouchableOpacity
            style={styles.rotateButton}
            onPress={() => {
              const newRotation = (rotation + 90) % 360;
              sessionRotation = newRotation;
              setRotation(newRotation);
            }}
          >
            <RotateIcon size={28} color={theme.colors.text} />
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <View style={styles.countdownContainer}>
            <Text style={styles.readyText}>READY?</Text>
          </View>
        </View>

        <View style={styles.controls}>
          <GameControls
            isPaused={countdownPaused}
            onPause={() => setCountdownPaused(true)}
            onResume={() => setCountdownPaused(false)}
            onPrevious={() => {}}
            onNext={() => {
              setCountdown(null);
              setGameStarted(true);
            }}
            canGoPrevious={false}
            canGoNext={true}
          />
        </View>
      </SafeAreaView>
    );
  }

  const currentCharacter = characters[currentIndex];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.closeButton}
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={styles.closeButtonText}>✕</Text>
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={styles.progressText}>
            {currentIndex + 1} / {characters.length}
          </Text>
          <Timer timeLeft={timeLeft} />
        </View>
        <TouchableOpacity
          style={styles.rotateButton}
          onPress={() => {
            const newRotation = (rotation + 90) % 360;
            sessionRotation = newRotation;
            setRotation(newRotation);
          }}
        >
          <RotateIcon size={28} color={theme.colors.text} />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <CharacterDisplay character={currentCharacter} rotation={rotation} />
      </View>

      <View style={styles.controls}>
        <GameControls
          isPaused={isPaused}
          onPause={pause}
          onResume={resume}
          onPrevious={handlePrevious}
          onNext={handleNext}
          canGoPrevious={currentIndex > 0}
          canGoNext={currentIndex < characters.length - 1}
          isLastCharacter={currentIndex === characters.length - 1}
          onRestart={() => {
            setCurrentIndex(0);
            setGameStarted(false);
            setCountdown(3);
          }}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    padding: theme.spacing.lg,
    paddingTop: 24,
    backgroundColor: theme.colors.surface,
    borderBottomWidth: 0,
    borderBottomColor: 'transparent',
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  closeButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.md,
  },
  closeButtonText: {
    color: theme.colors.text,
    fontSize: 28,
    fontFamily: theme.fonts.body.bold,
    lineHeight: 28,
    fontWeight: '700',
  },
  headerContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rotateButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: theme.spacing.md,
  },
  progressText: {
    ...theme.typography.caption,
    marginBottom: theme.spacing.md,
  },
  content: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    overflow: 'visible',
  },
  controls: {
    padding: theme.spacing.lg,
    paddingBottom: theme.spacing.xl,
    backgroundColor: theme.colors.surface,
    borderTopWidth: 0,
    borderTopColor: 'transparent',
  },
  loadingText: {
    ...theme.typography.bodyLarge,
    textAlign: 'center',
    marginTop: 50,
    color: theme.colors.textSecondary,
  },
  countdownContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  readyText: {
    fontSize: 64,
    fontFamily: theme.fonts.heading.bold,
    color: theme.colors.text,
    textAlign: 'center',
    letterSpacing: 1,
  },
});
