import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { DTCard, DTHexagon, DTColors } from 'react-native-dt-theme';
import type { DTVariant } from 'react-native-dt-theme';
import type { RootStackParamList } from '../navigation/types';
import { ScreenContainer } from '../components/ScreenContainer';

type HomeScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Home'>;
};

const categories: {
  title: string;
  subtitle: string;
  mode: DTVariant;
  route: keyof RootStackParamList;
  count: number;
}[] = [
  {
    title: 'BUTTONS & ACTIONS',
    subtitle: 'DTButton, DTChip, DTHexagon',
    mode: 'normal',
    route: 'Buttons',
    count: 3,
  },
  {
    title: 'CARDS & LABELS',
    subtitle: 'DTCard, DTLabel, DTMediaFrame',
    mode: 'emphasis',
    route: 'Cards',
    count: 3,
  },
  {
    title: 'FORM CONTROLS',
    subtitle: 'DTTextInput, DTCheckbox, DTSwitch, DTRadioGroup, DTQuantityStepper',
    mode: 'success',
    route: 'Forms',
    count: 5,
  },
  {
    title: 'PROGRESS & FEEDBACK',
    subtitle: 'DTProgressBar, DTSearchInput',
    mode: 'other',
    route: 'Feedback',
    count: 2,
  },
  {
    title: 'OVERLAYS & NAVIGATION',
    subtitle: 'DTModal, DTDrawer, DTAccordion, DTMenu, DTGallery',
    mode: 'warning',
    route: 'Overlays',
    count: 5,
  },
  {
    title: 'THEME REFERENCE',
    subtitle: 'Colors, Typography, Spacing',
    mode: 'normal',
    route: 'Theme',
    count: 0,
  },
];

export function HomeScreen({ navigation }: HomeScreenProps) {
  const insets = useSafeAreaInsets();

  return (
    <ScreenContainer style={{ paddingTop: insets.top + 24 }}>
      <View style={styles.header}>
        <Text variant="displaySmall" style={styles.title}>
          DANGEROUS THINGS
        </Text>
        <Text variant="headlineSmall" style={styles.subtitle}>
          THEME SHOWCASE
        </Text>
        <Text variant="bodySmall" style={styles.version}>
          react-native-dt-theme v0.2.2
        </Text>
      </View>

      <View style={styles.hexRow}>
        <DTHexagon size={18} variant="normal" opacity={0.4} />
        <DTHexagon size={18} variant="emphasis" opacity={0.6} />
        <DTHexagon size={18} variant="warning" opacity={0.4} />
        <DTHexagon size={18} variant="success" opacity={0.6} />
        <DTHexagon size={18} variant="other" opacity={0.4} />
      </View>

      <Text variant="labelSmall" style={styles.sectionLabel}>
        COMPONENT CATALOG
      </Text>

      {categories.map((cat) => (
        <DTCard
          key={cat.route}
          mode={cat.mode}
          title={cat.title}
          onPress={() => navigation.navigate(cat.route)}
          style={styles.card}
        >
          <Text variant="bodySmall" style={styles.cardSubtitle}>
            {cat.subtitle}
          </Text>
          {cat.count > 0 && (
            <Text variant="labelSmall" style={styles.cardCount}>
              {cat.count} components
            </Text>
          )}
        </DTCard>
      ))}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    color: DTColors.modeNormal,
    letterSpacing: 2,
  },
  subtitle: {
    color: DTColors.modeEmphasis,
    letterSpacing: 3,
    marginTop: 4,
  },
  version: {
    color: DTColors.light,
    opacity: 0.4,
    marginTop: 8,
  },
  hexRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
    marginVertical: 24,
  },
  sectionLabel: {
    color: DTColors.light,
    opacity: 0.5,
    letterSpacing: 2,
    marginBottom: 16,
  },
  card: {
    marginBottom: 16,
  },
  cardSubtitle: {
    color: DTColors.light,
    opacity: 0.7,
  },
  cardCount: {
    color: DTColors.light,
    opacity: 0.4,
    marginTop: 8,
  },
});
