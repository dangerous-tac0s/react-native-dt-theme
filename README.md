# react-native-dt-theme

Dangerous Things design system for React Native with React Native Paper. Cyberpunk aesthetic with angular bevels, high-contrast neon colors on dark backgrounds, and the Tektur font family.

## Features

- 18 themed components with consistent DT aesthetic
- Angular/beveled SVG corners (no rounded corners)
- Full Material Design 3 compliance via React Native Paper
- Expo compatible (works with bare RN too)
- Pre-configured dark theme with DT brand colors
- TypeScript support with full type definitions

## Installation

```bash
npm install react-native-dt-theme
```

### Peer Dependencies

```bash
npx expo install react-native-paper react-native-safe-area-context react-native-svg expo-font
```

## Quick Start

```tsx
import { DTThemeProvider } from 'react-native-dt-theme';

export default function App() {
  return (
    <DTThemeProvider>
      <YourApp />
    </DTThemeProvider>
  );
}
```

## Theme Colors

| Variant | Color | Hex | Usage |
|---------|-------|-----|-------|
| `normal` | Cyan | `#00FFFF` | Primary actions, borders, links |
| `emphasis` | Yellow | `#FFFF00` | Highlights, headers, attention |
| `warning` | Red | `#FF0000` | Errors, destructive actions |
| `success` | Green | `#00FF00` | Confirmations, success states |
| `other` | Magenta | `#FF00FF` | Secondary, miscellaneous |

Background: `#000000` &middot; Text: `#FFFFFF`

## Components

### Buttons & Actions

#### DTButton
Themed button with SVG beveled corners.

```tsx
<DTButton variant="normal" onPress={handleScan}>Scan NFC Tag</DTButton>
<DTButton variant="emphasis" buttonMode="contained">View Results</DTButton>
```

**Props:** `variant`, `buttonMode` (`'outlined' | 'contained' | 'text'`), `bevelSize`, plus all RNP Button props.

#### DTChip
Themed chip for labels and tags.

```tsx
<DTChip variant="success" selected>Cloneable</DTChip>
<DTChip variant="warning">Non-Cloneable</DTChip>
```

**Props:** `variant`, `selected`, plus all RNP Chip props.

#### DTHexagon
Decorative hexagon shape with optional animation.

```tsx
<DTHexagon size={60} variant="emphasis" filled />
<DTHexagon size={40} variant="normal" animation="rotate" />
```

**Props:** `size`, `variant`, `filled`, `outline`, `animation` (`'rotate' | 'pulse'`), `children`.

### Cards & Display

#### DTCard
Themed card with dual beveled corners and accent headers.

```tsx
<DTCard title="Detected Chip" mode="normal">
  <Text>NTAG215</Text>
</DTCard>
```

**Props:** `mode`, `title`, `showHeader`, `onPress`, `bevelSize`, `children`.

#### DTLabel
Themed label with SVG bevel and optional ping animation.

```tsx
<DTLabel mode="emphasis" size="md">Featured</DTLabel>
<DTLabel mode="normal" size="sm" secondaryText="v2.0">Release</DTLabel>
```

**Props:** `mode`, `size` (`'sm' | 'md' | 'lg' | 'xl'`), `secondaryText`, `showIndicator`, `fullWidth`.

#### DTMediaFrame
Beveled media wrapper with corner masking.

```tsx
<DTMediaFrame variant="normal" aspectRatio={16/9}>
  <Image source={...} style={{width: '100%', height: '100%'}} />
</DTMediaFrame>
```

**Props:** `variant`, `aspectRatio`, `bevelSize`, `children`.

### Form Controls

#### DTTextInput
Themed text input with focus glow bar.

```tsx
<DTTextInput label="Email" variant="normal" value={email} onChangeText={setEmail} />
<DTTextInput label="Password" variant="normal" secureTextEntry error="Required" />
```

**Props:** `variant`, `label`, `error`, plus all RNP TextInput props.

#### DTCheckbox
Custom angular checkbox with beveled opposing corners.

```tsx
<DTCheckbox checked={agreed} onPress={() => setAgreed(!agreed)} variant="normal" />
```

**Props:** `checked`, `onPress`, `variant`, `size`, `disabled`.

#### DTSwitch
Custom angular toggle switch.

```tsx
<DTSwitch value={darkMode} onValueChange={setDarkMode} variant="normal" />
```

**Props:** `value`, `onValueChange`, `variant`, `disabled`.

#### DTRadioGroup
Radio selection with hexagonal indicators.

```tsx
<DTRadioGroup
  options={[
    { value: 'sm', label: 'Small' },
    { value: 'lg', label: 'Large', description: 'Recommended' },
  ]}
  value={size}
  onValueChange={setSize}
  variant="normal"
/>
```

