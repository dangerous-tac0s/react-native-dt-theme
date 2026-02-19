# CLAUDE.md - React Native DT Theme Package

## Overview

Reusable React Native theme package implementing the Dangerous Things design system. Built on React Native Paper (MD3) with Expo compatibility.

## Architecture

```
src/
├── index.ts              # Main exports
├── theme/
│   ├── colors.ts         # Color palette
│   ├── typography.ts     # Font configuration
│   ├── paperTheme.ts     # RNP MD3 theme
│   └── DTThemeProvider.tsx
├── utils/
│   ├── variantColors.ts  # DTVariant type + color mapping
│   ├── bevelPaths.ts     # Shared SVG bevel path builders
│   └── useComponentLayout.ts  # Layout measurement hook
└── components/
    ├── DTButton.tsx      # Themed button (SVG bevels)
    ├── DTCard.tsx        # Themed card (dual bevels)
    ├── DTChip.tsx        # Themed chip/tag (wraps RNP)
    ├── DTLabel.tsx       # Themed label (SVG bevel + animations)
    ├── DTTextInput.tsx   # Text input (wraps RNP TextInput)
    ├── DTCheckbox.tsx    # Angular checkbox (custom SVG)
    ├── DTSwitch.tsx      # Angular toggle (custom Animated)
    ├── DTRadioGroup.tsx  # Radio selection (custom SVG)
    ├── DTQuantityStepper.tsx  # +/- quantity control
    ├── DTProgressBar.tsx # Progress bar (wraps RNP)
    ├── DTMediaFrame.tsx  # Beveled media wrapper (SVG)
    ├── DTAccordion.tsx   # Collapsible sections (wraps RNP)
    ├── DTModal.tsx       # Modal overlay (wraps RNP)
    ├── DTDrawer.tsx      # Sliding panel (Portal + Animated)
    ├── DTGallery.tsx     # Image gallery + thumbnails
    ├── DTSearchInput.tsx # Search bar (wraps RNP Searchbar)
    ├── DTMenu.tsx        # Hierarchical menu (wraps RNP)
    └── DTHexagon.tsx     # Decorative hexagon (SVG)
```

## Design Principles

1. **MD3 Compliance**: Follow React Native Paper's Material Design 3 patterns
2. **Expo First**: Designed for Expo, works with bare RN
3. **Type Safety**: Full TypeScript with strict types
4. **Composable**: Components extend RNP, don't replace

## Color System

DT uses a "mode" color system:
- **Normal (Cyan)**: Primary interactive elements
- **Emphasis (Yellow)**: Highlights, attention
- **Warning (Red)**: Errors, destructive actions
- **Success (Green)**: Confirmations
- **Other (Magenta)**: Secondary/misc

All on black (`#000000`) background with white (`#FFFFFF`) text.

## Adding New Components

Follow this pattern using the shared utilities:

```tsx
import { StyleSheet } from 'react-native';
import { DTColors } from '../theme/colors';
import { type DTVariant, getVariantColor } from '../utils/variantColors';
import { useComponentLayout } from '../utils/useComponentLayout';
import { buildButtonBevelPath } from '../utils/bevelPaths';

interface DTNewComponentProps {
  variant?: DTVariant;
  color?: string;
  // ... other props
}

export function DTNewComponent({ variant = 'normal', color, ...props }: DTNewComponentProps) {
  const accentColor = getVariantColor(variant, color);
  const { dimensions, onLayout, hasDimensions } = useComponentLayout();
  // ... implementation
}
```

### RNP Alignment Strategy

- **Wrap RNP** when the component is customizable enough (TextInput, ProgressBar, Modal, Accordion, Searchbar, Menu)
- **Build custom** when RNP uses icon-based rendering or native controls that can't be made angular (Checkbox, RadioButton, Switch)
- Components that wrap RNP override `borderRadius: 0` and apply variant colors

## Key Decisions

1. **No rounded corners**: DT aesthetic uses angular/beveled shapes
2. **Border-based design**: Components use colored borders, not fills (except contained mode)
3. **High contrast**: Always maintain readability on dark backgrounds
4. **Minimal animation**: Subtle, purposeful motion only

## Testing

Test on both platforms:
- iOS: Check font rendering, safe areas
- Android: Check StatusBar, elevation

## Publishing

```bash
npm version patch  # or minor/major
npm publish --access public
```

## Related Projects

- `/home/work/dangerous-things-nfc-identifier` - Main NFC app using this theme
- `/home/work/WebstormProjects/dt-shopify-storefront` - Original web design reference
