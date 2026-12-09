import React from 'react';
import SampleGrid from '../components/SampleGrid';
import ScreenBackground from '../components/ScreenBackground';
import { SAMPLES } from '../constants/samples';
import { useFavorites } from '../hooks/useFavorites';

export default function FavoritesScreen() {
  const { favoriteIds } = useFavorites();
  const favorites = SAMPLES.filter(sample => favoriteIds.includes(sample.id));

  return (
    <ScreenBackground>
      <SampleGrid
        samples={favorites}
        emptyText={"Aucun favori pour l'instant.\nAppuie sur le ♥ d'une réplique pour la retrouver ici."}
      />
    </ScreenBackground>
  );
}
