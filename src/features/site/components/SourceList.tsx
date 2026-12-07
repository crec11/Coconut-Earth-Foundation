export interface Source {
  id: string;
  text: string;
  href?: string;
}

interface SourceListProps {
  sources: readonly Source[];
}

export function SourceList({ sources }: SourceListProps) {
  return (
    <section className="page-sources" aria-labelledby="page-sources-title">
      <h3 id="page-sources-title">Sources</h3>
      <ul>
        {sources.map((source) => (
          <li key={source.id}>
            {source.href ? (
              <a href={source.href} rel="noreferrer" target="_blank">
                {source.text}
              </a>
            ) : (
              source.text
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
