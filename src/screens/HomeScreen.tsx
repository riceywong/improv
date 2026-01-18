import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  Image,
  useWindowDimensions,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { GameSettings, GameHistory, RootStackParamList } from '../types';
import { loadGameHistory } from '../utils/gameStorage';
import { theme } from '../theme';
import { SoundIcon } from '../components/SoundIcon';
import { SwordsIcon } from '../components/SwordsIcon';
import { TabCorner } from '../components/TabCorner';

type HomeScreenProps = NativeStackScreenProps<RootStackParamList, 'Home'>;

const CATEGORIES = [
  { id: 'human', label: 'Human' },
  { id: 'animal', label: 'Animal' },
  { id: 'fantasy', label: 'Fantasy' },
  { id: 'scifi', label: 'Sci-Fi' },
  { id: 'profession', label: 'Profession' },
  { id: 'historical', label: 'Historical' },
  { id: 'family', label: 'Family' },
  { id: 'age', label: 'Age' },
];

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const { height: windowHeight } = useWindowDimensions();
  const [displayTime, setDisplayTime] = useState(10);
  const [totalCharacters, setTotalCharacters] = useState(10);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(CATEGORIES.map(c => c.id));
  const [gameHistory, setGameHistory] = useState<GameHistory[]>([]);
  const [volumeOn, setVolumeOn] = useState(true);

  const toggleCategory = (categoryId: string) => {
    setSelectedCategories((prev) => {
      if (prev.includes(categoryId)) {
        // Don't allow deselecting all categories
        if (prev.length === 1) return prev;
        return prev.filter((c) => c !== categoryId);
      }
      return [...prev, categoryId];
    });
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    const history = await loadGameHistory();
    setGameHistory(history);
  };

  const handleStartNewGame = () => {
    const settings: GameSettings = {
      displayTime,
      totalCharacters,
      selectedCategories,
      volumeOn,
    };
    navigation.navigate('Game', { settings, characters: null });
  };

  const handleReplayGame = () => {
    if (gameHistory.length === 0) {
      Alert.alert('No Games', 'You have no previous games to replay.');
      return;
    }

    // Show list of games
    const gameTitles = gameHistory.map(
      (game, index) =>
        `${index + 1}. ${game.timestamp.toLocaleDateString()} ${game.timestamp.toLocaleTimeString()}`
    );

    Alert.alert(
      'Select Game to Replay',
      gameTitles.join('\n'),
      [
        ...gameHistory.map((game, index) => ({
          text: `${index + 1}`,
          onPress: () => {
            navigation.navigate('Game', {
              settings: game.settings,
              characters: game.characters,
            });
          },
        })),
        { text: 'Cancel', style: 'cancel' },
      ],
      { cancelable: true }
    );
  };

  const handleViewCharacters = () => {
    navigation.navigate('CharacterList');
  };

  return (
    <View style={styles.screenContainer}>
      <View style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: windowHeight * 0.5,
        overflow: 'hidden',
      }}>
        <Image 
          source={require('../../assets/background.png')} 
          style={{
            width: '100%',
            height: '100%',
            resizeMode: 'cover',
          } as any}
        />
      </View>
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <View style={styles.mainContainer}>
          <View style={styles.tabContainer}>
            <View style={styles.tab}>
              <Text style={styles.tabText}>Character game</Text>
              <View style={styles.tabCorner}>
                <TabCorner />
              </View>
            </View>
          </View>

          <View style={styles.tabContent}>
          <Text style={styles.sectionTitle}>
            Practice the 10 character improv game with randomised characters. 🧝‍♀️👨‍🚒🧛‍♀️👩‍🔬🥷
          </Text>
          <View style={styles.sectionDivider} />

          <View style={styles.settingsSection}>
        <View style={styles.sentenceContainer}>
          <View style={styles.sentenceRow}>
            <Text style={styles.sentenceText}>Show</Text>
            <View style={styles.stepper}>
              <TouchableOpacity
                style={styles.stepperButton}
                onPress={() => setTotalCharacters(Math.max(1, totalCharacters - 1))}
                disabled={totalCharacters <= 1}
              >
                <Text style={[styles.stepperButtonText, totalCharacters <= 1 && styles.stepperButtonDisabled]}>−</Text>
              </TouchableOpacity>
              <TextInput
                style={styles.stepperValue}
                value={String(totalCharacters)}
                onChangeText={(text) => {
                  const num = parseInt(text, 10);
                  if (!isNaN(num)) {
                    setTotalCharacters(Math.min(30, Math.max(1, num)));
                  } else if (text === '') {
                    setTotalCharacters(1);
                  }
                }}
                keyboardType="number-pad"
                selectTextOnFocus
                maxLength={2}
              />
              <TouchableOpacity
                style={styles.stepperButton}
                onPress={() => setTotalCharacters(Math.min(30, totalCharacters + 1))}
                disabled={totalCharacters >= 30}
              >
                <Text style={[styles.stepperButtonText, totalCharacters >= 30 && styles.stepperButtonDisabled]}>+</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.sentenceText}>characters,</Text>
          </View>
          <View style={styles.sentenceRow}>
            <Text style={styles.sentenceText}>for</Text>
            <View style={styles.stepper}>
              <TouchableOpacity
                style={styles.stepperButton}
                onPress={() => setDisplayTime(Math.max(1, displayTime - 1))}
                disabled={displayTime <= 1}
              >
                <Text style={[styles.stepperButtonText, displayTime <= 1 && styles.stepperButtonDisabled]}>−</Text>
              </TouchableOpacity>
              <TextInput
                style={styles.stepperValue}
                value={String(displayTime)}
                onChangeText={(text) => {
                  const num = parseInt(text, 10);
                  if (!isNaN(num)) {
                    setDisplayTime(Math.min(60, Math.max(1, num)));
                  } else if (text === '') {
                    setDisplayTime(1);
                  }
                }}
                keyboardType="number-pad"
                selectTextOnFocus
                maxLength={2}
              />
              <TouchableOpacity
                style={styles.stepperButton}
                onPress={() => setDisplayTime(Math.min(60, displayTime + 1))}
                disabled={displayTime >= 60}
              >
                <Text style={[styles.stepperButtonText, displayTime >= 60 && styles.stepperButtonDisabled]}>+</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.sentenceText}>seconds each.</Text>
          </View>
        </View>

        <View style={styles.settingRow}>
          <View style={styles.categoriesHeader}>
            <Text style={styles.sentenceText}>From these categories</Text>
            {selectedCategories.length < CATEGORIES.length && (
              <TouchableOpacity
                style={styles.clearAllChip}
                onPress={() => setSelectedCategories(CATEGORIES.map(c => c.id))}
              >
                <Text style={styles.clearAllText}>Reset</Text>
              </TouchableOpacity>
            )}
          </View>
          <View style={styles.categoryFilters}>
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategories.includes(category.id);
              return (
                <TouchableOpacity
                  key={category.id}
                  style={[
                    styles.categoryChip,
                    isSelected && styles.categoryChipSelected,
                  ]}
                  onPress={() => toggleCategory(category.id)}
                  activeOpacity={1}
                >
                  <Text
                    style={[
                      styles.categoryChipText,
                      isSelected && styles.categoryChipTextSelected,
                    ]}
                  >
                    {category.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </View>

          <TouchableOpacity
            style={styles.soundButton}
            onPress={() => setVolumeOn(!volumeOn)}
            activeOpacity={1}
          >
            <View style={styles.soundButtonSpacer} />
            <Text style={styles.soundButtonText}>{volumeOn ? 'Alarm is on' : 'Alarm is off'}</Text>
            <View style={styles.soundButtonIconContainer}>
              <SoundIcon size={24} color={theme.colors.text} muted={!volumeOn} />
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.tertiaryButton}
            onPress={handleViewCharacters}
            activeOpacity={1}
          >
            <Text style={styles.tertiaryButtonText}>View character list</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>

    <TouchableOpacity
      style={styles.floatingButton}
      onPress={handleStartNewGame}
    >
      <View style={styles.floatingButtonSpacer} />
      <Text style={styles.floatingButtonText}>Begin game</Text>
      <View style={styles.floatingButtonIconContainer}>
        <SwordsIcon size={24} color={theme.colors.surface} />
      </View>
    </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: '#C4B9A8',
    position: 'relative',
  } as any,
  backgroundContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    overflow: 'hidden',
  },
  backgroundImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  } as any,
  container: {
    flex: 1,
  },
  content: {
    paddingTop: 36,
    flexGrow: 1,
  },
  mainContainer: {
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    marginTop: 0,
    flex: 1,
  },
  settingsSection: {
    marginBottom: 1,
    padding: theme.spacing.lg,
    paddingBottom: theme.spacing.lg,
    backgroundColor: theme.colors.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    borderWidth: 0,
  },
  sectionTitle: {
    fontFamily: theme.fonts.body.medium,
    fontSize: 12,
    color: 'rgba(0,0,0,0.5)',
    marginBottom: 20,
    textAlign: 'left',
  },
  sectionDivider: {
    height: 0,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
    borderStyle: 'dashed',
    marginBottom: 20,
  },
  tabContainer: {
    flexDirection: 'row',
    width: 'fit-content' as any,
  },
  tab: {
    backgroundColor: '#E9E6DF',
    height: 32,
    paddingHorizontal: 20,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  } as any,
  tabCorner: {
    position: 'absolute',
    bottom: 0,
    right: -18,
  } as any,
  tabText: {
    color: '#B75200',
    fontFamily: theme.fonts.mono.medium,
    fontSize: 14,
    textTransform: 'uppercase',
  },
  tabContent: {
    backgroundColor: '#E9E6DF',
    borderTopRightRadius: 24,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    borderTopLeftRadius: 0,
    padding: 20,
    flex: 1,
  },
  settingRow: {
    marginBottom: 0,
  },
  categoriesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  settingLabel: {
    ...theme.typography.bodyLarge,
    fontSize: 14,
    textAlign: 'center',
    marginBottom: theme.spacing.sm,
  },
  sentenceContainer: {
    marginBottom: theme.spacing.lg,
    gap: 4,
  },
  sentenceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 2,
  },
  sentenceText: {
    fontSize: 16,
    color: theme.colors.text,
    fontFamily: theme.fonts.body.regular,
    marginRight: 8,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F7F4ED',
    borderRadius: 10,
    paddingTop: 2,
    paddingBottom: 2,
    paddingHorizontal: 4,
    borderWidth: 1,
    borderColor: '#D4D1CA',
    marginRight: 8,
    flexGrow: 0,
    flexShrink: 0,
  },
  stepperButton: {
    width: 24,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepperButtonText: {
    fontSize: 20,
    color: theme.colors.text,
    fontFamily: theme.fonts.body.regular,
  },
  stepperValue: {
    fontSize: 16,
    color: theme.colors.text,
    fontFamily: theme.fonts.body.regular,
    textAlign: 'center',
    width: 28,
  },
  stepperButtonDisabled: {
    color: theme.colors.disabled,
  },
  categoryFilters: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    gap: 4,
  },
  categoryChip: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 10,
    backgroundColor: '#F7F4ED',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  categoryChipSelected: {
    borderColor: '#D4D1CA',
  },
  categoryChipText: {
    fontFamily: theme.fonts.body.semiBold,
    fontSize: 10,
    color: theme.colors.textSecondary,
    textDecorationLine: 'line-through',
    opacity: 0.5,
  },
  categoryChipTextSelected: {
    color: theme.colors.text,
    textDecorationLine: 'none',
    opacity: 1,
  },
  clearAllChip: {
  },
  clearAllText: {
    fontFamily: theme.fonts.body.semiBold,
    fontSize: 10,
    color: theme.colors.text,
    opacity: 0.5,
  },
  tertiaryButton: {
    padding: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 56,
    marginBottom: 24,
  },
  tertiaryButtonText: {
    fontFamily: theme.fonts.body.medium,
    fontSize: 16,
    color: theme.colors.text,
  },
  button: {
    backgroundColor: theme.colors.buttonPrimary,
    padding: theme.spacing.md,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.sm,
  },
  floatingButton: {
    position: 'absolute',
    bottom: 40,
    left: 20,
    right: 20,
    backgroundColor: theme.colors.buttonPrimary,
    padding: theme.spacing.md,
    borderRadius: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.1,
    shadowRadius: 32,
    elevation: 8,
  },
  floatingButtonSpacer: {
    width: 24,
  },
  floatingButtonIconContainer: {
    width: 24,
    alignItems: 'center',
  },
  floatingButtonText: {
    fontFamily: theme.fonts.body.medium,
    fontSize: 16,
    color: theme.colors.surface,
    textAlign: 'center',
    flex: 1,
  },
  soundButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderRadius: 0,
    marginBottom: 1,
  },
  soundButtonSpacer: {
    width: 24,
  },
  soundButtonIconContainer: {
    width: 24,
    alignItems: 'center',
  },
  soundButtonText: {
    fontFamily: theme.fonts.body.medium,
    fontSize: 16,
    color: theme.colors.text,
    textAlign: 'center',
    flex: 1,
  },
  buttonSecondary: {
    backgroundColor: theme.colors.background,
    borderWidth: 0,
    flex: 1,
    paddingHorizontal: theme.spacing.sm,
    marginBottom: 0,
  },
  buttonText: {
    fontFamily: theme.fonts.body.medium,
    fontSize: 16,
    color: theme.colors.surface,
  },
  buttonTextSecondary: {
    fontFamily: theme.fonts.body.regular,
    fontSize: 14,
    color: 'rgba(0, 0, 0, 0.5)',
    textAlign: 'center',
  },
});
