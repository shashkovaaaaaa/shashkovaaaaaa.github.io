import { Badge } from './Badge';
import styles from './BadgeRow.module.css';

/*
 * Бейджи карточки в одну строку: видны только те, что помещаются целиком.
 * Остальные переносятся на следующие строки и скрыты по высоте (BadgeRow.module.css) —
 * без измерений в JS, поэтому строка сама подстраивается под любую ширину карточки.
 */
export function BadgeRow({ items }: { items: string[] }) {
  return (
    <ul className={styles.row}>
      {items.map((item) => (
        <li key={item}>
          <Badge>{item}</Badge>
        </li>
      ))}
    </ul>
  );
}
