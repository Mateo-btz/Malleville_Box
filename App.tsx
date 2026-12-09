import { StatusBar } from 'expo-status-bar';
import React, { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { DarkTheme, NavigationContainer, Theme as NavigationTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import useCachedResources from './hooks/useCachedResources';
import { FavoritesProvider } from './hooks/useFavorites';
import { setupAudio } from './lib/audio';
import { Theme } from './constants/theme';
import HelpButton from './components/HelpButton';
import SoundsScreen from './screens/SoundsScreen';
import FavoritesScreen from './screens/FavoritesScreen';
import QuizScreen from './screens/QuizScreen';

type TabParamList = {
  Repliques: undefined;
  Favoris: undefined;
  Quiz: undefined;
};

const Tab = createBottomTabNavigator<TabParamList>();

const TAB_ICONS: Record<keyof TabParamList, [keyof typeof Ionicons.glyphMap, keyof typeof Ionicons.glyphMap]> = {
  Repliques: ['musical-notes', 'musical-notes-outline'],
  Favoris: ['heart', 'heart-outline'],
  Quiz: ['trophy', 'trophy-outline'],
};

// Chaque écran affiche lui-même l'image de fond (components/ScreenBackground)
const navigationTheme: NavigationTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: '#0b2a40',
    card: Theme.bar,
    primary: Theme.accent,
    text: Theme.text,
    border: 'transparent',
  },
};

export default function App() {
  const isLoadingComplete = useCachedResources();

  useEffect(() => {
    setupAudio();
  }, []);

  if (!isLoadingComplete) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <FavoritesProvider>
        <NavigationContainer theme={navigationTheme}>
            <Tab.Navigator
              screenOptions={({ route }) => ({
                headerTitle: 'La Boîte à René',
                headerTitleAlign: 'center',
                headerLeft: () => <HelpButton />,
                headerStyle: { backgroundColor: Theme.bar },
                headerTitleStyle: { fontWeight: 'bold' },
                headerShadowVisible: false,
                tabBarStyle: { backgroundColor: Theme.bar, borderTopWidth: 0 },
                tabBarActiveTintColor: Theme.accent,
                tabBarInactiveTintColor: Theme.textMuted,
                tabBarIcon: ({ focused, color, size }) => (
                  <Ionicons
                    name={TAB_ICONS[route.name][focused ? 0 : 1]}
                    size={size}
                    color={color}
                  />
                ),
              })}
            >
              <Tab.Screen name="Repliques" component={SoundsScreen} options={{ title: 'Répliques' }} />
              <Tab.Screen name="Favoris" component={FavoritesScreen} />
              <Tab.Screen name="Quiz" component={QuizScreen} />
            </Tab.Navigator>
          </NavigationContainer>
        <StatusBar style="light" />
      </FavoritesProvider>
    </SafeAreaProvider>
  );
}
