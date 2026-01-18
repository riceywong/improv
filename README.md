# 10 Characters Improv Game

A mobile app for playing the 10 characters improv game. Display random characters one at a time with a countdown timer.

## Features

- Configurable timer (1-60 seconds, default 10s)
- Configurable character count (1-30 characters, default 10)
- Pause/resume timer
- Forward/backward navigation between characters
- Sound effect when timer runs out
- Game history with replay functionality
- Character filtering by category
- 100+ characters across multiple categories

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the Expo development server:
```bash
npm start
```

This will open the Expo DevTools in your browser and show a QR code.

## Preview in Browser (Cursor/Desktop)

You can preview the app in a web browser directly from Cursor:

1. Start the web version:
```bash
npm run web
```

2. The app will automatically open in your default browser, or you can manually navigate to the URL shown in the terminal (usually `http://localhost:19006`)

**Note:** Some mobile-specific features may behave differently in the browser:
- Touch interactions work with mouse clicks
- Sound may require user interaction first (browser security)
- The layout is optimized for mobile but will display in a browser window

## Running on Mobile Phone

### Option 1: Using Expo Go (Easiest - Recommended for Testing)

**For iOS:**
1. Install the **Expo Go** app from the App Store on your iPhone
2. Make sure your phone and computer are on the same Wi-Fi network
3. Scan the QR code shown in the terminal/browser with your iPhone camera
4. The app will open in Expo Go

**For Android:**
1. Install the **Expo Go** app from the Google Play Store on your Android phone
2. Make sure your phone and computer are on the same Wi-Fi network
3. Open the Expo Go app and scan the QR code from the terminal/browser
4. Or use the "Scan QR code" option in Expo Go

### Option 2: Using Development Build (For Production)

If you want to create a standalone app:

**iOS:**
```bash
npm run ios
# Or build with EAS:
npx eas-cli build --platform ios
```

**Android:**
```bash
npm run android
# Or build with EAS:
npx eas-cli build --platform android
```

### Troubleshooting

- **Can't connect to server**: Make sure your phone and computer are on the same Wi-Fi network
- **QR code not working**: Try typing the connection URL manually in Expo Go
- **Sound not playing**: Make sure `assets/timer-beep.mp3` exists and is a valid MP3 file
- **App crashes**: Check the terminal for error messages and ensure all dependencies are installed

## Character CSV

The character list is embedded in the code (`src/utils/csvParser.ts`). To edit characters:
- Modify the `CSV_DATA` constant in `src/utils/csvParser.ts`
- Or update `assets/characters.csv` and modify the parser to load from file

## Categories

Characters are organized by categories:
- human (age, family, profession, etc.)
- animal (creature, pet, wild, etc.)
- fantasy (creature, mythical, etc.)
- historical
- And more...

Filter characters by category in the Character List screen.
