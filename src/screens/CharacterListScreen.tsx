import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Character, RootStackParamList } from '../types';
import {
  loadCharactersFromCSV,
  getAllCategories,
  filterCharactersByCategory,
} from '../utils/csvParser';
import { theme } from '../theme';

type CharacterListScreenProps = NativeStackScreenProps<RootStackParamList, 'CharacterList'>;

export const CharacterListScreen: React.FC<CharacterListScreenProps> = ({
  navigation,
}) => {
  const [allCharacters, setAllCharacters] = useState<Character[]>([]);
  const [filteredCharacters, setFilteredCharacters] = useState<Character[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['All']);

  useEffect(() => {
    loadCharacters();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [selectedCategories, allCharacters]);

  const loadCharacters = async () => {
    const chars = await loadCharactersFromCSV();
    setAllCharacters(chars);
    setFilteredCharacters(chars);
    const allCats = getAllCategories(chars);
    setCategories(['All', ...allCats]);
  };

  const applyFilters = () => {
    if (selectedCategories.includes('All') || selectedCategories.length === 0) {
      setFilteredCharacters(allCharacters);
    } else {
      const filtered = filterCharactersByCategory(
        allCharacters,
        selectedCategories
      );
      setFilteredCharacters(filtered);
    }
  };

  const toggleCategory = (category: string) => {
    if (category === 'All') {
      setSelectedCategories(['All']);
    } else {
      setSelectedCategories((prev) => {
        const newSelection = prev.filter((c) => c !== 'All');
        if (newSelection.includes(category)) {
          const filtered = newSelection.filter((c) => c !== category);
          return filtered.length === 0 ? ['All'] : filtered;
        } else {
          return [...newSelection, category];
        }
      });
    }
  };

  const renderCharacter = ({ item }: { item: Character }) => (
    <View style={styles.characterItem}>
      <Text style={styles.characterName}>{item.name}</Text>
      <Text style={styles.characterCategories}>
        {item.categories.join(', ')}
      </Text>
    </View>
  );

  const renderCategoryButton = (category: string) => {
    const isSelected =
      category === 'All'
        ? selectedCategories.includes('All')
        : selectedCategories.includes(category);
    return (
      <TouchableOpacity
        key={category}
        style={[
          styles.categoryButton,
          isSelected && styles.categoryButtonSelected,
        ]}
        onPress={() => toggleCategory(category)}
      >
        <Text
          style={[
            styles.categoryButtonText,
            isSelected && styles.categoryButtonTextSelected,
          ]}
        >
          {category.charAt(0).toUpperCase() + category.slice(1)}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Characters</Text>
      </View>

      <View style={styles.filtersContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filtersScroll}
        >
          {categories.map(renderCategoryButton)}
        </ScrollView>
      </View>

      <FlatList
        data={filteredCharacters}
        renderItem={renderCharacter}
        keyExtractor={(item, index) => `${item.name}-${index}`}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No characters found</Text>
        }
      />
    </View>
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
    borderBottomWidth: 0,
    borderBottomColor: 'transparent',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.md,
  },
  backButtonText: {
    color: theme.colors.text,
    fontSize: 28,
    fontFamily: theme.fonts.body.regular,
    lineHeight: 28,
    fontWeight: '400',
  },
  title: {
    ...theme.typography.h2,
  },
  filtersContainer: {
    borderBottomWidth: 0,
    borderBottomColor: 'transparent',
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.md,
    backgroundColor: theme.colors.surface,
  },
  filtersScroll: {
    paddingHorizontal: theme.spacing.lg,
    gap: theme.spacing.sm,
  },
  categoryButton: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.background,
    borderWidth: 0,
    borderColor: 'transparent',
  },
  categoryButtonSelected: {
    backgroundColor: theme.colors.text,
    borderColor: 'transparent',
  },
  categoryButtonText: {
    ...theme.typography.caption,
    fontSize: 15,
  },
  categoryButtonTextSelected: {
    color: theme.colors.surface,
    fontFamily: theme.fonts.body.semiBold,
  },
  listContent: {
    padding: theme.spacing.lg,
    paddingTop: theme.spacing.md,
  },
  characterItem: {
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.sm,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    borderWidth: 0,
    borderColor: 'transparent',
  },
  characterName: {
    ...theme.typography.h3,
    marginBottom: theme.spacing.sm,
    flexShrink: 1,
  },
  characterCategories: {
    ...theme.typography.caption,
    fontSize: 15,
    lineHeight: 20,
  },
  emptyText: {
    ...theme.typography.bodyLarge,
    textAlign: 'center',
    marginTop: 60,
    color: theme.colors.textSecondary,
  },
});
