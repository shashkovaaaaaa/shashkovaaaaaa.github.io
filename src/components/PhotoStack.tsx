'use client';

import ExportedImage from 'next-image-export-optimizer';
import { useLocale, useTranslations } from 'next-intl';
import { useRef, useState } from 'react';

import { basePath } from '@/config/site';
import { stackPhotos } from '@/content/photos';

import styles from './PhotoStack.module.css';

// Сколько длится «улёт» верхнего фото (= transition у [data-leaving] в CSS).
const LEAVE_MS = 450;

/*
 * Стопка фото (Figma: Group 1 в hero главной и About): карточки 160×200 с наклоном ±4°.
 * Наведение — фото немного разъезжаются. Клик — верхнее улетает вправо-вверх и уходит под низ,
 * наверх выходит следующее (по мотивам davemiye.com).
 */
export function PhotoStack() {
  const t = useTranslations('PhotoStack');
  const locale = useLocale();
  // order[0] — индекс верхнего фото.
  const [order, setOrder] = useState(() => stackPhotos.map((_, i) => i));
  const [leaving, setLeaving] = useState<number | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  if (stackPhotos.length === 0) return null;

  const next = () => {
    if (stackPhotos.length < 2 || leaving !== null) return;
    const top = order[0];
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOrder([...order.slice(1), top]);
      return;
    }
    setLeaving(top);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setOrder((o) => [...o.slice(1), o[0]]);
      setLeaving(null);
    }, LEAVE_MS);
  };

  return (
    <button
      type="button"
      className={styles.stack}
      onClick={next}
      aria-label={t('next')}
      disabled={stackPhotos.length < 2}
    >
      {stackPhotos.map((photo, i) => {
        const place = order.indexOf(i);
        return (
          <span
            key={i}
            className={styles.print}
            data-place={Math.min(place, 2)}
            data-leaving={leaving === i || undefined}
            style={{ zIndex: stackPhotos.length - place }}
          >
            {/* Первый экран — грузим сразу. */}
            <ExportedImage
              src={photo.src}
              alt={place === 0 ? photo.alt[locale] : ''}
              sizes="160px"
              loading="eager"
              placeholder="empty"
              basePath={basePath}
              className={styles.image}
              draggable={false}
            />
          </span>
        );
      })}
    </button>
  );
}
