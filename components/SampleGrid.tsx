import React, { useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { Sample } from '../constants/samples';
import { Theme } from '../constants/theme';
import SampleCard from './SampleCard';
import ScreenBackground from './ScreenBackground';

type Props = {
  samples: Sample[];
  emptyText?: string;
};

// Grille de répliques sur 2 colonnes, avec de l'espace entre les cartes
// pour laisser voir l'image de fond, qui défile en parallaxe.
export default function SampleGrid({ samples, emptyText }: Props) {
  const scrollY = useRef(new Animated.Value(0)).current;

  return (
    <ScreenBackground scrollY={scrollY}>
      <Animated.FlatList
        data={samples}
        keyExtractor={(sample: Sample) => String(sample.id)}
        numColumns={2}
        renderItem={({ item }: { item: Sample }) => <SampleCard sample={item} />}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true },
        )}
        scrollEventThrottle={16}
        ListEmptyComponent={
          emptyText ? (
            <View style={styles.empty}>
              <Text style={styles.emptyText}>{emptyText}</Text>
            </View>
          ) : undefined
        }
      />
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 6,
    paddingBottom: 24,
  },
  empty: {
    marginTop: 60,
    marginHorizontal: 30,
    padding: 20,
    borderRadius: 14,
    backgroundColor: Theme.card,
  },
  emptyText: {
    color: Theme.text,
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
});
