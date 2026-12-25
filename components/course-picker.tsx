'use client';

import { ArrowRight, Languages, X } from 'lucide-react';

import { Button } from '@/components/ui/button';

export function CoursePicker({
  onSelect,
  onClose,
  canClose,
}: {
  onSelect: (language: 'sw' | 'de') => void;
  onClose: () => void;
  canClose: boolean;
}) {
  return (
    <dialog
      open
      aria-modal="true"
      aria-label="Lernsprache auswählen"
      className="fixed inset-0 z-[130] m-0 grid h-full max-h-none w-full max-w-none place-items-center border-0 bg-[#082b28]/75 p-4 backdrop-blur-sm"
    >
      <div className="w-full max-w-xl rounded-3xl bg-card p-6 text-foreground shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-3">
          <span className="grid size-12 place-items-center rounded-2xl bg-primary/10 text-primary">
            <Languages />
          </span>
          {canClose && (
            <Button size="icon" variant="ghost" aria-label="Auswahl schließen" onClick={onClose}>
              <X />
            </Button>
          )}
        </div>
        <h2 className="mt-5 font-heading text-3xl font-bold">Welche Sprache lernst du?</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Chagua lugha unayotaka kujifunza. Kila kozi ina kadi na maendeleo yake.
        </p>
        <div className="mt-6 grid gap-3">
          <button
            type="button"
            onClick={() => onSelect('sw')}
            className="flex items-center gap-4 rounded-2xl border p-5 text-left transition hover:border-primary/40 hover:bg-primary/5"
          >
            <span className="flex-1">
              <strong className="block text-lg">Ich lerne Swahili</strong>
              <span className="text-sm text-muted-foreground">Maelezo kwa Kijerumani · Erklärungen auf Deutsch</span>
            </span>
            <ArrowRight className="size-5 text-primary" />
          </button>
          <button
            type="button"
            onClick={() => onSelect('de')}
            className="flex items-center gap-4 rounded-2xl border p-5 text-left transition hover:border-primary/40 hover:bg-primary/5"
          >
            <span className="flex-1">
              <strong className="block text-lg">Ninajifunza Kijerumani</strong>
              <span className="text-sm text-muted-foreground">Maelezo kwa Kiswahili · Einstieg mit zwei Einheiten</span>
            </span>
            <ArrowRight className="size-5 text-primary" />
          </button>
        </div>
      </div>
    </dialog>
  );
}
