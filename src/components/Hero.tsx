import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';

import { contacts } from '@/config/contacts';

import { PhotoStack } from './PhotoStack';
import styles from './Hero.module.css';

export function Hero() {
  const t = useTranslations('HomePage.hero');

  const tags = {
    br: () => <br />,
    // Перенос только на mobile (как в макете).
    mbr: () => <br className={styles.mobileBreak} />,
    works: (chunks: ReactNode) => (
      <a href="#works" className={styles.link}>
        {chunks}
      </a>
    ),
    email: (chunks: ReactNode) => (
      <a href={contacts.email} className={styles.link}>
        {chunks}
      </a>
    ),
    telegram: (chunks: ReactNode) => (
      <a href={contacts.telegram} target="_blank" rel="noopener noreferrer" className={styles.link}>
        {chunks}
      </a>
    ),
  };

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.content}>
        <PhotoStack />
        <div className={styles.text}>
          <h1 id="hero-title" className={styles.title}>
            {t('title')}
          </h1>
          <div className={styles.body}>
            <p>{t.rich('p1', tags)}</p>
            <p>{t('p2')}</p>
            <p>{t.rich('p3', tags)}</p>
            <p>{t.rich('p4', tags)}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
