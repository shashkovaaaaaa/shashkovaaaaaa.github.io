'use client';

import ExportedImage from 'next-image-export-optimizer';
import { useTranslations } from 'next-intl';
import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';

import { basePath } from '@/config/site';

import imageStyles from './CaseImage.module.css';
import styles from './CompareImage.module.css';

type Img = { src: string; alt: string };

type CompareImageProps = {
  // Слева от ручки — first, справа — second (пути внутри public/images/cases).
  first: Img;
  second: Img;
  ratio?: string;
};

const SIZES = '(min-width: 1200px) 1200px, calc(100vw - 32px)';
const STEP = 5;

/*
 * Сравнение двух картинок (светлая / тёмная тема): ручку можно тянуть мышью или пальцем,
 * клик по картинке переносит ручку туда; с клавиатуры — стрелки, Home / End.
 * По вертикали страница на телефоне прокручивается как обычно (touch-action: pan-y).
 */
export function CompareImage({ first, second, ratio = '16 / 9' }: CompareImageProps) {
  const t = useTranslations('Case');
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);

  const moveTo = (clientX: number) => {
    const box = ref.current?.getBoundingClientRect();
    if (!box) return;
    setPos(Math.min(100, Math.max(0, ((clientX - box.left) / box.width) * 100)));
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    moveTo(e.clientX);
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (dragging) moveTo(e.clientX);
  };
  const stop = () => setDragging(false);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step: Record<string, (p: number) => number> = {
      ArrowLeft: (p) => p - STEP,
      ArrowDown: (p) => p - STEP,
      ArrowRight: (p) => p + STEP,
      ArrowUp: (p) => p + STEP,
      Home: () => 0,
      End: () => 100,
    };
    const next = step[e.key];
    if (!next) return;
    e.preventDefault();
    setPos((p) => Math.min(100, Math.max(0, next(p))));
  };

  return (
    <div
      ref={ref}
      className={`${imageStyles.frame} ${styles.compare}`}
      style={{ aspectRatio: ratio, '--pos': `${pos}%` } as CSSProperties}
      data-dragging={dragging || undefined}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={stop}
      onPointerCancel={stop}
    >
      <ExportedImage
        src={`/images/cases/${second.src}`}
        alt={second.alt}
        fill
        sizes={SIZES}
        basePath={basePath}
        className={imageStyles.image}
        draggable={false}
      />
      <div className={styles.first}>
        <ExportedImage
          src={`/images/cases/${first.src}`}
          alt={first.alt}
          fill
          sizes={SIZES}
          basePath={basePath}
          className={imageStyles.image}
          draggable={false}
        />
      </div>
      <div
        className={styles.handle}
        role="slider"
        tabIndex={0}
        aria-label={t('compare')}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        onKeyDown={onKeyDown}
      >
        <span className={styles.grip} aria-hidden>
          <svg
            width="16"
            height="16"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M7 6L3 10L7 14" />
            <path d="M13 6L17 10L13 14" />
          </svg>
        </span>
      </div>
    </div>
  );
}
