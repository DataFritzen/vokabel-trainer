import { learningPacks } from '@/lib/curriculum';
import { isDue } from '@/lib/scheduler';
import type { GrammarExercise, LearningPack } from '@/lib/types';

// Verbindet Grammatikübungen mit den Einheiten des Lernpfads. Eine Übung
// gehört zu einer Einheit, wenn sie an einem Wort der Einheit hängt oder – bei
// allgemeinen Übungen ohne Wort – zu einer Regel der Einheit gehört.

function packWordIds(pack: LearningPack) {
  return new Set([
    ...pack.vocabularyIds,
    ...(pack.supportingVocabularyIds ?? []),
  ]);
}

export function belongsToPack(exercise: GrammarExercise, pack: LearningPack) {
  if (exercise.vocabularyId)
    return packWordIds(pack).has(exercise.vocabularyId);
  return (pack.grammarLessonIds ?? []).includes(exercise.lessonId);
}

function packOrderOf(exercise: GrammarExercise) {
  return (
    learningPacks.find((pack) => belongsToPack(exercise, pack))?.order ?? 999
  );
}

// Fällige Wiederholungen zuerst, dann neue Übungen in Pfadreihenfolge, danach
// der Rest nach Termin.
function rank(exercise: GrammarExercise, now: Date) {
  if (exercise.card.reps > 0 && isDue(exercise.card, now)) return 0;
  if (exercise.card.reps === 0) return 1;
  return 2;
}

function sortForPractice(exercises: GrammarExercise[], now = new Date()) {
  return [...exercises].sort(
    (a, b) =>
      rank(a, now) - rank(b, now) ||
      packOrderOf(a) - packOrderOf(b) ||
      new Date(a.card.due).getTime() - new Date(b.card.due).getTime(),
  );
}

export function exercisesForPack(
  pack: LearningPack,
  exercises: GrammarExercise[],
  limit = 7,
) {
  return sortForPractice(
    exercises.filter((exercise) => belongsToPack(exercise, pack)),
  ).slice(0, limit);
}

// Formübungen, die nach einer Wortrunde sinnvoll sind: fällige oder noch nie
// geübte Formen aus bereits aktiven Einheiten.
export function dueGrammarExercises(
  exercises: GrammarExercise[],
  limit = 7,
  now = new Date(),
) {
  return sortForPractice(
    exercises.filter((exercise) => rank(exercise, now) < 2),
    now,
  ).slice(0, limit);
}
