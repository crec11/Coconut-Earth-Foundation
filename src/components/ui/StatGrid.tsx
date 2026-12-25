export interface Stat {
  id: string;
  /** Figure with its unit, such as "54M tonnes". */
  value: string;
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
    <ul aria-label={label} className="card-grid" data-columns={4}>
      {stats.map((stat) => (
        <li className="stat" key={stat.id}>
          <p className="stat-value">{stat.value}</p>
          <p>{stat.description}</p>
          {stat.source ? <p className="caption">Source: {stat.source}</p> : null}
        </li>
      ))}
    </ul>
  );
}
