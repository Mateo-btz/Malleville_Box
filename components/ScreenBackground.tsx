import React from 'react';
import { Animated, StyleSheet, useWindowDimensions, View } from 'react-native';

// Le fond défile 4 fois moins vite que le contenu (effet parallaxe)
const PARALLAX_FACTOR = 0.25;
// Marge d'image en plus de la hauteur de l'écran, que le fond peut parcourir
const EXTRA_HEIGHT_RATIO = 0.6;

type Props = {
  children: React.ReactNode;
  // Position de défilement de la liste ; sans elle, le fond reste fixe.
  scrollY?: Animated.Value;
};

// Image de fond de chaque écran. Chaque onglet a la sienne : avec un fond
// transparent commun, les onglets inactifs restaient visibles par-dessous.
export default function ScreenBackground({ children, scrollY }: Props) {
  const { height } = useWindowDimensions();
  const travel = height * EXTRA_HEIGHT_RATIO;

  const translateY = scrollY
    ? scrollY.interpolate({
        inputRange: [0, travel / PARALLAX_FACTOR],
        outputRange: [0, -travel],
        extrapolate: 'clamp', // le fond s'arrête au bout de l'image
      })
    : 0;

  return (
    <View style={styles.container}>
      <Animated.Image
        source={require('../assets/background.jpg')}
        resizeMode="cover"
        style={[
          styles.image,
          { height: height + travel, transform: [{ translateY }] },
        ]}
      />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: 'hidden',
  },
  image: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    width: '100%',
  },
});
