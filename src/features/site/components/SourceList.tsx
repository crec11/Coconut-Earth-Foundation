import { ContentBlock } from './ContentBlock';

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
    <ContentBlock id="page-sources-title" title="Sources">
      <ul className="plain-list caption">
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
    </ContentBlock>
  );
}
