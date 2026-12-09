import React from 'react';
import { ImageBackground, StyleSheet } from 'react-native';

// Image de fond de chaque écran. Chaque onglet a la sienne : avec un fond
// transparent commun, les onglets inactifs restaient visibles par-dessous.
export default function ScreenBackground({ children }: { children: React.ReactNode }) {
  return (
    <ImageBackground
      source={require('../assets/background.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      {children}
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
});
