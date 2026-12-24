import Image from 'next/image';
import type { VocabularyItem } from '@/lib/types';
import { mnemonicImageFor } from '@/lib/mnemonic-content';

export function LearningIllustration({ word }: { word: VocabularyItem }) {
  const image = mnemonicImageFor(word);
  if (!image) return null;
  return <Image src={image.image} alt={image.alt} width={512} height={512} className="mx-auto aspect-square w-44 rounded-2xl border object-cover sm:w-52" />;
}
