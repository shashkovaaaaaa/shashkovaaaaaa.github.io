import ExportedImage from 'next-image-export-optimizer';
import { useLocale, useTranslations } from 'next-intl';

import { basePath } from '@/config/site';
import { experience } from '@/content/experience';

import { Accordion, AccordionItem } from '../Accordion';
import styles from './Experience.module.css';

// design/pages/work-about-*.md → experience block: заголовок (на desktop по центру) и аккордеон.
export function Experience() {
  const t = useTranslations('About');
  const locale = useLocale();

  return (
    <section className={styles.experience} aria-labelledby="experience-title">
      <h2 id="experience-title" className={styles.title}>
        {t('experience')}
      </h2>
      <Accordion>
        {experience.map((item, index) => (
          <AccordionItem
            key={item.id}
            toggleLabel={t('achievements')}
            // В макете на desktop раскрыты все места работы, на tablet/mobile — только первое (Askezio).
            defaultOpen={index === 0 || 'desktop'}
            header={
              <div className={styles.head}>
                {item.logo ? (
                  <ExportedImage
                    src={item.logo}
                    alt=""
                    width={48}
                    height={48}
                    placeholder="empty"
                    basePath={basePath}
                    className={styles.logoImage}
                  />
                ) : (
                  <span className={styles.logo} aria-hidden>
                    {item.letter}
                  </span>
                )}
                <div className={styles.text}>
                  <h3 className={styles.company}>{item.company[locale]}</h3>
                  {/* Должность одной строкой, годы рядом (или на следующей строке, если не влезли). */}
                  <p className={styles.meta}>
                    <span>{item.position[locale]},</span> <span>{item.period}</span>
                  </p>
                </div>
              </div>
            }
          >
            <ul className={styles.achievements}>
              {item.achievements[locale].map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
