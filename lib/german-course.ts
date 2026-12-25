import { newCard } from '@/lib/scheduler';
import type { GrammarExercise, VocabularyItem } from '@/lib/types';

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

const sevenIds = (start: number) => Array.from({ length: 7 }, (_, index) =>
  `de-${String(start + index).padStart(3, '0')}`,
);

export const germanPacks: Array<{
  id: string;
  week: number;
  title: string;
  goal: string;
  grammarRuleSw: string;
  vocabularyIds: string[];
}> = [
  {
    id: 'de-greetings',
    week: 1,
    title: 'Salamu za kwanza',
    goal: 'Salimia mtu na umshukuru kwa Kijerumani.',
    grammarRuleSw: 'Majina ya Kijerumani huanza kwa herufi kubwa. Guten Morgen, Guten Tag na Guten Abend ni salamu zinazojifunzwa kama vifungu kamili.',
    vocabularyIds: ['de-001', 'de-002', 'de-003', 'de-004', 'de-005', 'de-006', 'de-007'],
  },
  {
    id: 'de-introductions',
    week: 1,
    title: 'Kujitambulisha',
    goal: 'Sema jina lako na mahali unapotoka, kisha uliza mwenzako.',
    grammarRuleSw: 'Kitenzi hubadilika kulingana na nafsi: ich bin lakini du bist; ich heiße lakini du heißt. Katika swali, kitenzi huja kabla ya du.',
    vocabularyIds: ['de-008', 'de-009', 'de-010', 'de-011', 'de-012', 'de-013', 'de-014'],
  },
  { id: 'de-nouns', week: 1, title: 'Majina na artikeli', goal: 'Tambua der, die, das na maumbo ya wingi.', grammarRuleSw: 'Jifunze jina pamoja na der, die au das. Majina huanza kwa herufi kubwa. Katika wingi, artikeli ni die lakini umbo la jina linaweza kubadilika.', vocabularyIds: sevenIds(15) },
  { id: 'de-family', week: 1, title: 'Familia na umiliki', goal: 'Taja watu wa familia na utumie mein au meine.', grammarRuleSw: 'Katika mifano hii, mein hutumika pamoja na majina ya kiume kama Vater; meine hutumika pamoja na majina ya kike kama Mutter.', vocabularyIds: sevenIds(22) },
  { id: 'de-questions', week: 1, title: 'Maswali ya msingi', goal: 'Uliza maswali rahisi na sema usipoelewa.', grammarRuleSw: 'Maswali ya Wer, Was na Wo huanza kwa neno la kuuliza, kisha kitenzi. nicht hukana kitendo au kauli; kein na keine hukana jina.', vocabularyIds: sevenIds(29) },
  { id: 'de-present', week: 2, title: 'Vitenzi vya kila siku', goal: 'Tumia ich na du katika wakati wa sasa.', grammarRuleSw: 'Katika wakati wa sasa, ich mara nyingi huenda na -e, du na -st. Baadhi ya vitenzi hubadilika zaidi: du sprichst, du hast.', vocabularyIds: sevenIds(36) },
  { id: 'de-food', week: 2, title: 'Chakula na kuagiza', goal: 'Omba chakula, uliza bei na lipa.', grammarRuleSw: 'Ich möchte ni njia ya heshima ya kuomba. Jifunze majina ya chakula pamoja na artikeli zake: das Wasser, der Tee, das Brot.', vocabularyIds: sevenIds(43) },
  { id: 'de-time', week: 2, title: 'Siku na saa', goal: 'Panga matukio kwa leo, kesho na saa.', grammarRuleSw: 'Ukiweka Heute au Morgen mwanzoni mwa sentensi ya taarifa, kitenzi huja nafasi ya pili: Heute lerne ich. Tumia um kabla ya saa na am kabla ya siku ya wiki.', vocabularyIds: sevenIds(50) },
  { id: 'de-directions', week: 2, title: 'Njia na maeneo', goal: 'Uliza mahali na uelekeze njia.', grammarRuleSw: 'Wo ist huuliza mahali. Unapoelekea sehemu, zu dem hufupishwa kuwa zum katika mfano zum Bahnhof.', vocabularyIds: sevenIds(57) },
  { id: 'de-help', week: 2, title: 'Kuomba msaada', goal: 'Omba msaada kwa heshima katika hali za kila siku.', grammarRuleSw: 'Sie kwa herufi kubwa ni umbo la heshima. Katika swali la heshima, kitenzi huja kwanza: Können Sie …? Termin ni jina la kiume; hapa tumia einen Termin.', vocabularyIds: sevenIds(64) },
];

