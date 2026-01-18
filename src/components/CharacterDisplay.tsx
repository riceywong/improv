import React, { useState, useMemo, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, LayoutChangeEvent, TextLayoutEventData } from 'react-native';
import { Character } from '../types';
import { theme } from '../theme';

interface CharacterDisplayProps {
  character: Character | null;
  rotation?: number;
}

const MAX_FONT_SIZE = 64;
const MIN_FONT_SIZE = 12;

export const CharacterDisplay: React.FC<CharacterDisplayProps> = ({ character, rotation = 0 }) => {
  const [containerWidth, setContainerWidth] = useState(0);
  const [fontSize, setFontSize] = useState(MAX_FONT_SIZE);
  const isAdjustingRef = useRef(false);

  const handleContainerLayout = (event: LayoutChangeEvent) => {
    const { width } = event.nativeEvent.layout;
    // Reduced padding: using md (16px) instead of xl (32px) on each side
    const availableWidth = width - (theme.spacing.md * 2);
    setContainerWidth(availableWidth);
  };

  // Check if name has multiple words (contains space)
  const hasMultipleWords = useMemo(() => {
    return character?.name.includes(' ') || false;
  }, [character?.name]);

  // Calculate initial font size based on container width and text length (like CSS calc)
  const calculatedFontSize = useMemo(() => {
    if (!character || containerWidth === 0) {
      return MAX_FONT_SIZE;
    }

    const text = character.name.toUpperCase();
    
    // For multi-word names, use a larger base size and allow wrapping
    if (hasMultipleWords) {
      // Calculate based on the longer word
      const words = text.split(' ');
      const longestWord = words.reduce((a, b) => a.length > b.length ? a : b);
      const textLength = longestWord.length;
      
      // Use a more generous calculation for multi-word (they can wrap)
      const charWidthFactor = 0.65;
      const letterSpacingPerChar = 1;
      const availableForChars = containerWidth - (textLength * letterSpacingPerChar);
      const calculatedSize = availableForChars / (textLength * charWidthFactor);
      
      // Use larger size since wrapping is allowed
      const clampedSize = Math.max(MIN_FONT_SIZE, Math.min(MAX_FONT_SIZE, calculatedSize * 0.95));
      return clampedSize;
    }
    
    // Single word: calculate to fit on one line
    const textLength = text.length;
    const charWidthFactor = 0.7;
    const letterSpacingPerChar = 1;
    const availableForChars = containerWidth - (textLength * letterSpacingPerChar);
    const calculatedSize = availableForChars / (textLength * charWidthFactor);
    const clampedSize = Math.max(MIN_FONT_SIZE, Math.min(MAX_FONT_SIZE, calculatedSize * 0.90));
    
    return clampedSize;
  }, [character?.name, containerWidth, hasMultipleWords]);

  // Update fontSize when calculation changes
  useEffect(() => {
    setFontSize(calculatedFontSize);
    isAdjustingRef.current = false;
  }, [calculatedFontSize]);

  // Fine-tune based on actual rendered width (only for single words)
  const handleTextLayout = (event: { nativeEvent: TextLayoutEventData }) => {
    if (containerWidth === 0 || isAdjustingRef.current || hasMultipleWords) return;

    const { lines } = event.nativeEvent;
    if (lines.length === 0) return;

    // For single words, if text wrapped to multiple lines, scale down
    if (lines.length > 1) {
      isAdjustingRef.current = true;
      const newFontSize = Math.max(MIN_FONT_SIZE, fontSize * 0.75);
      setFontSize(newFontSize);
      setTimeout(() => {
        isAdjustingRef.current = false;
      }, 10);
      return;
    }

    const textWidth = lines[0].width;
    const availableWidth = containerWidth;

    // If text still overflows, scale down
    if (textWidth > availableWidth && fontSize > MIN_FONT_SIZE) {
      isAdjustingRef.current = true;
      const scaleFactor = availableWidth / textWidth;
      const newFontSize = Math.max(MIN_FONT_SIZE, fontSize * scaleFactor * 0.98);
      setFontSize(newFontSize);
      setTimeout(() => {
        isAdjustingRef.current = false;
      }, 10);
    }
  };

  if (!character) {
    return null;
  }

  return (
    <View style={styles.container} onLayout={handleContainerLayout}>
      {containerWidth > 0 && (
        <Text
          style={[
            styles.characterText,
            {
              transform: [{ rotate: `${rotation}deg` }],
              fontSize: fontSize,
              width: containerWidth,
            },
          ]}
          numberOfLines={hasMultipleWords ? 2 : 1}
          onTextLayout={handleTextLayout}
        >
          {character.name.toUpperCase()}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.md,
    width: '100%',
    overflow: 'visible',
  },
  characterText: {
    fontSize: 64,
    fontFamily: theme.fonts.heading.bold,
    color: theme.colors.text,
    textAlign: 'center',
    letterSpacing: 1,
    flexWrap: 'nowrap',
    includeFontPadding: false,
  },
});
