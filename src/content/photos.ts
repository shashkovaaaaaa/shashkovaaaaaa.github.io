import type { StaticImageData } from 'next/image';
import type { Locale } from 'next-intl';

import photo1 from '@/assets/images/hero/photo-1.webp';
import photo2 from '@/assets/images/hero/photo-2.webp';

export type StackPhoto = {
  src: StaticImageData;
  alt: Record<Locale, string>;
};

// Стопка фото в хедере главной и About (Figma: Group 1, 160×200, radius 16, ч/б).
// Первое — сверху; по клику верхнее уходит под низ. Новые фото — просто добавить в список.
export const stackPhotos: StackPhoto[] = [
  {
    src: photo1,
    alt: { en: 'Anastasiia, portrait', ru: 'Анастасия, портрет' },
  },
  {
    src: photo2,
    alt: { en: 'Anastasiia on the beach at sunset', ru: 'Анастасия на пляже на закате' },
  },
];