type GermanRow = [
  target: string,
  translation: string,
  partOfSpeech: NonNullable<VocabularyItem['partOfSpeech']>,
  exampleTarget: string,
  exampleTranslation: string,
  noteSw: string,
  details?: Omit<NonNullable<VocabularyItem['german']>, 'noteSw'>,
];

const additionalUnits: Array<{ packId: string; start: number; category: string; rows: GermanRow[] }> = [
  {
    packId: 'de-nouns', start: 15, category: 'Majina na artikeli', rows: [
      ['der Mann', 'mwanamume', 'noun', 'Der Mann ist hier.', 'Mwanamume yuko hapa.', 'der hutumika pamoja na jina hili. Jifunze jina na artikeli yake kama kitu kimoja.', { article: 'der', plural: 'die Männer' }],
      ['die Frau', 'mwanamke', 'noun', 'Die Frau kommt.', 'Mwanamke anakuja.', 'Artikeli ya jina hili ni die.', { article: 'die', plural: 'die Frauen' }],
      ['das Kind', 'mtoto', 'noun', 'Das Kind spielt.', 'Mtoto anacheza.', 'Artikeli ya Kind ni das. Wingi wake ni Kinder.', { article: 'das', plural: 'die Kinder' }],
      ['der Freund', 'rafiki wa kiume', 'noun', 'Mein Freund ist hier.', 'Rafiki yangu wa kiume yuko hapa.', 'Freund humaanisha rafiki wa kiume; Freundin ni rafiki wa kike.', { article: 'der', plural: 'die Freunde' }],
      ['die Freundin', 'rafiki wa kike', 'noun', 'Meine Freundin lernt Deutsch.', 'Rafiki yangu wa kike anajifunza Kijerumani.', 'Kiambishi -in kinaonyesha mtu wa kike katika jina hili.', { article: 'die', plural: 'die Freundinnen' }],
      ['das Haus', 'nyumba', 'noun', 'Das Haus ist groß.', 'Nyumba ni kubwa.', 'Haus ina artikeli das; wingi Häuser hubadilisha au kuwa äu.', { article: 'das', plural: 'die Häuser' }],
      ['der Tisch', 'meza', 'noun', 'Der Tisch ist klein.', 'Meza ni ndogo.', 'Tisch ina artikeli der. Katika wingi, artikeli inakuwa die.', { article: 'der', plural: 'die Tische' }],
    ],
  },
  {
    packId: 'de-family', start: 22, category: 'Familia na umiliki', rows: [
      ['die Mutter', 'mama', 'noun', 'Meine Mutter ist hier.', 'Mama yangu yuko hapa.', 'Mutter ni jina la kike; tumia die na meine.', { article: 'die', plural: 'die Mütter' }],
      ['der Vater', 'baba', 'noun', 'Mein Vater arbeitet.', 'Baba yangu anafanya kazi.', 'Vater ni jina la kiume; tumia der na mein.', { article: 'der', plural: 'die Väter' }],
      ['der Bruder', 'kaka au ndugu wa kiume', 'noun', 'Mein Bruder heißt Ali.', 'Kaka yangu anaitwa Ali.', 'Bruder ni ndugu wa kiume. Wingi wake ni Brüder.', { article: 'der', plural: 'die Brüder' }],
      ['die Schwester', 'dada au ndugu wa kike', 'noun', 'Meine Schwester kommt.', 'Dada yangu anakuja.', 'Schwester ni ndugu wa kike; wingi ni Schwestern.', { article: 'die', plural: 'die Schwestern' }],
      ['mein Vater', 'baba yangu', 'phrase', 'Das ist mein Vater.', 'Huyu ni baba yangu.', 'Tumia mein pamoja na Vater katika hali hii.'],
      ['meine Mutter', 'mama yangu', 'phrase', 'Das ist meine Mutter.', 'Huyu ni mama yangu.', 'Tumia meine pamoja na Mutter katika hali hii.'],
      ['Das ist meine Familie.', 'Hii ndiyo familia yangu.', 'phrase', 'Das ist meine Familie.', 'Hii ndiyo familia yangu.', 'Das ist humaanisha huyu ni au hii ni, kutegemea muktadha.'],
    ],
  },
  {
    packId: 'de-questions', start: 29, category: 'Maswali', rows: [
      ['Was ist das?', 'Hiki ni nini?', 'phrase', 'Was ist das? — Das ist ein Buch.', 'Hiki ni nini? — Hiki ni kitabu.', 'Was huuliza kitu au jambo.'],
      ['Wer ist das?', 'Huyu ni nani?', 'phrase', 'Wer ist das? — Das ist Ali.', 'Huyu ni nani? — Huyu ni Ali.', 'Wer huuliza kuhusu mtu.'],
      ['Wo wohnst du?', 'Unaishi wapi?', 'phrase', 'Wo wohnst du? — In Berlin.', 'Unaishi wapi? — Berlin.', 'Wo huuliza mahali; wohnst ni umbo la du la wohnen.'],
      ['Ich wohne in …', 'Ninaishi …', 'verb', 'Ich wohne in Berlin.', 'Ninaishi Berlin.', 'in huonyesha mahali; kwa majina mengi ya miji sema in Berlin.', { infinitive: 'wohnen', forms: ['ich wohne', 'du wohnst', 'er/sie wohnt', 'wir wohnen'] }],
      ['Ich verstehe nicht.', 'Sielewi.', 'phrase', 'Entschuldigung, ich verstehe nicht.', 'Samahani, sielewi.', 'nicht huweka sentensi katika hali ya kukanusha.'],
      ['Ich habe keine Zeit.', 'Sina muda.', 'phrase', 'Heute habe ich keine Zeit.', 'Leo sina muda.', 'keine hukana jina la kike Zeit katika sentensi hii.'],
      ['Kannst du das wiederholen?', 'Unaweza kurudia hilo?', 'phrase', 'Kannst du das wiederholen, bitte?', 'Unaweza kurudia hilo, tafadhali?', 'Swali hili linafaa unapohitaji mtu arudie alichosema.'],
    ],
  },
  {
    packId: 'de-present', start: 36, category: 'Vitenzi vya sasa', rows: [
      ['ich lerne', 'ninajifunza', 'verb', 'Ich lerne Deutsch.', 'Ninajifunza Kijerumani.', 'Katika wakati wa sasa, ich mara nyingi huenda na mwisho -e.', { infinitive: 'lernen', forms: ['ich lerne', 'du lernst', 'er/sie lernt', 'wir lernen'] }],
      ['ich spreche', 'ninazungumza', 'verb', 'Ich spreche Deutsch.', 'Ninazungumza Kijerumani.', 'sprechen hubadilika katika du na er/sie: sprichst, spricht.', { infinitive: 'sprechen', forms: ['ich spreche', 'du sprichst', 'er/sie spricht', 'wir sprechen'] }],
      ['ich wohne', 'ninaishi', 'verb', 'Ich wohne in Köln.', 'Ninaishi Köln.', 'wohnen ni kuishi katika mahali fulani.', { infinitive: 'wohnen', forms: ['ich wohne', 'du wohnst', 'er/sie wohnt', 'wir wohnen'] }],
      ['ich arbeite', 'ninafanya kazi', 'verb', 'Ich arbeite heute.', 'Ninafanya kazi leo.', 'arbeiten ina -e- ya ziada katika du arbeitest na er/sie arbeitet.', { infinitive: 'arbeiten', forms: ['ich arbeite', 'du arbeitest', 'er/sie arbeitet', 'wir arbeiten'] }],
      ['ich mache', 'ninafanya', 'verb', 'Ich mache das.', 'Ninafanya hilo.', 'machen ni kufanya; mwisho wa ich ni -e.', { infinitive: 'machen', forms: ['ich mache', 'du machst', 'er/sie macht', 'wir machen'] }],
      ['ich gehe', 'ninakwenda', 'verb', 'Ich gehe nach Hause.', 'Ninakwenda nyumbani.', 'gehen ni kwenda; nach Hause humaanisha kwenda nyumbani.', { infinitive: 'gehen', forms: ['ich gehe', 'du gehst', 'er/sie geht', 'wir gehen'] }],
      ['ich habe', 'nina', 'verb', 'Ich habe ein Buch.', 'Nina kitabu.', 'haben hubadilika katika du: du hast.', { infinitive: 'haben', forms: ['ich habe', 'du hast', 'er/sie hat', 'wir haben'] }],
    ],
  },
  {
    packId: 'de-food', start: 43, category: 'Chakula', rows: [
      ['das Wasser', 'maji', 'noun', 'Das Wasser ist kalt.', 'Maji ni baridi.', 'Wasser kwa kawaida hutumiwa bila wingi katika maana ya maji.', { article: 'das' }],
      ['der Tee', 'chai', 'noun', 'Der Tee ist heiß.', 'Chai ni ya moto.', 'Tee ina artikeli der.', { article: 'der', plural: 'die Tees' }],
      ['das Brot', 'mkate', 'noun', 'Das Brot ist frisch.', 'Mkate ni mpya.', 'Brot ina artikeli das.', { article: 'das', plural: 'die Brote' }],
      ['der Reis', 'mchele au wali', 'noun', 'Ich esse Reis.', 'Ninakula wali.', 'Reis kwa kawaida hutumiwa bila wingi katika maana ya chakula.', { article: 'der' }],
      ['Ich möchte …', 'Ningependa …', 'verb', 'Ich möchte Wasser.', 'Ningependa maji.', 'möchte ni umbo la heshima linalotokana na mögen; hutumiwa kuomba kitu.', { infinitive: 'mögen', forms: ['ich möchte', 'du möchtest', 'er/sie möchte', 'wir möchten'] }],
      ['Was kostet das?', 'Hiyo inagharimu kiasi gani?', 'phrase', 'Was kostet das Brot?', 'Mkate unagharimu kiasi gani?', 'Was kostet das? hutumika kuuliza bei.'],
      ['Die Rechnung, bitte.', 'Bili, tafadhali.', 'phrase', 'Die Rechnung, bitte.', 'Bili, tafadhali.', 'Rechnung ina artikeli die; sentensi hii hutumiwa kuomba bili.', { article: 'die', plural: 'die Rechnungen' }],
    ],
  },
  {
    packId: 'de-time', start: 50, category: 'Siku na saa', rows: [
      ['heute', 'leo', 'adverb', 'Heute lerne ich Deutsch.', 'Leo ninajifunza Kijerumani.', 'heute humaanisha siku ya leo.'],
      ['morgen', 'kesho', 'adverb', 'Morgen arbeite ich.', 'Kesho ninafanya kazi.', 'morgen kwa herufi ndogo ni kesho; der Morgen ni asubuhi.'],
      ['gestern', 'jana', 'adverb', 'Gestern war ich hier.', 'Jana nilikuwa hapa.', 'gestern hutaja siku iliyopita.'],
      ['jetzt', 'sasa', 'adverb', 'Ich komme jetzt.', 'Ninakuja sasa.', 'jetzt hutaja wakati huu.'],
      ['um acht Uhr', 'saa 08:00', 'phrase', 'Wir treffen uns um acht Uhr.', 'Tunakutana saa 08:00.', 'Katika Kijerumani um hutumika kabla ya saa. Acht Uhr inaweza kuwa 08:00 au 20:00 kulingana na muktadha.'],
      ['am Montag', 'Jumatatu', 'phrase', 'Am Montag arbeite ich.', 'Jumatatu ninafanya kazi.', 'Tumia am kabla ya siku ya wiki: am Montag.'],
      ['Ich gehe morgen.', 'Nitakwenda kesho.', 'phrase', 'Ich gehe morgen zum Markt.', 'Nitakwenda sokoni kesho.', 'Wakati wa sasa unaweza kueleza mpango wa kesho ikiwa neno morgen lipo.'],
    ],
  },
  {
    packId: 'de-directions', start: 57, category: 'Njia', rows: [
      ['Wo ist …?', '… iko wapi?', 'phrase', 'Wo ist der Bahnhof?', 'Kituo cha treni kiko wapi?', 'Wo ist hutumika kuuliza mahali pa kitu au sehemu.'],
      ['links', 'kushoto', 'adverb', 'Gehen Sie links.', 'Nenda kushoto.', 'links ni upande wa kushoto.'],
      ['rechts', 'kulia', 'adverb', 'Gehen Sie rechts.', 'Nenda kulia.', 'rechts ni upande wa kulia.'],
      ['geradeaus', 'moja kwa moja', 'adverb', 'Gehen Sie geradeaus.', 'Nenda moja kwa moja.', 'geradeaus hutumika kutoa mwelekeo wa moja kwa moja.'],
      ['die Straße', 'barabara', 'noun', 'Die Straße ist lang.', 'Barabara ni ndefu.', 'Straße ina artikeli die. Alama ß hutamkwa kama s.', { article: 'die', plural: 'die Straßen' }],
      ['der Bahnhof', 'kituo cha treni', 'noun', 'Der Bahnhof ist hier.', 'Kituo cha treni kiko hapa.', 'Bahnhof ina artikeli der.', { article: 'der', plural: 'die Bahnhöfe' }],
      ['Ich gehe zum Bahnhof.', 'Ninakwenda kituo cha treni.', 'phrase', 'Ich gehe zum Bahnhof.', 'Ninakwenda kituo cha treni.', 'zum ni muunganiko wa zu dem; hutumika hapa kuonyesha mahali unakoenda.'],
    ],
  },
  {
    packId: 'de-help', start: 64, category: 'Msaada', rows: [
      ['Ich brauche Hilfe.', 'Ninahitaji msaada.', 'phrase', 'Entschuldigung, ich brauche Hilfe.', 'Samahani, ninahitaji msaada.', 'Hilfe ina artikeli die; hapa hutumiwa bila artikeli.'],
      ['Können Sie mir helfen?', 'Unaweza kunisaidia? (kwa heshima)', 'phrase', 'Können Sie mir helfen, bitte?', 'Unaweza kunisaidia, tafadhali?', 'Sie kwa herufi kubwa ni wewe ya heshima.'],
      ['Ich habe eine Frage.', 'Nina swali.', 'phrase', 'Ich habe eine Frage.', 'Nina swali.', 'Frage ni jina la kike; baada ya habe tumia eine.'],
      ['Ich bin krank.', 'Mimi ni mgonjwa.', 'phrase', 'Ich bin heute krank.', 'Leo mimi ni mgonjwa.', 'krank ni kivumishi cha mgonjwa.'],
      ['Ich muss zum Arzt.', 'Lazima niende kwa daktari.', 'phrase', 'Ich muss heute zum Arzt.', 'Lazima niende kwa daktari leo.', 'muss hutumika kuonyesha lazima; Arzt ina artikeli der.'],
      ['Ich möchte einen Termin.', 'Ningependa miadi.', 'phrase', 'Ich möchte einen Termin.', 'Ningependa miadi.', 'Termin ni jina la kiume; einen ni umbo la ein baada ya möchte.'],
      ['Vielen Dank für Ihre Hilfe.', 'Asante sana kwa msaada wako.', 'phrase', 'Vielen Dank für Ihre Hilfe.', 'Asante sana kwa msaada wako.', 'Ihre ni umbo la heshima la yako katika sentensi hii.'],
    ],
  },
];

