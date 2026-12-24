import type { GrammarExercise, VocabularyItem } from '@/lib/types';

type WordSeed = {
  id: string;
  unit: string;
  target: string;
  translation: string;
  pos: NonNullable<VocabularyItem['partOfSpeech']>;
  mnemonic: string;
  example?: [string, string];
  linked?: string;
  nounClass?: string;
  lemma?: string;
  verbProfileId?: string;
  notes?: string;
};

const words: WordSeed[] = [
  { id: 'sw-120', unit: 'a1-things', target: 'kitabu', translation: 'Buch', pos: 'noun', nounClass: 'ki-/vi-', lemma: 'kitabu', mnemonic: 'Bildidee: Ein einzelnes Buch trägt ein großes KI auf dem Umschlag.', example: ['Kitabu kiko hapa.', 'Das Buch ist hier.'] },
  { id: 'sw-121', unit: 'a1-things', target: 'vitabu', translation: 'Bücher', pos: 'noun', nounClass: 'ki-/vi-', lemma: 'kitabu', linked: 'sw-120', mnemonic: 'Mehrere Bücher: KI wird VI. Stelle dir einen ganzen Stapel vor.', example: ['Vitabu viko hapa.', 'Die Bücher sind hier.'] },
  { id: 'sw-122', unit: 'a1-things', target: 'kiti', translation: 'Stuhl', pos: 'noun', nounClass: 'ki-/vi-', lemma: 'kiti', mnemonic: 'Ein KI-TI ist ein einzelner Stuhl. Zeichne ihn mit einem KI auf der Lehne.', example: ['Kiti kiko hapa.', 'Der Stuhl ist hier.'] },
  { id: 'sw-123', unit: 'a1-things', target: 'viti', translation: 'Stühle', pos: 'noun', nounClass: 'ki-/vi-', lemma: 'kiti', linked: 'sw-122', mnemonic: 'Viele Stühle stehen im VIeck: viti.', example: ['Viti viko hapa.', 'Die Stühle sind hier.'] },
  { id: 'sw-124', unit: 'a1-things', target: 'kikombe', translation: 'Tasse / Becher', pos: 'noun', nounClass: 'ki-/vi-', lemma: 'kikombe', mnemonic: 'Bildidee: eine Tasse mit KI auf dem Henkel.', example: ['Kikombe kiko mezani.', 'Die Tasse steht auf dem Tisch.'] },
  { id: 'sw-125', unit: 'a1-things', target: 'vikombe', translation: 'Tassen / Becher', pos: 'noun', nounClass: 'ki-/vi-', lemma: 'kikombe', linked: 'sw-124', mnemonic: 'Viele Tassen: Die Vorsilbe wechselt zu VI.', example: ['Vikombe viko mezani.', 'Die Tassen stehen auf dem Tisch.'] },
  { id: 'sw-126', unit: 'a1-things', target: 'kitu / vitu', translation: 'Ding / Dinge', pos: 'noun', nounClass: 'ki-/vi-', lemma: 'kitu', mnemonic: 'KI = ein Ding, VI = viele Dinge.', example: ['Nataka kitu kimoja.', 'Ich möchte eine Sache.'], notes: 'Die Schrägstrichkarte zeigt beide Formen als Paar.' },

  { id: 'sw-127', unit: 'a1-describing', target: '-zuri', translation: 'gut / schön', pos: 'other', mnemonic: 'Der Stamm bleibt gleich; die Klasse liefert die Vorsilbe.', example: ['Kitabu kizuri.', 'Ein gutes Buch.'], notes: 'Nach ki-/vi-Nomen: kizuri / vizuri.' },
  { id: 'sw-128', unit: 'a1-describing', target: 'kitabu kizuri', translation: 'ein gutes / schönes Buch', pos: 'phrase', linked: 'sw-120', mnemonic: 'KI auf dem Buch, KI auch vor -zuri.', example: ['Nina kitabu kizuri.', 'Ich habe ein schönes Buch.'] },
  { id: 'sw-129', unit: 'a1-describing', target: 'vitabu vizuri', translation: 'gute / schöne Bücher', pos: 'phrase', linked: 'sw-121', mnemonic: 'VI auf den Büchern, VI auch vor -zuri.', example: ['Nina vitabu vizuri.', 'Ich habe schöne Bücher.'] },
  { id: 'sw-130', unit: 'a1-describing', target: '-kubwa', translation: 'groß', pos: 'other', mnemonic: 'KUBWA klingt kräftig und groß.', example: ['Kiti kikubwa.', 'Ein großer Stuhl.'], notes: 'Nach ki-/vi-Nomen: kikubwa / vikubwa.' },
  { id: 'sw-131', unit: 'a1-describing', target: 'kiti kikubwa / viti vikubwa', translation: 'großer Stuhl / große Stühle', pos: 'phrase', linked: 'sw-122', mnemonic: 'KI-KI im Singular, VI-VI im Plural.', example: ['Kiti kikubwa kiko hapa.', 'Der große Stuhl ist hier.'] },
  { id: 'sw-132', unit: 'a1-describing', target: '-dogo', translation: 'klein / wenig', pos: 'other', mnemonic: 'Kidogo heißt ein bisschen; -dogo ist klein.', example: ['Kikombe kidogo.', 'Eine kleine Tasse.'], notes: 'Nach ki-/vi-Nomen: kidogo / vidogo.' },
  { id: 'sw-133', unit: 'a1-describing', target: 'kikombe kidogo / vikombe vidogo', translation: 'kleine Tasse / kleine Tassen', pos: 'phrase', linked: 'sw-124', mnemonic: 'KI-KI bei einer Tasse, VI-VI bei mehreren.', example: ['Nina kikombe kidogo.', 'Ich habe eine kleine Tasse.'] },

  { id: 'sw-134', unit: 'a1-time-plan', target: 'leo', translation: 'heute', pos: 'adverb', mnemonic: 'LEO lebt im Jetzt: heute.', example: ['Ninakuja leo.', 'Ich komme heute.'] },
  { id: 'sw-135', unit: 'a1-time-plan', target: 'kesho', translation: 'morgen', pos: 'adverb', mnemonic: 'KESHO kommt später: morgen.', example: ['Nitakuja kesho.', 'Ich werde morgen kommen.'] },
  { id: 'sw-136', unit: 'a1-time-plan', target: 'jana', translation: 'gestern', pos: 'adverb', mnemonic: 'JANA war schon da: gestern.', example: ['Nilikuja jana.', 'Ich kam gestern.'] },
  { id: 'sw-137', unit: 'a1-time-plan', target: 'sasa', translation: 'jetzt', pos: 'adverb', mnemonic: 'SA-SA: sofort, jetzt.', example: ['Ninakuja sasa.', 'Ich komme jetzt.'] },
  { id: 'sw-138', unit: 'a1-time-plan', target: 'baadaye', translation: 'später', pos: 'adverb', mnemonic: 'Baaadaye – das Wort zieht sich in die Länge: später.', example: ['Nitakuja baadaye.', 'Ich werde später kommen.'] },
  { id: 'sw-139', unit: 'a1-time-plan', target: 'Nitakuja kesho.', translation: 'Ich werde morgen kommen.', pos: 'verb', verbProfileId: 'kuja', linked: 'sw-135', mnemonic: 'ni-ta-kuja: ich + Zukunft + kommen.', notes: 'Das Wort kesho nennt den Tag; -ta- im Verb markiert die Zukunft.' },
  { id: 'sw-140', unit: 'a1-time-plan', target: 'Nilikuja jana.', translation: 'Ich kam gestern.', pos: 'verb', verbProfileId: 'kuja', linked: 'sw-136', mnemonic: 'ni-li-kuja: ich + Vergangenheit + kommen.', notes: 'Jana nennt den Tag; -li- im Verb markiert die Vergangenheit.' },
];

