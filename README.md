# @anthropic-dangerous-things/react-native-theme

Dangerous Things design system for React Native with React Native Paper. Cyberpunk aesthetic with high-contrast neon colors on dark backgrounds.

## Features

- Full Material Design 3 compliance via React Native Paper
- Expo compatible
- Pre-configured dark theme with DT brand colors
- Custom components: DTCard, DTButton, DTChip
- TypeScript support with full type definitions

## Installation

```bash
# Using npm
npm install @anthropic-dangerous-things/react-native-theme

# Using yarn
yarn add @anthropic-dangerous-things/react-native-theme

# Using expo
npx expo install @anthropic-dangerous-things/react-native-theme
```

### Peer Dependencies

```bash
npx expo install react-native-paper react-native-safe-area-context expo-font
```

## Quick Start

```tsx
// App.tsx
import { DTThemeProvider } from '@anthropic-dangerous-things/react-native-theme';
import { NavigationContainer } from '@react-navigation/native';

export default function App() {
  return (
    <DTThemeProvider>
      <NavigationContainer>
        <YourApp />
      </NavigationContainer>
    </DTThemeProvider>
  );
}
```

## Theme Colors

| Name | Hex | Usage |
|------|-----|-------|
| `modeNormal` | `#00FFFF` | Primary actions, borders, links |
| `modeEmphasis` | `#FFFF00` | Highlights, headers, emphasis |
| `modeWarning` | `#FF0000` | Errors, warnings, destructive |
| `modeSuccess` | `#00FF00` | Success states, confirmations |
| `modeOther` | `#FF00FF` | Miscellaneous, secondary |
| `dark` | `#000000` | Backgrounds |
| `light` | `#FFFFFF` | Text |

## Components

### DTCard

Themed card with beveled-style design and accent headers.

```tsx
import { DTCard, Text } from '@anthropic-dangerous-things/react-native-theme';

<DTCard title="Detected Chip" mode="normal">
  <Text>NTAG215</Text>
</DTCard>

<DTCard mode="emphasis" onPress={handlePress}>
  <Text>Tap to scan</Text>
</DTCard>
```

**Props:**
- `mode`: `'normal' | 'emphasis' | 'warning' | 'success'`
- `title`: Header text
- `showHeader`: Force header visibility
- `onPress`: Press handler

### DTButton

Themed button with DT color variants.

```tsx
import { DTButton } from '@anthropic-dangerous-things/react-native-theme';

<DTButton variant="normal" onPress={handleScan}>
  Scan NFC Tag
</DTButton>

<DTButton variant="emphasis" buttonMode="contained">
  View Results
</DTButton>
```

**Props:**
- `variant`: `'normal' | 'emphasis' | 'warning' | 'success'`
- `buttonMode`: `'outlined' | 'contained' | 'text'`
- All standard RNP Button props

### DTChip

Themed chip for labels and tags.

```tsx
import { DTChip } from '@anthropic-dangerous-things/react-native-theme';

<DTChip variant="success" selected>Cloneable</DTChip>
<DTChip variant="warning">Non-Cloneable</DTChip>
<DTChip variant="normal">NTAG215</DTChip>
```

**Props:**
- `variant`: `'normal' | 'emphasis' | 'warning' | 'success' | 'other'`
- `selected`: Boolean for selected state
- All standard RNP Chip props

## Using the Theme

### Access Theme in Components

```tsx
import { useDTTheme } from '@anthropic-dangerous-things/react-native-theme';

function MyComponent() {
  const theme = useDTTheme();

  return (
    <View style={{ backgroundColor: theme.colors.background }}>
      <Text style={{ color: theme.custom.modeNormal }}>
        Cyan text
      </Text>
    </View>
  );
}
```

### Direct Color Access

```tsx
import { DTColors, getColor } from '@anthropic-dangerous-things/react-native-theme';

const styles = StyleSheet.create({
  container: {
    backgroundColor: DTColors.dark,
    borderColor: DTColors.modeNormal,
  },
  overlay: {
    backgroundColor: getColor('modeNormal', 0.5), // 50% opacity
  },
});
```

## Typography

The theme uses the Tektur font family. To enable:

### With Expo

```tsx
import { useFonts } from 'expo-font';

export default function App() {
  const [fontsLoaded] = useFonts({
    'Tektur': require('./assets/fonts/Tektur-VariableFont_wdth,wght.ttf'),
  });

  if (!fontsLoaded) return null;

  return <DTThemeProvider>...</DTThemeProvider>;
}
```

### Without Custom Fonts

The theme falls back to system fonts if Tektur is not available.

## Navigation Theme

For React Navigation integration:

```tsx
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { DTColors } from '@anthropic-dangerous-things/react-native-theme';

const navigationTheme = {
  ...DefaultTheme,
  dark: true,
  colors: {
    ...DefaultTheme.colors,
    primary: DTColors.modeNormal,
    background: DTColors.dark,
    card: DTColors.dark,
    text: DTColors.light,
    border: DTColors.modeNormal,
    notification: DTColors.modeEmphasis,
  },
};

<NavigationContainer theme={navigationTheme}>
  ...
</NavigationContainer>
```

## License

MIT
