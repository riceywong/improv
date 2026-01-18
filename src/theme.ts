// Cursor Design System Theme
// Based on https://cursor.com/docs design principles

export const fonts = {
  // DM Sans for all text
  heading: {
    regular: 'DMSans_400Regular',
    medium: 'DMSans_500Medium',
    semiBold: 'DMSans_600SemiBold',
    bold: 'DMSans_700Bold',
    extraBold: 'DMSans_700Bold',
    black: 'DMSans_700Bold',
  },
  body: {
    regular: 'DMSans_400Regular',
    medium: 'DMSans_500Medium',
    semiBold: 'DMSans_600SemiBold',
    bold: 'DMSans_700Bold',
  },
  mono: {
    regular: 'DMMono_400Regular',
    medium: 'DMMono_500Medium',
  },
};

export const theme = {
  colors: {
    background: '#E9E6DF', // Warm off-white background
    surface: '#F7F4ED', // Warm off-white for cards/surfaces
    text: '#26251E', // Dark charcoal text
    textSecondary: '#666666', // Secondary text
    primary: '#F54E00', // Bold orange accent
    secondary: '#34785C', // Green accent
    buttonPrimary: '#403E3F', // Dark charcoal button
    border: '#E0E0E0', // Light border
    borderLight: '#F0F0F0', // Very light border
    disabled: '#CCCCCC', // Disabled state
  },
  fonts,
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  borderRadius: {
    sm: 16,
    md: 16,
    lg: 16,
    full: 9999,
  },
  typography: {
    h1: {
      fontSize: 32,
      fontFamily: fonts.heading.regular,
      letterSpacing: -0.5,
      color: '#26251E',
    },
    h2: {
      fontSize: 24,
      fontFamily: fonts.heading.regular,
      letterSpacing: -0.3,
      color: '#26251E',
    },
    h3: {
      fontSize: 20,
      fontFamily: fonts.heading.semiBold,
      color: '#26251E',
    },
    body: {
      fontSize: 16,
      fontFamily: fonts.body.regular,
      color: '#26251E',
    },
    bodyLarge: {
      fontSize: 18,
      fontFamily: fonts.heading.regular,
      color: '#26251E',
    },
    caption: {
      fontSize: 14,
      fontFamily: fonts.body.regular,
      color: '#666666',
    },
    button: {
      fontSize: 16,
      fontFamily: fonts.heading.regular,
    },
  },
  shadows: {
    none: {
      shadowColor: 'transparent',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0,
      shadowRadius: 0,
      elevation: 0,
    },
  },
};
