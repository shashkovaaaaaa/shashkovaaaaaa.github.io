import ExportedImage from 'next-image-export-optimizer';
import { useTranslations } from 'next-intl';

import { basePath } from '@/config/site';
import { tools } from '@/content/about';

import styles from './ToolStack.module.css';

// Figma → work-about-* / Frame 37: иконки инструментов внахлёст. При наведении иконка подпрыгивает.
export function ToolStack() {
  const t = useTranslations('About');

  return (
    <ul className={styles.stack} aria-label={t('tools')}>
      {tools.map(({ name, icon }) => (
        <li key={name} className={styles.tool}>
          <span className={styles.tile}>
            {/* Первый экран — грузим сразу. Размер — свой у каждого файла. */}
            <ExportedImage
              src={icon}
              alt={name}
              loading="eager"
              placeholder="empty"
              basePath={basePath}
              className={styles.icon}
              draggable={false}
            />
          </span>
        </li>
      ))}
    </ul>
  );
}
