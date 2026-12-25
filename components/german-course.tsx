'use client';

import { Fragment, useState, type Dispatch, type SetStateAction } from 'react';
import { ArrowRight, BookOpen, BookOpenCheck, Check, Languages, Volume2, X } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { GermanGrammarPractice } from '@/components/german-grammar-practice';
import { germanPacks } from '@/lib/german-course';
import { isDue, schedule } from '@/lib/scheduler';
import type { AppSnapshot, GrammarExercise, VocabularyItem } from '@/lib/types';

type Grade = 1 | 2 | 3 | 4;
type CourseSession = { ids: string[]; nonce: number; roundNumber: number; packId?: string };
type GrammarSession = { ids: string[]; nonce: number };

function dayKey(now = new Date()) {
  const pad = (part: number) => String(part).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

function normalize(value: string) {
  return value
    .replace(/[.,!?…„“"'()]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function speakGerman(value: string) {
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(value.replace('…', '').trim());
  utterance.lang = 'de-DE';
  utterance.rate = 0.82;
  speechSynthesis.speak(utterance);
}

export function GermanCourse({
  snapshot,
  onChange,
  onChooseCourse,
}: {
  snapshot: AppSnapshot;
  onChange: Dispatch<SetStateAction<AppSnapshot | null>>;
  onChooseCourse: () => void;
}) {
  const [session, setSession] = useState<CourseSession | null>(null);
  const [grammarSession, setGrammarSession] = useState<GrammarSession | null>(null);
  const [cardId, setCardId] = useState<string | null>(null);
  const words = snapshot.vocabulary.filter((word) => word.language === 'de');
  const grammarExercises = snapshot.grammarExercises.filter((exercise) => exercise.id.startsWith('de-grammar-'));
  const active = words.filter((word) => word.learningStatus === 'active');
  const card = words.find((word) => word.id === cardId);
  const due = active.filter((word) => isDue(word.card)).length;
  const learned = words.filter((word) => word.card.reps > 0).length;
  const today = dayKey();
  const reviewedToday = snapshot.reviews.filter((review) =>
    (review.dayKey ?? review.reviewedAt.slice(0, 10)) === today && review.vocabularyId.startsWith('de-'),
  ).length;

  const startPack = (pack: (typeof germanPacks)[number]) => {
    const ids: string[] = [...pack.vocabularyIds];
    const roundNumber = snapshot.germanRound?.dayKey === today
      ? snapshot.germanRound.roundNumber + 1
      : 1;
    onChange((current) => current && ({
      ...current,
      vocabulary: current.vocabulary.map((word) =>
        ids.includes(word.id) ? { ...word, learningStatus: 'active' } : word,
      ),
      startedLearningPackIds: [...new Set([...current.startedLearningPackIds, pack.id])],
      germanRound: { dayKey: today, language: 'de', vocabularyIds: ids, roundNumber },
    }));
    setSession({ ids, nonce: (session?.nonce ?? 0) + 1, roundNumber, packId: pack.id });
  };

  const startGrammar = (packId: string) => {
    const ids = grammarExercises.filter((exercise) => exercise.lessonId === packId).map((exercise) => exercise.id);
    if (!ids.length) return;
    setSession(null);
    setGrammarSession({ ids, nonce: (grammarSession?.nonce ?? 0) + 1 });
  };

  const startDaily = () => {
    const currentRound = snapshot.germanRound?.dayKey === today
      ? snapshot.germanRound
      : undefined;
    if (currentRound?.vocabularyIds.some((id) => active.some((word) => word.id === id))) {
      setSession({ ids: currentRound.vocabularyIds, nonce: (session?.nonce ?? 0) + 1, roundNumber: currentRound.roundNumber });
      return;
    }
    const selected = [...active].sort((a, b) =>
      Number(isDue(b.card)) - Number(isDue(a.card)) || a.card.reps - b.card.reps,
    ).slice(0, snapshot.settings.dailyGoal);
    if (!selected.length) return;
    const roundNumber = currentRound ? currentRound.roundNumber + 1 : 1;
    const ids = selected.map((word) => word.id);
    onChange((current) => current && ({
      ...current,
      germanRound: { dayKey: today, language: 'de', vocabularyIds: ids, roundNumber },
    }));
    setSession({ ids, nonce: (session?.nonce ?? 0) + 1, roundNumber });
  };

  const review = (word: VocabularyItem, grade: Grade) => {
    onChange((current) => {
      if (!current) return current;
      const now = new Date();
      const key = dayKey();
      const firstToday = !current.reviews.some((entry) =>
        entry.vocabularyId === word.id && (entry.dayKey ?? entry.reviewedAt.slice(0, 10)) === key,
      );
      return {
        ...current,
        vocabulary: current.vocabulary.map((item) => item.id === word.id
          ? { ...item, card: firstToday ? schedule(item.card, grade, now) : item.card, updatedAt: now.toISOString() }
          : item,
        ),
        reviews: [...current.reviews, {
          id: crypto.randomUUID(),
          vocabularyId: word.id,
          rating: grade,
          reviewedAt: now.toISOString(),
          dayKey: key,
          roundNumber: current.germanRound?.roundNumber,
          wasNew: firstToday && word.card.reps === 0,
        }],
      };
    });
  };

  const reviewGrammar = (exercise: GrammarExercise, grade: Grade) => {
    onChange((current) => {
      if (!current) return current;
      const now = new Date();
      const firstToday = !current.grammarReviews.some((entry) =>
        entry.exerciseId === exercise.id && dayKey(new Date(entry.reviewedAt)) === dayKey(now),
      );
      return {
        ...current,
        grammarExercises: current.grammarExercises.map((item) => item.id === exercise.id
          ? { ...item, card: firstToday ? schedule(item.card, grade, now) : item.card }
          : item,
        ),
        grammarReviews: [...current.grammarReviews, {
          id: crypto.randomUUID(),
          exerciseId: exercise.id,
          rating: grade,
          reviewedAt: now.toISOString(),
        }],
      };
    });
  };

  return (
    <main className="min-h-screen bg-background px-4 py-6 text-foreground sm:px-8">
      <div className="mx-auto max-w-5xl">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-primary">Sema 7 · Kozi ya Kijerumani · Mwanzo</p>
            <h1 className="mt-1 font-heading text-3xl font-bold">Ninajifunza Kijerumani</h1>
          </div>
          <Button variant="outline" className="rounded-xl" onClick={onChooseCourse}>
            <Languages /> Badili kozi
          </Button>
        </header>

        <section className="mt-8 rounded-3xl bg-[#123f3a] p-6 text-white sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#ffd09d]">Safari yako ya leo</p>
          <h2 className="mt-3 font-heading text-3xl font-bold">Jifunze hatua saba kwa wakati mmoja.</h2>
          <p className="mt-2 max-w-2xl text-sm text-white/75">
            Soma maana kwa Kiswahili, kumbuka jibu la Kijerumani, kisha angalia kadi yenye mifano na maelezo.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            <span className="rounded-xl bg-white/10 px-4 py-2">{learned} umeanza kujifunza</span>
            <span className="rounded-xl bg-white/10 px-4 py-2">{due} za kurudia</span>
            <span className="rounded-xl bg-white/10 px-4 py-2">{reviewedToday} majibu leo</span>
          </div>
          <Button className="mt-6 rounded-xl bg-[#ffd09d] text-[#173e39] hover:bg-[#ffe0bc]" onClick={startDaily} disabled={!active.length}>
            Anza mazoezi ya leo <ArrowRight />
          </Button>
        </section>

        <section className="mt-9">
          <h2 className="font-heading text-2xl font-bold">Njia ya kujifunza</h2>
          <p className="mt-1 text-sm text-muted-foreground">Wiki mbili za kwanza · vitengo kumi vya kiwango A1.</p>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {germanPacks.map((pack, index) => {
              const packWords = pack.vocabularyIds
                .map((id) => words.find((word) => word.id === id))
                .filter((word): word is VocabularyItem => Boolean(word));
              const practiced = packWords.filter((word) => word.card.reps > 0).length;
              const unitGrammar = grammarExercises.filter((exercise) => exercise.lessonId === pack.id);
              const grammarPracticed = unitGrammar.filter((exercise) => exercise.card.reps > 0).length;
              return (
                <Fragment key={pack.id}>
                {(index === 0 || germanPacks[index - 1].week !== pack.week) && (
                  <h3 className="mt-4 font-heading text-2xl font-bold md:col-span-2">Wiki {pack.week}</h3>
                )}
                <article className="rounded-2xl border bg-card p-5 shadow-sm">
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">Wiki {pack.week} · Kitengo {index % 5 + 1} · A1</p>
                  <h3 className="mt-2 font-heading text-xl font-bold">{pack.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{pack.goal}</p>
                  <details className="mt-4 rounded-xl border bg-muted/40 p-3 text-sm">
                    <summary className="cursor-pointer font-semibold text-primary">Sheria ya sarufi</summary>
                    <p className="mt-2 leading-relaxed text-muted-foreground">{pack.grammarRuleSw}</p>
                  </details>
                  <p className="mt-5 text-xs">{practiced}/{packWords.length} umeanza</p>
                  <Progress className="mt-2" value={packWords.length ? practiced / packWords.length * 100 : 0} />
                  <Button className="mt-4 w-full rounded-xl" onClick={() => startPack(pack)}>
                    {practiced ? 'Rudia kitengo' : 'Anza kitengo'} <ArrowRight />
                  </Button>
                  <Button variant="outline" className="mt-2 w-full rounded-xl" disabled={practiced < packWords.length || !unitGrammar.length} onClick={() => startGrammar(pack.id)}>
                    <BookOpenCheck /> Sarufi ({grammarPracticed}/{unitGrammar.length})
                  </Button>
                  {practiced < packWords.length && <p className="mt-2 text-xs text-muted-foreground">Sarufi hufunguliwa baada ya kujifunza kadi saba.</p>}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {packWords.map((word) => (
                      <button key={word.id} type="button" className="rounded-lg border px-2 py-1 text-xs hover:bg-primary/5" onClick={() => setCardId(word.id)}>
                        {word.target}
                      </button>
                    ))}
                  </div>
                </article>
                </Fragment>
              );
            })}
          </div>
        </section>
      </div>

      {session && (
        <GermanPractice
          key={session.nonce}
          words={session.ids.map((id) => words.find((word) => word.id === id)).filter((word): word is VocabularyItem => Boolean(word))}
          roundNumber={session.roundNumber}
          onReview={review}
          onCard={(word) => setCardId(word.id)}
          onGrammar={session.packId ? () => startGrammar(session.packId!) : undefined}
          onRepeat={() => setSession({ ...session, nonce: session.nonce + 1 })}
          onClose={() => setSession(null)}
        />
      )}
      {grammarSession && (
        <GermanGrammarPractice
          key={grammarSession.nonce}
          exercises={grammarSession.ids.map((id) => grammarExercises.find((exercise) => exercise.id === id)).filter((exercise): exercise is GrammarExercise => Boolean(exercise))}
          words={words}
          onReview={reviewGrammar}
          onCard={(word) => setCardId(word.id)}
          onRepeat={() => setGrammarSession({ ...grammarSession, nonce: grammarSession.nonce + 1 })}
          onClose={() => setGrammarSession(null)}
        />
      )}
      {card && <GermanCard word={card} words={words} onCard={(word) => setCardId(word.id)} onClose={() => setCardId(null)} />}
    </main>
  );
}

function GermanPractice({ words, roundNumber, onReview, onCard, onGrammar, onRepeat, onClose }: {
  words: VocabularyItem[];
  roundNumber: number;
  onReview: (word: VocabularyItem, grade: Grade) => void;
  onCard: (word: VocabularyItem) => void;
  onGrammar?: () => void;
  onRepeat: () => void;
  onClose: () => void;
}) {
  const [queue, setQueue] = useState(words.map((word) => ({ word, repeated: false })));
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [revealed, setRevealed] = useState(false);
  const [finished, setFinished] = useState(false);
  const current = queue[index];
  if (!current) return null;
  const correct = normalize(answer) === normalize(current.word.target);
  const casingOnly = !correct && normalize(answer).toLocaleLowerCase('de-DE') === normalize(current.word.target).toLocaleLowerCase('de-DE');
  const rate = (grade: Grade) => {
    onReview(current.word, grade);
    let nextQueue = queue;
    if (grade === 1 && !current.repeated) {
      nextQueue = [...queue, { word: current.word, repeated: true }];
      setQueue(nextQueue);
    }
    if (index + 1 >= nextQueue.length) setFinished(true);
    else { setIndex(index + 1); setAnswer(''); setRevealed(false); }
  };
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-[#082b28]/70 p-3">
      <dialog open aria-modal="true" className="max-h-[95vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-card text-foreground shadow-2xl">
        {finished ? (
          <div className="p-8 text-center">
            <Check className="mx-auto size-10 text-primary" />
            <h2 className="mt-3 font-heading text-2xl font-bold">Hongera! Umemaliza.</h2>
            <div className="mt-6 flex flex-col justify-center gap-2 sm:flex-row">
              {onGrammar && <Button onClick={onGrammar}><BookOpenCheck /> Fanya sarufi</Button>}
              <Button onClick={onRepeat}>Rudia kadi hizi</Button>
              <Button variant="outline" onClick={onClose}>Rudi kwenye kozi</Button>
            </div>
          </div>
        ) : (
          <>
            <header className="flex items-center gap-3 border-b p-4">
              <Button size="icon" variant="ghost" aria-label="Funga mazoezi" onClick={onClose}><X /></Button>
              <div className="flex-1">
                <p className="mb-1 flex justify-between text-xs text-muted-foreground"><span>Raundi {roundNumber}</span><span>{Math.min(index + 1, words.length)} / {words.length}</span></p>
                <Progress value={index / queue.length * 100} />
              </div>
            </header>
            <div className="mx-auto max-w-xl p-6 text-center sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Sema kwa Kijerumani</p>
              <h2 className="mt-5 font-heading text-4xl font-bold text-primary">{current.word.translation}</h2>
              <Button variant="outline" className="mt-5 rounded-xl" onClick={() => onCard(current.word)}><BookOpen /> Angalia kadi ya neno</Button>
              <p className="mt-1 text-xs text-muted-foreground">Ukifungua kadi utaona jibu pia.</p>
              <label htmlFor="german-answer" className="mt-8 block text-sm font-medium">Andika jibu lako</label>
              <Input id="german-answer" autoFocus className="mt-2 h-12 rounded-xl text-center text-lg" value={answer} onChange={(event) => setAnswer(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') setRevealed(true); }} placeholder="Jibu kwa Kijerumani …" />
              {!revealed ? (
                <Button className="mt-3 w-full rounded-xl" onClick={() => setRevealed(true)}>Onyesha jibu</Button>
              ) : (
                <div className="mt-4">
                  <div className={`rounded-2xl p-5 ${correct ? 'bg-[#e4f4ec]' : 'bg-muted'}`}>
                    <p className="text-xs font-semibold uppercase text-muted-foreground">Jibu sahihi</p>
                    <strong className="mt-1 block text-2xl">{current.word.target}</strong>
                    {casingOnly && <p className="mt-2 text-xs">Maneno ni sahihi; angalia herufi kubwa na ndogo.</p>}
                    {current.word.exampleTarget && <p className="mt-3 text-sm">{current.word.exampleTarget}<br /><span className="text-muted-foreground">{current.word.exampleTranslation}</span></p>}
                  </div>
                  <Button variant="outline" className="mt-3 rounded-xl" onClick={() => speakGerman(current.word.target)}><Volume2 /> Sikiliza Kijerumani</Button>
                  <p className="mt-5 text-xs text-muted-foreground">Jitathmini kulingana na jinsi ulivyokumbuka jibu.</p>
                  <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {([1, 2, 3, 4] as Grade[]).map((grade) => (
                      <Button key={grade} variant={grade === 3 ? 'default' : 'outline'} className="rounded-xl" onClick={() => rate(grade)}>
                        {({ 1: 'Rudia', 2: 'Ngumu', 3: 'Vizuri', 4: 'Rahisi' } as const)[grade]}
                      </Button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </dialog>
    </div>
  );
}

function GermanCard({ word, words, onCard, onClose }: { word: VocabularyItem; words: VocabularyItem[]; onCard: (word: VocabularyItem) => void; onClose: () => void }) {
  const related = words.filter((other) =>
    other.id !== word.id && (
      other.learningPackId === word.learningPackId ||
      (Boolean(word.german?.infinitive) && other.german?.infinitive === word.german?.infinitive)
    ),
  );
  return (
    <dialog open aria-modal="true" className="fixed inset-0 z-[110] m-0 grid h-full max-h-none w-full max-w-none place-items-center border-0 bg-[#082b28]/75 p-3">
      <div className="max-h-[94vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-card p-6 text-foreground shadow-2xl">
        <div className="flex justify-between gap-3">
          <div><p className="text-xs text-muted-foreground">{word.category}</p><h2 className="mt-1 font-heading text-3xl font-bold text-primary">{word.target}</h2><p className="mt-1">{word.translation}</p></div>
          <Button size="icon" variant="ghost" aria-label="Funga kadi" onClick={onClose}><X /></Button>
        </div>
        <Button variant="outline" className="mt-5 rounded-xl" onClick={() => speakGerman(word.target)}><Volume2 /> Sikiliza matamshi</Button>
        {word.exampleTarget && <div className="mt-5 rounded-2xl bg-muted p-4"><strong>{word.exampleTarget}</strong><p className="mt-1 text-sm text-muted-foreground">{word.exampleTranslation}</p></div>}
        {word.german?.article && <p className="mt-5 text-sm"><strong>Artikeli:</strong> {word.german.article}</p>}
        {word.german?.plural && <p className="mt-2 text-sm"><strong>Wingi:</strong> {word.german.plural}</p>}
        {word.german?.infinitive && <p className="mt-5 text-sm"><strong>Umbo la msingi:</strong> {word.german.infinitive}</p>}
        {word.german?.forms && <div className="mt-3 grid grid-cols-2 gap-2">{word.german.forms.map((form) => <span key={form} className="rounded-xl border p-3 text-sm">{form}</span>)}</div>}
        {word.german?.noteSw && <div className="mt-5 rounded-2xl border border-[#ead4a4] bg-[#fff8e8] p-4 text-sm"><strong>Maelezo</strong><p className="mt-1">{word.german.noteSw}</p></div>}
        {related.length > 0 && <div className="mt-5"><strong className="text-sm">Kadi nyingine za kitengo hiki</strong><div className="mt-2 flex flex-wrap gap-2">{related.map((other) => <button key={other.id} className="rounded-lg border px-3 py-2 text-sm hover:bg-primary/5" onClick={() => onCard(other)}>{other.target}</button>)}</div></div>}
      </div>
    </dialog>
  );
}
