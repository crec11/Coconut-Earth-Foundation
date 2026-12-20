import { TableScroll } from '../components/TableScroll';

interface SimpleTableProps {
  caption: string;
  /** Column headings; the first column is the row heading. */
  columns: readonly string[];
  /** Each row's first cell must be unique: it is the row heading and the row's key. */
  rows: readonly (readonly string[])[];
}

/** A captioned table in the site's data-table style. */
export function SimpleTable({ caption, columns, rows }: SimpleTableProps) {
  return (
    <TableScroll label={caption}>
      <table className="data-table">
        <caption>{caption}</caption>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([heading, ...cells]) => (
            <tr key={heading}>
              <th scope="row">{heading}</th>
              {cells.map((cell, index) => (
                // Cells never reorder within a row, so their column position is a stable key.
                <td key={columns[index + 1]}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </TableScroll>
  );
}

interface BulletListProps {
  items: readonly string[];
  ordered?: boolean;
}

/** A plain list whose items are unique strings, used as their keys. */
export function BulletList({ items, ordered = false }: BulletListProps) {
  const children = items.map((item) => <li key={item}>{item}</li>);
  return ordered ? (
    <ol className="plain-list">{children}</ol>
  ) : (
    <ul className="plain-list">{children}</ul>
  );
}