// Früher als Eselsbrücke gespeicherte Regel- und Bedeutungshinweise.
export const weekTwoExplanationHints: Record<string, string> = Object.fromEntries(
  words.map((word) => [word.id, word.mnemonic]),
);

export const weekTwoVocabulary: Array<Omit<VocabularyItem, 'card' | 'createdAt' | 'updatedAt'>> = words.map((word) => ({
  id: word.id,
  language: 'sw',
  target: word.target,
  translation: word.translation,
  category: word.unit === 'a1-things' ? 'A1 · Dinge' : word.unit === 'a1-describing' ? 'A1 · Beschreiben' : 'A1 · Zeit & Planung',
  partOfSpeech: word.pos,
  nounClass: word.nounClass,
  lemma: word.lemma,
  verbProfileId: word.verbProfileId,
  exampleTarget: word.example?.[0],
  exampleTranslation: word.example?.[1],
  notes: [word.notes, word.mnemonic].filter(Boolean).join(' '),
  cefrLevel: 'A1',
  learningPackId: word.unit,
  curriculum: { unitId: word.unit, role: 'core', priority: 'now', linkedVocabularyId: word.linked, rationale: word.unit === 'a1-things' ? 'Dinge benennen und die ki-/vi-Mehrzahl sehen.' : word.unit === 'a1-describing' ? 'Eigenschaften mit der Nominalklasse abgleichen.' : 'Ereignisse zeitlich einordnen und passende Verbformen bilden.' },
}));

