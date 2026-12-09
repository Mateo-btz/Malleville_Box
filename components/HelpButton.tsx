import React, { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { HELP_TEXT, HELP_TITLE } from '../constants/content';
import { Theme } from '../constants/theme';

// Bouton rond « ? » qui ouvre une fenêtre d'explication.
// Le texte se modifie dans constants/content.ts.
export default function HelpButton() {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <Pressable
        onPress={() => setVisible(true)}
        hitSlop={8}
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        accessibilityRole="button"
        accessibilityLabel="Aide : à quoi sert l'application"
      >
        <Text style={styles.buttonText}>?</Text>
      </Pressable>

      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={() => setVisible(false)}
      >
        <Pressable style={styles.backdrop} onPress={() => setVisible(false)}>
          {/* Pressable interne : un appui dans la fenêtre ne la ferme pas */}
          <Pressable style={styles.dialog} onPress={() => {}}>
            <Text style={styles.title}>{HELP_TITLE}</Text>
            <ScrollView style={styles.body}>
              <Text style={styles.text}>{HELP_TEXT}</Text>
            </ScrollView>
            <Pressable
              onPress={() => setVisible(false)}
              style={({ pressed }) => [styles.close, pressed && styles.closePressed]}
              accessibilityRole="button"
            >
              <Text style={styles.closeText}>Fermer</Text>
            </Pressable>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 34,
    height: 34,
    borderRadius: 17,
    marginLeft: 14,
    borderWidth: 2,
    borderColor: Theme.text,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPressed: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  buttonText: {
    color: Theme.text,
    fontSize: 19,
    fontWeight: 'bold',
    lineHeight: 22,
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  dialog: {
    width: '100%',
    maxWidth: 420,
    maxHeight: '80%',
    padding: 20,
    borderRadius: 18,
    backgroundColor: '#0d2b44',
    borderWidth: 1,
    borderColor: Theme.cardBorder,
  },
  title: {
    color: Theme.text,
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  body: {
    flexGrow: 0,
  },
  text: {
    color: Theme.text,
    fontSize: 16,
    lineHeight: 24,
  },
  close: {
    marginTop: 18,
    alignSelf: 'flex-end',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    backgroundColor: Theme.accent,
  },
  closePressed: {
    opacity: 0.8,
  },
  closeText: {
    color: '#062033',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
