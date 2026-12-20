import { useId } from 'react';

export interface BarDatum {
  id: string;
  label: string;
  value: number;
  /** Text shown beside the bar, such as the value with its unit. */
  display: string;
  /** Draws the bar in the muted reference colour, for a comparison sample. */
  reference?: boolean;
}

interface BarChartProps {
  data: readonly BarDatum[];
  /** Value at the right-hand end of the scale. */
  max: number;
  title: string;
  note?: string;
}

/** Horizontal bar chart; every value is printed as text, so the bars are decorative. */
export function BarChart({ data, max, note, title }: BarChartProps) {
  const titleId = useId();
  return (
    <figure aria-labelledby={titleId} className="bar-chart">
      <figcaption className="chart-title" id={titleId}>
        {title}
      </figcaption>
      <ul className="bar-rows">
        {data.map((datum) => (
          <li className="bar-row" key={datum.id} title={`${datum.label}: ${datum.display}`}>
            <span className="bar-label">{datum.label}</span>
            <span aria-hidden="true" className="bar-track">
              <span
                className={datum.reference ? 'bar-fill bar-fill-reference' : 'bar-fill'}
                style={{ width: `${(datum.value / max) * 100}%` }}
              />
            </span>
            <span className="bar-value">{datum.display}</span>
          </li>
        ))}
      </ul>
      {note ? <p className="chart-note">{note}</p> : null}
    </figure>
  );
}
