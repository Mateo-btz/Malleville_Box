import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { QUIZ_QUESTIONS, QuizQuestion } from '../constants/quiz';
import { getSample } from '../constants/samples';
import { Theme } from '../constants/theme';
import ScreenBackground from '../components/ScreenBackground';
import { playSound } from '../lib/audio';

type Phase = 'intro' | 'playing' | 'done';

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Mélange les questions, et les réponses de chaque question
// en gardant la trace de la bonne.
function prepareQuestions(): QuizQuestion[] {
  return shuffle(QUIZ_QUESTIONS).map(q => {
    const order = shuffle(q.answers.map((_, i) => i));
    return {
      ...q,
      answers: order.map(i => q.answers[i]),
      correctIndex: order.indexOf(q.correctIndex),
    };
  });
}

function scoreMessage(score: number, total: number): string {
  const ratio = total === 0 ? 0 : score / total;
  if (ratio === 1) return "Sans faute ! René serait fier de toi.";
  if (ratio >= 0.5) return "Pas mal ! Mais tu peux mieux faire.";
  return "Inadmissible ! Tu vas me faire crever.";
}

export default function QuizScreen() {
  return (
    <ScreenBackground>
      <QuizContent />
    </ScreenBackground>
  );
}

function QuizContent() {
  const [phase, setPhase] = useState<Phase>('intro');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const start = () => {
    setQuestions(prepareQuestions());
    setIndex(0);
    setSelected(null);
    setScore(0);
    setPhase('playing');
  };

  const answer = (i: number) => {
    if (selected !== null) return;
    setSelected(i);
    if (i === questions[index].correctIndex) {
      setScore(s => s + 1);
    }
  };

  const next = () => {
    if (index + 1 >= questions.length) {
      setPhase('done');
    } else {
      setIndex(index + 1);
      setSelected(null);
    }
  };

  if (phase === 'intro' || QUIZ_QUESTIONS.length === 0) {
    return (
      <View style={styles.center}>
        <View style={styles.card}>
          <Ionicons name="trophy" size={48} color={Theme.accent} style={styles.icon} />
          <Text style={styles.title}>Le quiz de René</Text>
          <Text style={styles.subtitle}>
            {QUIZ_QUESTIONS.length === 0
              ? "Aucune question pour l'instant."
              : `${QUIZ_QUESTIONS.length} questions pour prouver que tu es un vrai fan.`}
          </Text>
          {QUIZ_QUESTIONS.length > 0 && (
            <PrimaryButton label="Commencer" onPress={start} />
          )}
        </View>
      </View>
    );
  }

  if (phase === 'done') {
    return (
      <View style={styles.center}>
        <View style={styles.card}>
          <Text style={styles.title}>Score : {score} / {questions.length}</Text>
          <Text style={styles.subtitle}>{scoreMessage(score, questions.length)}</Text>
          <PrimaryButton label="Rejouer" onPress={start} />
        </View>
      </View>
    );
  }

  const current = questions[index];
  const answered = selected !== null;
  const sample = current.sampleId !== undefined ? getSample(current.sampleId) : undefined;

  return (
    <ScrollView contentContainerStyle={styles.playing}>
      <Text style={styles.progress}>Question {index + 1} / {questions.length}</Text>
      <View style={styles.card}>
        <Text style={styles.question}>{current.question}</Text>
      </View>

      {current.answers.map((label, i) => {
        const isCorrect = i === current.correctIndex;
        const isSelected = i === selected;
        return (
          <Pressable
            key={`${index}-${i}`}
            onPress={() => answer(i)}
            disabled={answered}
            style={({ pressed }) => [
              styles.answer,
              pressed && styles.answerPressed,
              answered && isCorrect && styles.answerCorrect,
              answered && isSelected && !isCorrect && styles.answerWrong,
            ]}
            accessibilityRole="button"
          >
            <Text style={styles.answerText}>{label}</Text>
            {answered && isCorrect && <Ionicons name="checkmark-circle" size={22} color={Theme.text} />}
            {answered && isSelected && !isCorrect && <Ionicons name="close-circle" size={22} color={Theme.text} />}
          </Pressable>
        );
      })}

      {answered && (
        <View style={styles.feedback}>
          <Text style={styles.feedbackTitle}>
            {selected === current.correctIndex ? 'Bonne réponse !' : 'Raté !'}
          </Text>
          {current.explanation ? <Text style={styles.subtitle}>{current.explanation}</Text> : null}
          {sample && (
            <Pressable
              onPress={() => playSound(sample.source)}
              style={({ pressed }) => [styles.listen, pressed && styles.answerPressed]}
              accessibilityRole="button"
            >
              <Ionicons name="play" size={18} color={Theme.text} />
              <Text style={styles.listenText}>Écouter « {sample.name} »</Text>
            </Pressable>
          )}
          <PrimaryButton
            label={index + 1 >= questions.length ? 'Voir mon score' : 'Question suivante'}
            onPress={next}
          />
        </View>
      )}
    </ScrollView>
  );
}

function PrimaryButton({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.primary, pressed && { opacity: 0.8 }]}
      accessibilityRole="button"
    >
      <Text style={styles.primaryText}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  playing: {
    padding: 16,
    paddingBottom: 32,
  },
  card: {
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Theme.cardBorder,
    backgroundColor: Theme.card,
    alignItems: 'center',
  },
  icon: {
    marginBottom: 10,
  },
  title: {
    color: Theme.text,
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  subtitle: {
    color: Theme.textMuted,
    fontSize: 16,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 22,
  },
  progress: {
    color: Theme.textMuted,
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 10,
  },
  question: {
    color: Theme.text,
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    lineHeight: 28,
  },
  answer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Theme.cardBorder,
    backgroundColor: Theme.card,
  },
  answerPressed: {
    backgroundColor: Theme.cardPressed,
  },
  answerCorrect: {
    backgroundColor: 'rgba(61, 220, 132, 0.75)',
    borderColor: Theme.success,
  },
  answerWrong: {
    backgroundColor: 'rgba(255, 92, 92, 0.75)',
    borderColor: Theme.danger,
  },
  answerText: {
    color: Theme.text,
    fontSize: 17,
    fontWeight: '600',
    flexShrink: 1,
  },
  feedback: {
    marginTop: 18,
    alignItems: 'center',
  },
  feedbackTitle: {
    color: Theme.text,
    fontSize: 22,
    fontWeight: 'bold',
  },
  listen: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 14,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Theme.cardBorder,
    backgroundColor: Theme.card,
  },
  listenText: {
    color: Theme.text,
    fontSize: 15,
  },
  primary: {
    marginTop: 18,
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 12,
    backgroundColor: Theme.accent,
  },
  primaryText: {
    color: '#062033',
    fontSize: 17,
    fontWeight: 'bold',
  },
});