**Props:** `options` (array of `DTRadioOption`), `value`, `onValueChange`, `variant`.

#### DTQuantityStepper
Quantity control with +/- buttons.

```tsx
<DTQuantityStepper value={qty} onValueChange={setQty} min={1} max={99} variant="normal" />
```

**Props:** `value`, `onValueChange`, `min`, `max`, `step`, `size` (`'sm' | 'md' | 'lg'`), `variant`, `disabled`.

### Progress & Feedback

#### DTProgressBar
Themed progress bar (horizontal or vertical bar chart).

```tsx
<DTProgressBar progress={0.65} variant="normal" />
<DTProgressBar progress={0.9} variant="success" showLabel />
```

**Props:** `progress`, `variant`, `showLabel`, `direction` (`'horizontal' | 'vertical'`), plus RNP ProgressBar props.

#### DTSearchInput
Search bar with focus glow animation.

```tsx
<DTSearchInput value={query} onChangeText={setQuery} variant="normal" placeholder="Search..." />
```

**Props:** `variant`, `loading`, `disabled`, plus RNP Searchbar props.

### Overlays & Navigation

#### DTModal
Modal overlay with DT styling.

```tsx
<DTModal visible={show} onDismiss={() => setShow(false)} title="Confirm" variant="normal">
  <Text>Are you sure?</Text>
</DTModal>
```

**Props:** `visible`, `onDismiss`, `title`, `variant`, `children`.

#### DTDrawer
Sliding panel (left or right) via Portal.

```tsx
<DTDrawer visible={open} onDismiss={close} side="right" title="Cart" variant="normal">
  <CartItems />
</DTDrawer>
```

**Props:** `visible`, `onDismiss`, `side` (`'left' | 'right'`), `title`, `variant`, `children`.

#### DTAccordion
Collapsible sections with animated height expansion.

```tsx
<DTAccordion
  sections={[
    { key: 'size', title: 'Size', children: <SizeFilter /> },
    { key: 'color', title: 'Color', children: <ColorFilter /> },
  ]}
  variant="normal"
  allowMultiple
/>
```

**Props:** `sections` (array of `DTAccordionSection`), `variant`, `activeVariant`, `allowMultiple`, `initialOpenKeys`, `onSectionToggle`.

#### DTMenu
Inline hierarchical menu with animated sub-item expansion.

```tsx
<DTMenu items={[
  { id: '1', title: 'Home', onPress: goHome, isActive: true },
  { id: '2', title: 'Products', items: [
    { id: '2a', title: 'NFC Tags', onPress: goTags },
  ]},
]} />
```

**Props:** `items` (array of `DTMenuItem`), `variant`, `activeVariant`, `layout` (`'horizontal' | 'vertical'`).

#### DTMenuDropdown
Dropdown menu wrapping RNP Menu for portal/positioning.

```tsx
<DTMenuDropdown
  items={menuItems}
  anchor={<DTButton onPress={open}>Menu</DTButton>}
  visible={menuVisible}
  onDismiss={() => setMenuVisible(false)}
/>
```

**Props:** `items`, `variant`, `anchor`, `visible`, `onDismiss`.

#### DTGallery
Image gallery with thumbnail strip and corner masking.

```tsx
<DTGallery
  items={[
    { id: '1', uri: 'https://example.com/img1.jpg', title: 'Image 1' },
    { id: '2', uri: 'https://example.com/img2.jpg' },
  ]}
  variant="normal"
/>
```

**Props:** `items` (array of `DTGalleryItem`), `variant`, `aspectRatio`, `bevelSize`.

## Using the Theme

### Access Theme in Components

```tsx
import { useDTTheme } from 'react-native-dt-theme';

function MyComponent() {
  const theme = useDTTheme();
  return (
    <View style={{ backgroundColor: theme.colors.background }}>
      <Text style={{ color: theme.custom.modeNormal }}>Cyan text</Text>
    </View>
  );
}
```

### Direct Color Access

```tsx
import { DTColors, getColor } from 'react-native-dt-theme';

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

### Variant Helpers

```tsx
import { getVariantColor } from 'react-native-dt-theme';
import type { DTVariant } from 'react-native-dt-theme';

const color = getVariantColor('emphasis'); // '#FFFF00'
```

## Typography

The theme uses the Tektur font family. To enable with Expo:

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

The theme falls back to system fonts if Tektur is not loaded.

## Navigation Theme

```tsx
import { DTColors } from 'react-native-dt-theme';
import { DefaultTheme } from '@react-navigation/native';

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
```

## Showcase App

A showcase app demonstrating all components is included in the `showcase/` directory.

```bash
cd showcase
npm install
npx expo start
```

## License

MIT
