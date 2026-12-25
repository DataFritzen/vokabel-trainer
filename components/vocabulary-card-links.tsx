'use client';

import { BookOpen, Link2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { relatedWordsFor } from '@/lib/word-profiles';
import type { VocabularyItem } from '@/lib/types';

export function VocabularyCardLinks({
  word,
  words,
  onOpenWord,
}: {
  word: VocabularyItem;
  words: VocabularyItem[];
  onOpenWord: (word: VocabularyItem) => void;
}) {
  const related = relatedWordsFor(word, words);

  return (
    <div className="mt-4 w-full max-w-lg text-center">
      <Button
        variant="outline"
        size="sm"
        className="rounded-xl"
        onClick={() => onOpenWord(word)}
      >
        <BookOpen />
        {word.verbProfileId || word.grammarForms
          ? 'Verbkarte mit Formen ansehen'
          : 'Wortkarte ansehen'}
      </Button>
      <p className="mt-1 text-[11px] text-muted-foreground">
        Nachschlagen zeigt auch die Lösung.
      </p>
      {related.length > 0 && (
        <details className="mt-2 rounded-xl border p-3 text-left text-sm">
          <summary className="cursor-pointer font-semibold text-primary">
            <Link2 className="mr-2 inline size-4" />
            Verknüpfte Wortkarten ({related.length})
          </summary>
          <div className="mt-3 flex flex-wrap gap-2">
            {related.map((other) => (
              <button
                key={other.id}
                type="button"
                className="rounded-lg border bg-card px-3 py-2 text-left hover:border-primary/40 hover:bg-primary/5"
                onClick={() => onOpenWord(other)}
              >
                <strong className="block">{other.target}</strong>
                <span className="text-xs text-muted-foreground">{other.translation}</span>
              </button>
            ))}
          </div>
        </details>
      )}
    </div>
  );
}
