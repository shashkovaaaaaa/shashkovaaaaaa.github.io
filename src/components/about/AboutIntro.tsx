import { useTranslations } from 'next-intl';

import { PhotoStack } from '../PhotoStack';
import styles from './AboutIntro.module.css';

// Figma → work-about-* / decision-1: стопка фото + текст (desktop/tablet в ряд, mobile столбиком).
export function AboutIntro() {
  const t = useTranslations('About');

  return (
    <section className={styles.intro}>
      <PhotoStack />
      <div className={styles.text}>
        {/* TODO: вычитка RU-заголовка (ru.json → About.title): в резюме нет приветствия,
            «Привет, я Анастасия —» добавлено по аналогии с EN (design/about-texts.md). */}
        {/* <br></br> в About.title — ручные переносы строк, только на desktop (≥1200). */}
        <h1 className={styles.title}>
          {t.rich('title', { br: () => <br className={styles.lineBreak} /> })}
        </h1>
        <div className={styles.body}>
          <p>{t('intro1')}</p>
          <p>{t('intro2')}</p>
        </div>
      </div>
    </section>
  );
}
