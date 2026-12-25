import { ButtonLink } from '../../../components/ui/ButtonLink';
import { ContentBlock } from '../components/ContentBlock';
import { NextPageCard } from '../components/NextPageCard';
import { PageIntro } from '../components/PageIntro';
import { SourceList } from '../components/SourceList';
import type { Source } from '../components/SourceList';
import { sectionPath } from '../sectionList';

const sources: readonly Source[] = [
  {
    id: 'who',
    text: 'World Health Organization: Household air pollution and health',
    href: 'https://www.who.int/news-room/fact-sheets/detail/household-air-pollution-and-health',
  },
  {
    id: 'world-bank',
    text: 'World Bank: Clean cooking',
    href: 'https://www.worldbank.org/en/topic/energy/brief/clean-cooking',
  },
  {
    id: 'owid',
    text: 'Our World in Data: Indoor air pollution',
    href: 'https://ourworldindata.org/indoor-air-pollution',
  },
];

export function DueDiligenceSection() {
  return (
    <>
      <PageIntro
        eyebrow="Safety, evidence, and responsible funding"
        lead="Review the safety information, evidence, and contribution terms before committing funds."
        title="Funding decisions should account for evidence, risks, and open questions."
      >
        <p className="notice">
          Before committing funds, verify the receiving entity, contribution terms, and any tax
          treatment directly with the Foundation or an appropriate adviser.
        </p>
      </PageIntro>
      <ContentBlock id="health-claims-title" title="Charcoal, indoor air, and health claims">
        <p>
          Coconut-shell charcoal remains charcoal: burning it can produce carbon monoxide and
          harmful particulate pollution. Indoor use should not be considered unless equipment is
          specifically approved and properly vented for that use.
        </p>
        <p>
          Claims about heat, burn time, efficiency, and emissions require independent, comparable
          testing. Testing should consider carbon monoxide, particulate matter, other relevant
          pollutants, sourcing, drying, transport, factory energy, and end use. Coconut-shell
          feedstock alone does not substantiate a clean-cooking claim.
        </p>
      </ContentBlock>
      <ContentBlock id="health-context-title" title="Public-health context">
        <p>
          2021 estimates attribute 2.9 million deaths to household air pollution, including more
          than 309,000 deaths among children under five, while 2.1 billion people rely on polluting
          cooking fuels and technologies. These estimates span multiple fuels; they are
          public-health context, not evidence of Coconut Earth Foundation outcomes or proof that its
          product is safer.
        </p>
      </ContentBlock>
      <SourceList sources={sources} />
      <div className="button-group">
        <ButtonLink to={sectionPath('support')}>Review funding priorities</ButtonLink>
      </div>
      <NextPageCard
        description="Review the one-pager and full presentation for additional detail on the mission and proposed work."
        pageId="downloads"
      />
    </>
  );
}
