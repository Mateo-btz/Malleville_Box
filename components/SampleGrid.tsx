import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { Sample } from '../constants/samples';
import { Theme } from '../constants/theme';
import SampleCard from './SampleCard';

type Props = {
  samples: Sample[];
  emptyText?: string;
};

// Grille de répliques sur 2 colonnes, avec de l'espace entre les cartes
// pour laisser voir l'image de fond.
export default function SampleGrid({ samples, emptyText }: Props) {
  return (
    <FlatList
      data={samples}
      keyExtractor={sample => String(sample.id)}
      numColumns={2}
      renderItem={({ item }) => <SampleCard sample={item} />}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      ListEmptyComponent={
        emptyText ? (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>{emptyText}</Text>
          </View>
        ) : undefined
      }
    />
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 10,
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
