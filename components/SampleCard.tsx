import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Sample } from '../constants/samples';
import { Theme } from '../constants/theme';
import { useFavorites } from '../hooks/useFavorites';
import { playSound, shareSound } from '../lib/audio';

export default function SampleCard({ sample }: { sample: Sample }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const liked = isFavorite(sample.id);
  const [pressed, setPressed] = useState(false);

  // La zone d'écoute et les boutons d'action sont côte à côte (pas imbriqués),
  // sinon on aurait des boutons dans un bouton.
  return (
    <View style={[styles.card, pressed && styles.cardPressed]}>
      <Pressable
        onPress={() => playSound(sample.source)}
        onPressIn={() => setPressed(true)}
        onPressOut={() => setPressed(false)}
        style={styles.playArea}
        accessibilityRole="button"
        accessibilityLabel={`Écouter « ${sample.name} »`}
      >
        <Text style={styles.name}>{sample.name}</Text>
      </Pressable>
      <View style={styles.actions}>
        <Pressable
          onPress={() => toggleFavorite(sample.id)}
          hitSlop={10}
          style={styles.iconButton}
          accessibilityRole="button"
          accessibilityLabel={liked ? 'Retirer des favoris' : 'Ajouter aux favoris'}
        >
          <Ionicons
            name={liked ? 'heart' : 'heart-outline'}
            size={22}
            color={liked ? Theme.favorite : Theme.textMuted}
          />
        </Pressable>
        <Pressable
          onPress={() => shareSound(sample.source, sample.name)}
          hitSlop={10}
          style={styles.iconButton}
          accessibilityRole="button"
          accessibilityLabel="Enregistrer ou partager"
        >
          <Ionicons name="share-outline" size={22} color={Theme.textMuted} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minHeight: 132,
    margin: 5,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Theme.cardBorder,
    backgroundColor: Theme.card,
    overflow: 'hidden',
  },
  playArea: {
    flex: 1,
    justifyContent: 'center',
    paddingTop: 14,
    paddingHorizontal: 5,
  },
  cardPressed: {
    backgroundColor: Theme.cardPressed,
  },
  name: {
    color: Theme.text,
    fontSize: 19,
    lineHeight: 24,
    fontWeight: '800',
    textAlign: 'center',
    // léger contour sombre pour rester lisible sur le motif du fond
    textShadowColor: 'rgba(0, 0, 0, 0.6)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingBottom: 6,
    marginTop: 4,
  },
  iconButton: {
    padding: 4,
  },
});
