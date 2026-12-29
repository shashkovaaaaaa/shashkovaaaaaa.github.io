import { useLocale, useTranslations } from 'next-intl';

import { keywords } from '@/content/about';

import { BadgeList } from '../case/BadgeList';
import styles from './AboutIntro.module.css';
import { ToolStack } from './ToolStack';

// Figma → work-about-* / decision-1: стек (иконки инструментов), заголовок, текст, ключевые слова.
export function AboutIntro() {
  const t = useTranslations('About');
  const locale = useLocale();

  return (
    <section className={styles.intro}>
      <ToolStack />
      <div className={styles.text}>
        {/* TODO: вычитка RU-заголовка (ru.json → About.title): в резюме нет приветствия,
            «Привет, я Анастасия —» добавлено по аналогии с EN (design/about-texts.md). */}
        {/* <line> — приветствие и остальное отдельными блоками, а не через <br>: с <br> браузер не
            выравнивает строки (text-wrap: balance), и последнее слово повисает одно.
            <dbr> — перенос только на desktop (≥1200). */}
        <h1 className={styles.title}>
          {t.rich('title', {
            line: (chunks) => <span className={styles.line}>{chunks}</span>,
            dbr: () => <br className={styles.desktopBreak} />,
          })}
        </h1>
        <div className={styles.body}>
          <p>{t('intro1')}</p>
          <p>{t('intro2')}</p>
        </div>
        <BadgeList items={keywords[locale]} />
      </div>
    </section>
  );
}
