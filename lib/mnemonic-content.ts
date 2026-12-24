import type { VocabularyItem } from '@/lib/types';
import { weekTwoExplanationHints } from '@/lib/curriculum-week2';

const explanationHints: Record<string, string> = {
  'sw-012': 'Usiku = Nacht, mwema = gut.',
  'sw-021': 'nunua = kaufen, mkate = Brot',
  'sw-030': 'soko = Markt, sokoni = auf/zum Markt',
  'sw-031': 'naomba = ich bitte, maji = Wasser',
  'sw-040': 'ni-na-ku-shukuru: ich – jetzt – dir – danken',
  'sw-044': 'simu = Telefon',
  'sw-053': 'po = genauer Ort, ko = allgemeiner Ort, mo = innen',
  'sw-055': 'subiri = warte, kidogo = ein wenig, narudi = ich kehre zurück',
  'sw-056': 'jioni = Abend',
  'sw-063': 'jina = Name, langu = mein, ni = ist.',
  'sw-069': 'ni = ist, si = ist nicht. Beide bleiben für jede Person gleich.',
  'sw-074': 'ni-me-furahi: ich bin froh geworden; ku-ku-ona: dich zu sehen.',
  'sw-092': 'ghali = teuer, sana = sehr.',
  'sw-093': 'punguza = verringere, kidogo = ein wenig.',
  'sw-099': 'Aus m-toto wird wa-toto: Nur die Vorsilbe wechselt.',
  'sw-104': 'm-penzi: die Person, die man -penda (liebt).',
  'sw-108': 'wa-toto wa-na-cheza: Nomen und Verb tragen beide wa-.',
  'sw-109': 'ni-na: ich-mit. „Ich bin mit einem Bruder.“',
  'sw-110': 'si- verneint: aus Nina wird Sina.',
  ...weekTwoExplanationHints,
};

export function explanationHintFor(word: VocabularyItem) {
  const hint = explanationHints[word.id];
  return word.mnemonicSuggestion === hint ? hint : undefined;
}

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
  if (explanationHintFor(word)) return undefined;
  const suggestion = curated[word.id];
  if (suggestion && (!word.mnemonicSuggestion || word.mnemonicSuggestion === 'Wörtlich: das, was den Mund öffnet.')) return suggestion.text;
  return word.mnemonicSuggestion;
}
