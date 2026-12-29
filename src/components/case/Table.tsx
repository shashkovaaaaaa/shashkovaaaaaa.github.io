import styles from './Table.module.css';

type TableProps = {
  head: [string, string];
  rows: [string, string][];
};

/*
 * Два последних слова ячейки — в .tail: на tablet/desktop они не разрываются (без одного слова
 * на последней строке), на mobile колонка узкая — переносятся как обычный текст.
 * Поэтому типограф концовку ячеек не склеивает (src/lib/typograph.mjs → cell).
 */
function Cell({ text }: { text: string }) {
  const [, start, tail] = /^(.* )([^ ]+ [^ ]+)$/.exec(text) ?? [];
  if (!tail) return text;
  return (
    <>
      {start}
      <span className={styles.tail}>{tail}</span>
    </>
  );
}

// design/pages/work-supply-leader-*.md → expectations / table: строки с разделителем, 2 колонки.
export function Table({ head, rows }: TableProps) {
  return (
    <table className={styles.table}>
      <thead>
        <tr>
          {head.map((cell) => (
            <th key={cell} scope="col">
              {cell}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([a, b]) => (
          <tr key={a}>
            <td>
              <Cell text={a} />
            </td>
            <td>
              <Cell text={b} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
