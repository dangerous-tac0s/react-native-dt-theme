import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { useFonts } from 'expo-font';
import { NavigationContainer } from '@react-navigation/native';
import { DTThemeProvider, DTColors } from 'react-native-dt-theme';
import { RootNavigator } from './src/navigation/RootNavigator';
import { NavigationTheme } from './src/navigation/navigationTheme';

export default function App() {
  const [fontsLoaded] = useFonts({
    Tektur: require('./assets/fonts/Tektur-VariableFont_wdth,wght.ttf'),
    'Tektur-Regular': require('./assets/fonts/Tektur-Regular.ttf'),
    'Tektur-Medium': require('./assets/fonts/Tektur-Medium.ttf'),
    'Tektur-SemiBold': require('./assets/fonts/Tektur-SemiBold.ttf'),
    'Tektur-Bold': require('./assets/fonts/Tektur-Bold.ttf'),
  });

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, backgroundColor: DTColors.dark, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={DTColors.modeNormal} />
      </View>
    );
  }

  return (
    <DTThemeProvider>
      <NavigationContainer theme={NavigationTheme}>
        <RootNavigator />
      </NavigationContainer>
    </DTThemeProvider>
  );
}
