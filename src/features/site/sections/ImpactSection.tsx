import { Card, CardGrid } from '../../../components/ui/CardGrid';
import { ContentBlock } from '../components/ContentBlock';
import { NextPageCard } from '../components/NextPageCard';
import { PageIntro } from '../components/PageIntro';

const impactMeasures = [
  'Shell recovery would be reported by weight and processing yield.',
  'Restoration reporting would track trees planted and their survival over time.',
  'Reports would document local participation, paid roles, and payments.',
  'Emissions and safety results would be independently tested.',
];

export function ImpactSection() {
  return (
    <>
      <PageIntro
        eyebrow="How we will measure success"
        lead="The Foundation intends to report verified results rather than projected outcomes, with measures developed as the work advances."
        title="Results should be measurable and verifiable."
      />
      <CardGrid as="ul" columns={4}>
        {impactMeasures.map((measure) => (
          <Card as="li" key={measure}>
            <p>{measure}</p>
          </Card>
        ))}
      </CardGrid>
      <p>
        Depending on the pilot design and available data, evaluation may also examine potential wood
        demand displaced, local employment, restored land, tree survival, and household exposure.
        These indicators would require defined baselines and appropriate verification.
      </p>
      <ContentBlock id="reporting-plan-title" title="Independent evidence and reporting plan">
        <ul className="plain-list">
          <li>
            The supply-chain assessment would document shell origins and seasonality, competing
            uses, collection and transport methods, and processing yields.
          </li>
          <li>
            Operational monitoring would record conditions, energy use, emissions, and worker
            exposure from collection through finished fuel.
          </li>
          <li>
            Qualified independent partners would compare performance and lifecycle impacts with a
            documented baseline.
          </li>
          <li>
            Supporter reports would disclose methods, spending, participation, payments, yields,
            restoration results, limitations, and the rationale for decisions to continue or expand.
          </li>
        </ul>
      </ContentBlock>
      <ContentBlock id="safeguards-title" title="Restoration and research safeguards">
        <p>
          Proposed nursery and soil pilots could examine tree growth and survival, coconut genetics,
          and climate adaptation.
        </p>
        <p>
          Any planting plan should be developed with willing local partners on suitable land. It
          should account for land rights, habitat, water needs, maintenance, and long-term tree
          survival before expansion is considered.
        </p>
      </ContentBlock>
      <NextPageCard
        description="Meet the founders, Captain Britt Reynolds and Skipper Eric James Leitzke, and read the Foundation's initial objective."
        pageId="meet-the-team"
      />
    </>
  );
}
