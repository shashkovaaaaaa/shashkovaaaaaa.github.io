'use client';

import { useEffect, useRef } from 'react';

import { withBasePath } from '@/config/site';

import styles from './Concepts.module.css';

type Props = { src: string; poster: string; label: string };

/**
 * Зацикленное видео без звука в плитке концептов, центрируется по плитке.
 * Файл грузится, когда плитка подходит к экрану, и играет, только пока она видна.
 * При prefers-reduced-motion вместо видео стоит постер.
 */
export function ConceptVideo({ src, poster, label }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.poster = withBasePath(poster);
      return;
    }

    // React не пишет muted в разметку, а без него браузер не разрешит автозапуск.
    video.muted = true;
    const preloader = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        video.preload = 'auto';
        preloader.disconnect();
      },
      { rootMargin: '600px 0px' },
    );
    // Старт, когда видна треть плитки: начало ролика — появление интерфейса, его не должно быть за экраном.
    const player = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          video.pause();
        } else if (entry.intersectionRatio >= 0.33) {
          // Отказ в автозапуске (режим экономии энергии на iOS): показываем постер.
          video.play().catch((error: DOMException) => {
            if (error.name === 'NotAllowedError') video.poster = withBasePath(poster);
          });
        }
      },
      { threshold: [0, 0.33] },
    );
    preloader.observe(video);
    player.observe(video);
    return () => {
      preloader.disconnect();
      player.disconnect();
    };
  }, [poster]);

  return (
    <video
      ref={ref}
      className={styles.video}
      src={withBasePath(src)}
      aria-label={label}
      muted
      loop
      playsInline
      preload="none"
      disablePictureInPicture
    />
  );
}
