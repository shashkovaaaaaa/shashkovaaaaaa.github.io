import { useTranslations } from 'next-intl';

import { concepts } from '@/content/concepts';

import { ConceptVideo } from './ConceptVideo';
import styles from './Concepts.module.css';

export function Concepts() {
  const t = useTranslations('HomePage.concepts');

  return (
    <section id="concepts" className={styles.concepts} aria-labelledby="concepts-title">
      <div className={styles.grid}>
        <div className={styles.head}>
          <h2 id="concepts-title" className={styles.title}>
            {t('title')}
          </h2>
          <p className={styles.subtitle}>{t('subtitle')}</p>
        </div>

        {concepts.map(({ id, size, name, video }) => (
          <div key={id} className={`${styles.tile} ${styles[size]} ${styles[id]}`}>
            {video ? (
              <ConceptVideo {...video} label={name} />
            ) : (
              <span className={styles.placeholder}>{name}</span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
