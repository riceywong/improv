import { Character, GameSettings } from '../types';
import { loadCharactersFromCSV, filterCharactersByCategory } from './csvParser';

export const generateRandomCharacters = async (
  settings: GameSettings,
  selectedCategories: string[] = []
): Promise<Character[]> => {
  const allCharacters = await loadCharactersFromCSV();
  const filteredCharacters = filterCharactersByCategory(
    allCharacters,
    selectedCategories
  );

  if (filteredCharacters.length === 0) {
    return [];
  }

  // Shuffle array using Fisher-Yates algorithm
  const shuffled = [...filteredCharacters];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  // Select the required number of characters (no duplicates)
  const selected: Character[] = [];
  const usedNames = new Set<string>();

  for (const char of shuffled) {
    if (selected.length >= settings.totalCharacters) {
      break;
    }
    if (!usedNames.has(char.name)) {
      selected.push(char);
      usedNames.add(char.name);
    }
  }

  return selected;
};