export function weekTwoIds(unit: string) { return words.filter((word) => word.unit === unit).map((word) => word.id); }

type ExerciseSeed = Omit<GrammarExercise, 'card'>;
export const weekTwoExerciseSeeds: ExerciseSeed[] = [
  { id: 'w2-food-infinitive', lessonId: 'infinitiv', vocabularyId: 'sw-026', kind: 'build', title: 'Ich möchte essen', prompt: 'Bilde: „Ich möchte essen.“', answer: 'Nataka kula.', alternatives: ['Ninataka kula.'], hint: 'Nach „ich möchte“ steht der Infinitiv kula.', explanation: 'Nataka kula. Das zweite Verb bleibt im Infinitiv.' },
  { id: 'w2-market-buy', lessonId: 'infinitiv', vocabularyId: 'sw-021', kind: 'build', title: 'Brot kaufen gehen', prompt: 'Bilde: „Ich gehe Brot kaufen.“', answer: 'Ninaenda kununua mkate.', alternatives: ['Naenda kununua mkate.'], hint: 'ninaenda + kununua + mkate', explanation: 'Das zweite Verb kununua bleibt im Infinitiv.' },
  { id: 'w2-weekday-plan', lessonId: 'wochentage', vocabularyId: 'sw-015', kind: 'sentence', title: 'Plan für Montag', prompt: 'Bilde: „Am Montag gehe ich zum Markt.“', answer: 'Jumatatu ninaenda sokoni.', alternatives: ['Ninaenda sokoni Jumatatu.', 'Jumatatu naenda sokoni.'], hint: 'Jumatatu + ninaenda + sokoni', explanation: 'Jumatatu nennt den Tag; ninaenda trägt die Verbform.' },
  ...([['sw-120', 'kitabu', 'vitabu'], ['sw-122', 'kiti', 'viti'], ['sw-124', 'kikombe', 'vikombe'], ['sw-126', 'kitu', 'vitu']] as const).map(([vocabularyId, singular, plural]) => ({ id: `w2-plural-${vocabularyId}`, lessonId: 'klasse-ki-vi', vocabularyId, kind: 'transform' as const, title: `Mehrzahl von ${singular}`, prompt: `Bilde die Mehrzahl von „${singular}“.`, answer: plural, hint: 'ki- wird zu vi-.', explanation: `${singular} → ${plural}: Die Nominalklasse wechselt von ki- zu vi-.` })),
  { id: 'w2-agreement-book', lessonId: 'adjektiv-ki-vi', vocabularyId: 'sw-128', kind: 'transform', title: 'Ein Buch, mehrere Bücher', prompt: 'Setze „kitabu kizuri“ in die Mehrzahl.', answer: 'vitabu vizuri', hint: 'Ändere die Vorsilbe an beiden Wörtern.', explanation: 'kitabu kizuri → vitabu vizuri: Nomen und Adjektiv tragen dieselbe Klasse.' },
  { id: 'w2-agreement-chair', lessonId: 'adjektiv-ki-vi', vocabularyId: 'sw-131', kind: 'transform', title: 'Ein Stuhl, mehrere Stühle', prompt: 'Setze „kiti kikubwa“ in die Mehrzahl.', answer: 'viti vikubwa', hint: 'ki- → vi- an beiden Wörtern.', explanation: 'kiti kikubwa → viti vikubwa.' },
  { id: 'w2-agreement-cup', lessonId: 'adjektiv-ki-vi', vocabularyId: 'sw-133', kind: 'transform', title: 'Eine Tasse, mehrere Tassen', prompt: 'Setze „kikombe kidogo“ in die Mehrzahl.', answer: 'vikombe vidogo', hint: 'ki- → vi- an beiden Wörtern.', explanation: 'kikombe kidogo → vikombe vidogo.' },
  { id: 'w2-future-tomorrow', lessonId: 'zeiten', vocabularyId: 'sw-139', kind: 'build', title: 'Morgen kommen', prompt: 'Bilde: „Ich werde morgen kommen.“', answer: 'Nitakuja kesho.', alternatives: ['nitakuja kesho'], hint: 'ni + ta + kuja · kesho', explanation: '-ta- markiert Zukunft; kesho bedeutet morgen.' },
  { id: 'w2-past-yesterday', lessonId: 'zeiten', vocabularyId: 'sw-140', kind: 'build', title: 'Gestern gekommen', prompt: 'Bilde: „Ich kam gestern.“', answer: 'Nilikuja jana.', alternatives: ['nilikuja jana'], hint: 'ni + li + kuja · jana', explanation: '-li- markiert Vergangenheit; jana bedeutet gestern.' },
];
