import { verbProfiles } from '@/lib/grammar-content';
import type { VerbFormKey, VocabularyItem } from '@/lib/types';

export function verbProfileFor(word: VocabularyItem) {
  const stored = word.verbProfileId ? verbProfiles[word.verbProfileId] : undefined;
  const custom = word.grammarForms;
  if (custom && [custom.infinitive, custom.stem, custom.meaning, custom.firstPresent, custom.you, custom.we, custom.negativeI].every((part) => part.trim())) {
    return { past: '', perfect: '', future: '', ...custom };
  }
  return stored;
}

export function verbFormsFor(word: VocabularyItem): Partial<Record<VerbFormKey, string>> {
  const profile = verbProfileFor(word);
  if (!profile) return {};
  return {
    present: profile.firstPresent,
    past: profile.past || undefined,
    perfect: profile.perfect || undefined,
    future: profile.future || undefined,
    negative: profile.negativeI,
  };
}

export function relatedWordsFor(word: VocabularyItem, words: VocabularyItem[]) {
  const linked = word.curriculum?.linkedVocabularyId;
  return words.filter((other) =>
    other.id !== word.id && other.language === word.language && other.learningStatus !== 'archived' && (
      other.id === linked ||
      other.curriculum?.linkedVocabularyId === word.id ||
      (Boolean(word.verbProfileId) && other.verbProfileId === word.verbProfileId) ||
      (Boolean(linked) && other.curriculum?.linkedVocabularyId === linked)
    ),
  ).slice(0, 8);
}
