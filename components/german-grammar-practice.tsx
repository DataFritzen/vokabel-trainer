'use client';

import { useState } from 'react';
import { BookOpen, Check, Volume2, X } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import type { GrammarExercise, VocabularyItem } from '@/lib/types';

type Grade = 1 | 2 | 3 | 4;

function normalize(value: string) {
  return value
    .replace(/[.,!?…„“"'()]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function GermanGrammarPractice({
  exercises,
  words,
  onReview,
  onCard,
  onRepeat,
  onClose,
}: {
  exercises: GrammarExercise[];
  words: VocabularyItem[];
  onReview: (exercise: GrammarExercise, grade: Grade) => void;
  onCard: (word: VocabularyItem) => void;
  onRepeat: () => void;
  onClose: () => void;
}) {
  const [queue, setQueue] = useState(exercises.map((exercise) => ({ exercise, repeated: false })));
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [revealed, setRevealed] = useState(false);
  const [finished, setFinished] = useState(false);
  const current = queue[index];
  if (!current) return null;
  const linkedWord = words.find((word) => word.id === current.exercise.vocabularyId);
  const correct = [current.exercise.answer, ...(current.exercise.alternatives ?? [])]
    .some((variant) => normalize(answer) === normalize(variant));
  const casingOnly = !correct && [current.exercise.answer, ...(current.exercise.alternatives ?? [])]
    .some((variant) => normalize(answer).toLocaleLowerCase('de-DE') === normalize(variant).toLocaleLowerCase('de-DE'));

  const rate = (grade: Grade) => {
    onReview(current.exercise, grade);
    let nextQueue = queue;
    if (grade === 1 && !current.repeated) {
      nextQueue = [...queue, { exercise: current.exercise, repeated: true }];
      setQueue(nextQueue);
    }
    if (index + 1 >= nextQueue.length) setFinished(true);
    else { setIndex(index + 1); setAnswer(''); setRevealed(false); }
  };
  const speakAnswer = () => {
    if (!('speechSynthesis' in window)) return;
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(current.exercise.answer);
    utterance.lang = 'de-DE';
    utterance.rate = 0.82;
    speechSynthesis.speak(utterance);
  };

  return (
    <dialog open aria-modal="true" className="fixed inset-0 z-[70] m-0 grid h-full max-h-none w-full max-w-none place-items-center border-0 bg-[#082b28]/70 p-3">
      <div className="max-h-[94vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-card text-foreground shadow-2xl">
        {finished ? (
          <div className="p-8 text-center">
            <Check className="mx-auto size-10 text-primary" />
            <h2 className="mt-3 font-heading text-2xl font-bold">Hongera! Sarufi imekamilika.</h2>
            <div className="mt-6 flex flex-col justify-center gap-2 sm:flex-row">
              <Button onClick={onRepeat}>Rudia mazoezi</Button>
              <Button variant="outline" onClick={onClose}>Rudi kwenye kozi</Button>
            </div>
          </div>
        ) : (
          <>
            <header className="flex items-center gap-3 border-b p-4">
              <Button size="icon" variant="ghost" aria-label="Funga mazoezi ya sarufi" onClick={onClose}><X /></Button>
              <div className="flex-1">
                <p className="mb-1 flex justify-between text-xs text-muted-foreground"><span>Sarufi ya Kijerumani</span><span>{index + 1} / {queue.length}</span></p>
                <Progress value={index / queue.length * 100} />
              </div>
            </header>
            <div className="mx-auto max-w-xl p-6 sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">{current.exercise.title}</p>
              <h2 className="mt-4 font-heading text-2xl font-bold">{current.exercise.prompt}</h2>
              {linkedWord && (
                <div className="mt-5">
                  <Button variant="outline" className="rounded-xl" onClick={() => onCard(linkedWord)}><BookOpen /> Angalia kadi inayohusika</Button>
                  <p className="mt-1 text-xs text-muted-foreground">Ukifungua kadi utaona jibu pia.</p>
                </div>
              )}
              <label htmlFor="german-grammar-answer" className="mt-7 block text-sm font-medium">Andika jibu lako kwa Kijerumani</label>
              <Input id="german-grammar-answer" autoFocus className="mt-2 h-12 rounded-xl text-base" value={answer} onChange={(event) => setAnswer(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') setRevealed(true); }} />
              {!revealed ? (
                <Button className="mt-4 w-full rounded-xl" onClick={() => setRevealed(true)}>Onyesha jibu</Button>
              ) : (
                <div className="mt-4">
                  <div className={`rounded-2xl p-5 ${correct ? 'bg-[#e4f4ec]' : 'bg-muted'}`}>
                    <p className="text-xs font-semibold uppercase text-muted-foreground">Jibu sahihi</p>
                    <strong className="mt-1 block text-xl">{current.exercise.answer}</strong>
                    {casingOnly && <p className="mt-2 text-xs">Maneno ni sahihi; angalia herufi kubwa na ndogo.</p>}
                    <p className="mt-3 text-sm text-muted-foreground">{current.exercise.explanation}</p>
                  </div>
                  <Button variant="outline" className="mt-3 rounded-xl" onClick={speakAnswer}><Volume2 /> Sikiliza Kijerumani</Button>
                  <p className="mt-5 text-xs text-muted-foreground">Jitathmini: je, uliweza kujibu bila kuangalia kadi?</p>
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
      </div>
    </dialog>
  );
}
