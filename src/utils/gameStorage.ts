import AsyncStorage from '@react-native-async-storage/async-storage';
import { GameHistory } from '../types';

const GAME_HISTORY_KEY = '@improv_game_history';

export const saveGameHistory = async (game: GameHistory): Promise<void> => {
  try {
    const history = await loadGameHistory();
    history.unshift(game); // Add to beginning
    await AsyncStorage.setItem(GAME_HISTORY_KEY, JSON.stringify(history));
  } catch (error) {
    console.error('Error saving game history:', error);
  }
};

export const loadGameHistory = async (): Promise<GameHistory[]> => {
  try {
    const data = await AsyncStorage.getItem(GAME_HISTORY_KEY);
    if (data) {
      const history = JSON.parse(data);
      // Convert timestamp strings back to Date objects
      return history.map((game: any) => ({
        ...game,
        timestamp: new Date(game.timestamp),
      }));
    }
    return [];
  } catch (error) {
    console.error('Error loading game history:', error);
    return [];
  }
};

export const deleteGameHistory = async (gameId: string): Promise<void> => {
  try {
    const history = await loadGameHistory();
    const filtered = history.filter((game) => game.id !== gameId);
    await AsyncStorage.setItem(GAME_HISTORY_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Error deleting game history:', error);
  }
};

export const clearAllGameHistory = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(GAME_HISTORY_KEY);
  } catch (error) {
    console.error('Error clearing game history:', error);
  }
};
