export interface Character {
  name: string;
  categories: string[];
}

export interface GameSettings {
  displayTime: number; // 1-60 seconds
  totalCharacters: number; // 1-30 characters
  selectedCategories: string[]; // Character category filters
  volumeOn: boolean; // Sound enabled/disabled
}

export interface GameHistory {
  id: string;
  timestamp: Date;
  characters: Character[];
  settings: GameSettings;
}

export type RootStackParamList = {
  Home: undefined;
  Game: {
    settings: GameSettings;
    characters: Character[] | null;
  };
  CharacterList: undefined;
};
