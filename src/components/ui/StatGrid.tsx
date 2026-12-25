export interface Stat {
  id: string;
  /** Word before an estimate, such as "About"; clearer than a "~" sign. */
  qualifier?: string;
  /** The number alone, such as "54". */
  value: string;
  /** Follows the number in smaller type, such as "M" or " a day"; include any space before it. */
  unit: string;
  description: string;
  source?: string;
}

interface StatGridProps {
  /** Names the list when no heading introduces it. */
  label?: string;
  stats: readonly Stat[];
}

export function StatGrid({ label, stats }: StatGridProps) {
  return (
    <ul aria-label={label} className="stat-grid">
      {stats.map((stat) => (
        <li className="stat" key={stat.id}>
          <p className="stat-value">
            {stat.qualifier ? <span className="stat-unit">{stat.qualifier} </span> : null}
            {stat.value}
            <span className="stat-unit">{stat.unit}</span>
          </p>
          <p className="stat-description">{stat.description}</p>
          {stat.source ? <p className="caption">Source: {stat.source}</p> : null}
        </li>
      ))}
    </ul>
  );
}
