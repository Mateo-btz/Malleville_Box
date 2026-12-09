import { Alert } from 'react-native';
import { createAudioPlayer, setAudioModeAsync, AudioPlayer } from 'expo-audio';
import { Asset } from 'expo-asset';
import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';

// Un seul lecteur pour toute l'app : lancer une réplique coupe la précédente.
let player: AudioPlayer | null = null;

export function setupAudio() {
  setAudioModeAsync({
    allowsRecording: false,
    playsInSilentMode: true,
    interruptionMode: 'duckOthers',
  }).catch((err: unknown) => console.warn("Impossible de configurer l'audio", err));
}

export async function playSound(source: number) {
  try {
    if (!player) {
      player = createAudioPlayer(source);
    } else {
      player.replace(source);
    }
    await player.seekTo(0);
    player.play();
  } catch (err) {
    console.warn("Couldn't Play audio", err);
  }
}

// Prépare une copie du son puis ouvre le menu de partage du téléphone,
// d'où l'utilisateur peut l'enregistrer (Fichiers, Drive...) ou l'envoyer.
export async function shareSound(source: number, name: string) {
  try {
    if (!(await Sharing.isAvailableAsync())) {
      Alert.alert("Indisponible", "Le partage n'est pas disponible sur cet appareil.");
      return;
    }
    const asset = Asset.fromModule(source);
    await asset.downloadAsync();
    if (!asset.localUri) {
      Alert.alert("Erreur", "Impossible de récupérer le son.");
      return;
    }
    // nom de fichier sans espaces, accents ni caractères spéciaux
    const safeName = name
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/[^a-zA-Z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '');
    // copie temporaire avec un nom lisible (le fichier du bundle a un nom technique)
    const destination = new File(Paths.cache, `${safeName}.${asset.type}`);
    await new File(asset.localUri).copy(destination, { overwrite: true });

    const isMp3 = asset.type === 'mp3';
    await Sharing.shareAsync(destination.uri, {
      mimeType: isMp3 ? 'audio/mpeg' : 'audio/wav',
      UTI: isMp3 ? 'public.mp3' : 'com.microsoft.waveform-audio',
      dialogTitle: `Enregistrer « ${name} »`,
    });
  } catch (error) {
    console.error("Erreur lors du téléchargement : ", error);
    Alert.alert("Erreur", "Le son n'a pas pu être enregistré.");
  }
}