const additionalSeeds: GermanSeed[] = additionalUnits.flatMap((unit) =>
  unit.rows.map(([target, translation, partOfSpeech, exampleTarget, exampleTranslation, noteSw, details], index) => ({
    id: `de-${String(unit.start + index).padStart(3, '0')}`,
    target,
    translation,
    category: unit.category,
    partOfSpeech,
    exampleTarget,
    exampleTranslation,
    german: { ...details, noteSw },
    learningPackId: unit.packId,
  })),
);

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
  ...additionalSeeds,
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

type GermanExerciseRow = [
  unitId: string,
  vocabularyId: string,
  kind: GrammarExercise['kind'],
  title: string,
  prompt: string,
  answer: string,
  explanation: string,
];

const exerciseRows: GermanExerciseRow[] = [
  ['de-greetings', 'de-002', 'build', 'Salamu ya asubuhi', 'Sema kwa Kijerumani: “Habari za asubuhi!”', 'Guten Morgen!', 'Guten Morgen ni salamu ya asubuhi.'],
  ['de-greetings', 'de-006', 'build', 'Kushukuru', 'Sema kwa Kijerumani: “Asante!”', 'Danke!', 'Danke hutumika kushukuru.'],
  ['de-greetings', 'de-007', 'sentence', 'Jibu la shukrani', 'Mtu amesema Danke. Jibu kwa Kijerumani.', 'Bitte!', 'Bitte hapa humaanisha karibu; katika ombi inaweza kumaanisha tafadhali.'],
  ['de-introductions', 'de-010', 'sentence', 'Jina lako', 'Sema kwa Kijerumani: “Ninaitwa Amina.”', 'Ich heiße Amina.', 'Ich heiße hutumika kujitambulisha kwa jina.'],
  ['de-introductions', 'de-011', 'build', 'Uliza jina', 'Uliza kwa Kijerumani: “Unaitwa nani?”', 'Wie heißt du?', 'Katika swali hili heißen hubadilika kuwa heißt kwa du.'],
  ['de-introductions', 'de-014', 'sentence', 'Mimi ni', 'Sema kwa Kijerumani: “Mimi ni Ali.”', 'Ich bin Ali.', 'bin ni umbo la ich la kitenzi sein.'],
  ['de-nouns', 'de-015', 'analyze', 'Artikeli ya jina', 'Andika kwa Kijerumani “mwanamume” pamoja na artikeli yake.', 'der Mann', 'Jifunze der pamoja na Mann. Majina ya Kijerumani huanza kwa herufi kubwa.'],
  ['de-nouns', 'de-017', 'transform', 'Wingi wa Kind', 'Andika wingi wa jina “mtoto” kwa Kijerumani pamoja na artikeli.', 'die Kinder', 'Katika wingi, das Kind hubadilika kuwa die Kinder.'],
  ['de-nouns', 'de-020', 'transform', 'Wingi wa Haus', 'Andika wingi wa jina “nyumba” kwa Kijerumani pamoja na artikeli.', 'die Häuser', 'das Haus huwa die Häuser katika wingi.'],
  ['de-family', 'de-026', 'build', 'Baba yangu', 'Sema kwa Kijerumani: “baba yangu”.', 'mein Vater', 'Vater hutumia mein katika umbo hili.'],
  ['de-family', 'de-027', 'build', 'Mama yangu', 'Sema kwa Kijerumani: “mama yangu”.', 'meine Mutter', 'Mutter hutumia meine katika umbo hili.'],
  ['de-family', 'de-028', 'sentence', 'Familia yangu', 'Sema kwa Kijerumani: “Hii ndiyo familia yangu.”', 'Das ist meine Familie.', 'Familie ni jina la kike; tumia meine.'],
  ['de-questions', 'de-030', 'build', 'Uliza kuhusu mtu', 'Uliza kwa Kijerumani: “Huyu ni nani?”', 'Wer ist das?', 'Wer huuliza kuhusu mtu.'],
  ['de-questions', 'de-031', 'build', 'Uliza makazi', 'Uliza kwa Kijerumani: “Unaishi wapi?”', 'Wo wohnst du?', 'Katika swali, Wo huja kwanza na kitenzi wohnst hufuata.'],
  ['de-questions', 'de-033', 'negative', 'Sielewi', 'Sema kwa Kijerumani: “Sielewi.”', 'Ich verstehe nicht.', 'nicht hukana kauli hii.'],
  ['de-present', 'de-036', 'transform', 'Du na lernen', 'Tumia kitenzi lernen kwa du katika wakati wa sasa.', 'du lernst', 'Kwa du, lernen huwa lernst.'],
  ['de-present', 'de-037', 'transform', 'Du na sprechen', 'Tumia kitenzi sprechen kwa du katika wakati wa sasa.', 'du sprichst', 'sprechen hubadilisha e kuwa i katika du sprichst.'],
  ['de-present', 'de-042', 'transform', 'Du na haben', 'Tumia kitenzi haben kwa du katika wakati wa sasa.', 'du hast', 'haben si ya kawaida kabisa: du hast.'],
  ['de-food', 'de-047', 'sentence', 'Omba maji', 'Sema kwa Kijerumani: “Ningependa maji.”', 'Ich möchte Wasser.', 'möchte hutumika kuomba kitu kwa heshima.'],
  ['de-food', 'de-048', 'build', 'Uliza bei ya mkate', 'Uliza kwa Kijerumani: “Mkate unagharimu kiasi gani?”', 'Was kostet das Brot?', 'Was kostet hutumika kuuliza bei.'],
  ['de-food', 'de-049', 'sentence', 'Omba bili', 'Sema kwa Kijerumani: “Bili, tafadhali.”', 'Die Rechnung, bitte.', 'Rechnung ni jina la kike: die Rechnung.'],
  ['de-time', 'de-050', 'sentence', 'Leo', 'Sema kwa Kijerumani: “Leo ninajifunza Kijerumani.”', 'Heute lerne ich Deutsch.', 'Ikiwa Heute iko kwanza, kitenzi lerne hufuata kabla ya ich.'],
  ['de-time', 'de-051', 'sentence', 'Kesho', 'Sema kwa Kijerumani: “Kesho ninafanya kazi.”', 'Morgen arbeite ich.', 'Wakati wa sasa unaweza kutumiwa kwa mpango wa kesho.'],
  ['de-time', 'de-054', 'sentence', 'Saa', 'Sema kwa Kijerumani: “Tunakutana saa 08:00.”', 'Wir treffen uns um acht Uhr.', 'um hutumika kabla ya saa.'],
  ['de-directions', 'de-062', 'build', 'Kituo cha treni', 'Uliza kwa Kijerumani: “Kituo cha treni kiko wapi?”', 'Wo ist der Bahnhof?', 'Bahnhof hutumia artikeli der katika swali hili.'],
  ['de-directions', 'de-059', 'sentence', 'Elekeza njia', 'Sema kwa heshima kwa Kijerumani: “Nenda kulia.”', 'Gehen Sie rechts.', 'Sie kwa herufi kubwa hutumika kumheshimu unayemwelekeza.'],
  ['de-directions', 'de-063', 'sentence', 'Kwenda kituoni', 'Sema kwa Kijerumani: “Ninakwenda kituo cha treni.”', 'Ich gehe zum Bahnhof.', 'zum ni muunganiko wa zu dem.'],
  ['de-help', 'de-065', 'sentence', 'Omba msaada kwa heshima', 'Uliza kwa Kijerumani: “Unaweza kunisaidia?” kwa heshima.', 'Können Sie mir helfen?', 'Können Sie ni muundo wa swali la heshima.'],
  ['de-help', 'de-066', 'sentence', 'Swali moja', 'Sema kwa Kijerumani: “Nina swali.”', 'Ich habe eine Frage.', 'Frage ni jina la kike; tumia eine.'],
  ['de-help', 'de-069', 'sentence', 'Omba miadi', 'Sema kwa Kijerumani: “Ningependa miadi.”', 'Ich möchte einen Termin.', 'Termin ni jina la kiume; hapa ein hubadilika kuwa einen.'],
];

export function createGermanGrammarExercises(now = new Date()): GrammarExercise[] {
  return exerciseRows.map(([lessonId, vocabularyId, kind, title, prompt, answer, explanation], index) => ({
    id: `de-grammar-${String(index + 1).padStart(3, '0')}`,
    lessonId,
    vocabularyId,
    kind,
    title,
    prompt,
    answer,
    explanation,
    card: newCard(now),
  }));
}
