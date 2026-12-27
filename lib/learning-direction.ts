import { newCard } from '@/lib/scheduler';
import { masteryPercent } from '@/lib/scheduler';
import { learningStage, type LearningStage } from '@/lib/learning-status';
import type { LearningDirection, VocabularyItem } from '@/lib/types';

export function cardForDirection(word: VocabularyItem, direction: LearningDirection) {
  return direction === 'de-sw' ? word.reverseCard ?? newCard() : word.card;
}

export function stageForDirection(word: VocabularyItem, direction: LearningDirection): LearningStage {
  if (direction === 'sw-de') return learningStage(word);
  const card = cardForDirection(word, direction);
  if (card.reps === 0) return 'new';
  const mastery = masteryPercent(card);
  if (mastery >= 80 && card.reps >= 3 && card.stability >= 14) return 'safe';
  if (mastery >= 50 && card.reps >= 2) return 'stable';
  return 'learning';
}
