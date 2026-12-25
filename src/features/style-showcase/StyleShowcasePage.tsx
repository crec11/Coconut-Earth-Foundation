import { ButtonLink } from '../../components/ui/ButtonLink';
import { Card, CardGrid } from '../../components/ui/CardGrid';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { StatGrid } from '../../components/ui/StatGrid';
import { SimpleTable } from '../site/clean-air/SimpleTable';
import { ContentBlock } from '../site/components/ContentBlock';
import { Disclosure } from '../site/components/Disclosure';
import { PageIntro } from '../site/components/PageIntro';

const stats = [
  {
    id: 'a',
    value: '00',
    unit: ' units',
    description: 'Sample description.',
    source: 'Sample source',
  },
  { id: 'b', value: '00', unit: '%', description: 'Sample description without a source.' },
];

function Buttons() {
  return (
    <div className="button-group">
      <ButtonLink to="/">Primary action</ButtonLink>
      <ButtonLink to="/" variant="secondary">
        Secondary action
      </ButtonLink>
      <button className="button button-secondary" disabled type="button">
        Disabled
      </button>
    </div>
  );
}

/** Every shared component variant with placeholder text, for checking design changes. */
export function StyleShowcasePage() {
  return (
    <article className="section-page container">
      <header className="section-page-header">
        <h1>Style showcase</h1>
      </header>
      <div className="section-page-content">
        <PageIntro eyebrow="Eyebrow" lead="Lead paragraph, sample text only." title="Page intro">
          <p className="notice">
            <strong>Notice.</strong> Sample text.
          </p>
        </PageIntro>
        <div>
          <SectionHeading eyebrow="Eyebrow" id="showcase-heading" title="Section heading">
            Description beside the headline.
          </SectionHeading>
          <StatGrid label="Sample statistics" stats={stats} />
        </div>
        <CardGrid columns={3}>
          <Card step="01" title="Step card">
            <p>Sample text.</p>
          </Card>
          <Card status="Status" title="Status card">
            <p>Sample text.</p>
          </Card>
          <Card title="Sage card" tone="sage">
            <p>Sample text.</p>
          </Card>
        </CardGrid>
        <ContentBlock id="showcase-buttons" title="Actions on light">
          <Buttons />
          <a className="text-link" href="#showcase-buttons">
            Text link
          </a>
        </ContentBlock>
        <ContentBlock id="showcase-dark" title="Actions on dark">
          <div className="notice flow" data-theme="dark">
            <p className="eyebrow">Eyebrow</p>
            <p>Body text on forest.</p>
            <Buttons />
            <a className="text-link" href="#showcase-dark">
              Text link
            </a>
          </div>
        </ContentBlock>
        <ContentBlock id="showcase-data" title="Table and list">
          <SimpleTable caption="Sample table" columns={['Item', 'Value']} rows={[['Row', '0']]} />
          <ul className="plain-list">
            <li>List item</li>
          </ul>
        </ContentBlock>
        <Disclosure summary="Disclosure">
          <p>Sample text.</p>
        </Disclosure>
      </div>
    </article>
  );
}
