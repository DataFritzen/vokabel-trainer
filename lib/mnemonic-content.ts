import type { VocabularyItem } from '@/lib/types';

const curated: Record<string, { image: string; text: string; alt: string }> = {
  'sw-068': {
    image: '/mnemonic-mimi.png',
    text: 'Mimi klingt wie „Mieze“: Die miauende Katze zeigt im Spiegel auf sich selbst – „ich!“',
    alt: 'Eine miauende Katze zeigt vor einem Spiegel auf sich selbst.',
  },
  'sw-025': {
    image: '/mnemonic-kifungua-kinywa.png',
    text: 'Ein King Kong mit Kuhflecken öffnet beim Frühstück den Mund und brüllt „wa!“ – kifungua kinywa. Wörtlich: „das, was den Mund öffnet“.',
    alt: 'Ein freundlicher Gorilla mit Kuhflecken öffnet beim Frühstück den Mund.',
  },
};

export function mnemonicImageFor(word: VocabularyItem) {
  return word.imageMediaId ? undefined : curated[word.id];
}

export function mnemonicTextFor(word: VocabularyItem) {
  if (word.personalMnemonic) return word.personalMnemonic;
  return mnemonicSuggestionFor(word);
}

export function mnemonicSuggestionFor(word: VocabularyItem) {
  const suggestion = curated[word.id];
  if (suggestion && (!word.mnemonicSuggestion || word.mnemonicSuggestion === 'Wörtlich: das, was den Mund öffnet.')) return suggestion.text;
  return word.mnemonicSuggestion;
}
