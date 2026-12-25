import { newCard } from '@/lib/scheduler';
import type { VocabularyItem } from '@/lib/types';

type GermanSeed = Pick<
  VocabularyItem,
  | 'id'
  | 'target'
  | 'translation'
  | 'category'
  | 'partOfSpeech'
  | 'exampleTarget'
  | 'exampleTranslation'
  | 'german'
  | 'learningPackId'
>;

export const germanPacks = [
  {
    id: 'de-greetings',
    title: 'Salamu za kwanza',
    goal: 'Salimia mtu na umshukuru kwa Kijerumani.',
    vocabularyIds: ['de-001', 'de-002', 'de-003', 'de-004', 'de-005', 'de-006', 'de-007'],
  },
  {
    id: 'de-introductions',
    title: 'Kujitambulisha',
    goal: 'Sema jina lako na mahali unapotoka, kisha uliza mwenzako.',
    vocabularyIds: ['de-008', 'de-009', 'de-010', 'de-011', 'de-012', 'de-013', 'de-014'],
  },
] as const;

const seeds: GermanSeed[] = [
  { id: 'de-001', target: 'Hallo!', translation: 'Hujambo!', category: 'Salamu', partOfSpeech: 'phrase', exampleTarget: 'Hallo, Amina!', exampleTranslation: 'Hujambo, Amina!', learningPackId: 'de-greetings', german: { noteSw: 'Salamu ya kawaida. Inaweza kutumiwa kwa mtu mmoja au wengi.' } },
  { id: 'de-002', target: 'Guten Morgen!', translation: 'Habari za asubuhi!', category: 'Salamu', partOfSpeech: 'phrase', exampleTarget: 'Guten Morgen, Sara!', exampleTranslation: 'Habari za asubuhi, Sara!', learningPackId: 'de-greetings', german: { noteSw: 'Morgen ni asubuhi. Guten ni umbo la gut katika salamu hii.' } },
  { id: 'de-003', target: 'Guten Tag!', translation: 'Habari za mchana!', category: 'Salamu', partOfSpeech: 'phrase', exampleTarget: 'Guten Tag, Herr Müller!', exampleTranslation: 'Habari za mchana, Bwana Müller!', learningPackId: 'de-greetings', german: { noteSw: 'Salamu hii ni ya heshima na hutumiwa wakati wa mchana.' } },
  { id: 'de-004', target: 'Guten Abend!', translation: 'Habari za jioni!', category: 'Salamu', partOfSpeech: 'phrase', exampleTarget: 'Guten Abend, Fatima!', exampleTranslation: 'Habari za jioni, Fatima!', learningPackId: 'de-greetings', german: { noteSw: 'Abend ni jioni. Salamu hii hutumiwa jioni.' } },
  { id: 'de-005', target: 'Tschüss!', translation: 'Kwaheri!', category: 'Salamu', partOfSpeech: 'phrase', exampleTarget: 'Tschüss, bis morgen!', exampleTranslation: 'Kwaheri, mpaka kesho!', learningPackId: 'de-greetings', german: { noteSw: 'Tschüss ni ya mazungumzo yasiyo rasmi. Katika mazingira rasmi, sema Auf Wiedersehen.' } },
  { id: 'de-006', target: 'Danke!', translation: 'Asante!', category: 'Adabu', partOfSpeech: 'phrase', exampleTarget: 'Danke für die Hilfe!', exampleTranslation: 'Asante kwa msaada!', learningPackId: 'de-greetings', german: { noteSw: 'Danke ni asante. Danke schön huongeza ukarimu.' } },
  { id: 'de-007', target: 'Bitte!', translation: 'Tafadhali! / Karibu!', category: 'Adabu', partOfSpeech: 'phrase', exampleTarget: 'Ein Wasser, bitte. — Bitte schön!', exampleTranslation: 'Maji, tafadhali. — Karibu!', learningPackId: 'de-greetings', german: { noteSw: 'Bitte hutegemea muktadha: unaweza kuomba kitu au kujibu Danke.' } },
  { id: 'de-008', target: 'ich', translation: 'mimi', category: 'Kujitambulisha', partOfSpeech: 'pronoun', exampleTarget: 'Ich bin Amina.', exampleTranslation: 'Mimi ni Amina.', learningPackId: 'de-introductions', german: { noteSw: 'Ich huandikwa kwa herufi ndogo isipokuwa mwanzoni mwa sentensi.' } },
  { id: 'de-009', target: 'du', translation: 'wewe', category: 'Kujitambulisha', partOfSpeech: 'pronoun', exampleTarget: 'Du bist Ali.', exampleTranslation: 'Wewe ni Ali.', learningPackId: 'de-introductions', german: { noteSw: 'Du hutumiwa kwa mtu unayemfahamu. Sie ni umbo la heshima.' } },
  { id: 'de-010', target: 'Ich heiße …', translation: 'Ninaitwa …', category: 'Kujitambulisha', partOfSpeech: 'verb', exampleTarget: 'Ich heiße Amina.', exampleTranslation: 'Ninaitwa Amina.', learningPackId: 'de-introductions', german: { infinitive: 'heißen', forms: ['ich heiße', 'du heißt', 'er/sie heißt', 'wir heißen'], noteSw: 'heißen humaanisha kuitwa. Alama ß hutamkwa kama s mbili.' } },
  { id: 'de-011', target: 'Wie heißt du?', translation: 'Unaitwa nani?', category: 'Kujitambulisha', partOfSpeech: 'phrase', exampleTarget: 'Wie heißt du? — Ich heiße Ali.', exampleTranslation: 'Unaitwa nani? — Ninaitwa Ali.', learningPackId: 'de-introductions', german: { noteSw: 'Wie huuliza jinsi; sentensi hii hutumiwa kuuliza jina.' } },
  { id: 'de-012', target: 'Ich komme aus …', translation: 'Ninatoka …', category: 'Kujitambulisha', partOfSpeech: 'verb', exampleTarget: 'Ich komme aus Tansania.', exampleTranslation: 'Ninatoka Tanzania.', learningPackId: 'de-introductions', german: { infinitive: 'kommen', forms: ['ich komme', 'du kommst', 'er/sie kommt', 'wir kommen'], noteSw: 'aus huonyesha mahali unapotoka. Komme ni umbo la ich.' } },
  { id: 'de-013', target: 'Woher kommst du?', translation: 'Unatoka wapi?', category: 'Kujitambulisha', partOfSpeech: 'phrase', exampleTarget: 'Woher kommst du? — Aus Tansania.', exampleTranslation: 'Unatoka wapi? — Tanzania.', learningPackId: 'de-introductions', german: { noteSw: 'Woher huuliza asili au mahali mtu anapotoka.' } },
  { id: 'de-014', target: 'Ich bin …', translation: 'Mimi ni …', category: 'Kujitambulisha', partOfSpeech: 'verb', exampleTarget: 'Ich bin Ali.', exampleTranslation: 'Mimi ni Ali.', learningPackId: 'de-introductions', german: { infinitive: 'sein', forms: ['ich bin', 'du bist', 'er/sie ist', 'wir sind'], noteSw: 'Sein ni kitenzi kisicho na mpangilio wa kawaida. Jifunze maumbo yake moja kwa moja.' } },
];

export function createGermanVocabulary(now = new Date()): VocabularyItem[] {
  return seeds.map((seed) => ({
    ...seed,
    language: 'de',
    learningStatus: seed.learningPackId === 'de-greetings' ? 'active' : 'planned',
    cefrLevel: 'A1',
    card: newCard(now),
    createdAt: now.toISOString(),
    updatedAt: now.toISOString(),
  }));
}
