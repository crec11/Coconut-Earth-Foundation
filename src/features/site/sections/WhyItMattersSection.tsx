import { Card, CardGrid } from '../../../components/ui/CardGrid';
import { StatGrid } from '../../../components/ui/StatGrid';
import type { Stat } from '../../../components/ui/StatGrid';
import { PageIntro } from '../components/PageIntro';
import { ContentBlock } from '../components/ContentBlock';
import { NextPageCard } from '../components/NextPageCard';
import { SourceList } from '../components/SourceList';
import type { Source } from '../components/SourceList';

const scaleFacts: readonly Stat[] = [
  {
    id: 'production',
    value: '54',
    unit: 'M',
    description:
      'tonnes of wood charcoal produced worldwide in 2019, up from 36 million tonnes in 1995.',
    source: 'FAO',
  },
  {
    id: 'africa',
    qualifier: 'Nearly',
    value: '60',
    unit: '%',
    description: 'of the world’s charcoal is produced in Africa, where urban demand keeps rising.',
    source: 'FAO',
  },
  {
    id: 'wood-burned',
    qualifier: 'About',
    value: '50',
    unit: '%',
    description:
      'of all wood used worldwide is burned for cooking and heating; 17% of that is first turned into charcoal.',
    source: 'WWF Germany, 2018',
  },
  {
    id: 'deaths',
    value: '2.9',
    unit: 'M',
    description:
      'deaths in 2021 linked to household air pollution from cooking with polluting fuels.',
    source: 'World Health Organization',
  },
];

const forestPressures = [
  {
    id: 'kilns',
    title: 'Kilns are built inside forests',
    text: 'Most charcoal is made in simple earth-mound kilns set among the trees, which also raises the risk of wildfire.',
  },
  {
    id: 'untracked',
    title: 'Felling goes unrecorded',
    text: 'Trees are cut sporadically and the wood going into kilns is rarely measured, so losses are hard to track.',
  },
  {
    id: 'ownership',
    title: 'Little reason to replant',
    text: 'Producers often do not own the land they cut, so there is little incentive to replant or protect it.',
  },
  {
    id: 'nomadic',
    title: 'Production moves on',
    text: 'Many producers carbonize trees where they grow and then move to the next patch of forest.',
  },
];

const sources: readonly Source[] = [
  {
    id: 'who',
    text: 'World Health Organization, Household air pollution fact sheet',
    href: 'https://www.who.int/news-room/fact-sheets/detail/household-air-pollution-and-health',
  },
  { id: 'fao', text: 'FAO, global wood charcoal production estimates, 1995–2019' },
  {
    id: 'nabukalu',
    text: 'Nabukalu & Gieré (2020), The environmental trail of the global charcoal supply chain',
  },
  { id: 'wwf', text: 'WWF Germany (2018), charcoal market analysis' },
  { id: 'earthsight', text: 'Earthsight (2017), Choice Cuts' },
  {
    id: 'eudr',
    text: 'European Commission, EU Deforestation Regulation application from 30 December 2026',
    href: 'https://trade.ec.europa.eu/access-to-markets/en/news/delay-until-december-2026-and-other-developments-implementation-eudr-regulation',
  },
  {
    id: 'world-bank',
    text: 'World Bank, household cooking studies for Central America, Lao PDR and Indonesia',
  },
  {
    id: 'bangkok',
    text: 'Greenpeace Southeast Asia, CREA and IQAir (2020), Bangkok air pollution estimate',
  },
  { id: 'statista', text: 'Statista (2019), coconut production worldwide, 2000–2017' },
];

export function WhyItMattersSection() {
  return (
    <>
      <PageIntro
        title="Charcoal demand is growing, and forests are paying for it."
        lead="Charcoal remains an everyday fuel for billions of people and a popular import in wealthier countries. Much of it is made from trees felled with little record of where they grew."
      />

      <StatGrid label="The scale of the problem" stats={scaleFacts} />

      <ContentBlock id="forest-pressures-title" title="Why charcoal production damages forests">
        <p>
          Researchers tracing the global charcoal supply chain found that forest loss persists
          because of how charcoal is made, not just how much is used.
        </p>
        <CardGrid as="ul" columns={2}>
          {forestPressures.map((pressure) => (
            <Card as="li" headingLevel="h4" key={pressure.id} title={pressure.title}>
              <p>{pressure.text}</p>
            </Card>
          ))}
        </CardGrid>
      </ContentBlock>

      <ContentBlock id="where-it-goes-title" title="Where the charcoal ends up">
        <p>
          A 2018 WWF Germany investigation found that over 70% of the charcoal sold in Germany is
          imported, mainly from Poland, Ukraine, Nigeria and Paraguay. Much of the charcoal arriving
          from Poland had itself been imported from Ukraine and Nigeria. At the time, charcoal fell
          outside the EU Timber Regulation, so authorities could not check its legality and
          packaging carried no warning about high-risk forests.
        </p>
        <p>
          Earthsight traced charcoal made from quebracho trees in Paraguay&apos;s Gran Chaco to
          European and US supermarket shelves. It estimated that around 30 football pitches of Chaco
          forest were being cleared every day to supply Europe, with about 22,000 bags a day
          entering Germany in early 2017.
        </p>
        <p className="notice">
          <strong>The rules are changing.</strong> The EU Deforestation Regulation applies from 30
          December 2026 for large and medium companies, and from 30 June 2027 for smaller ones. Wood
          charcoal is among the covered products, so importers will need to show it is not linked to
          deforestation.
        </p>
      </ContentBlock>

      <ContentBlock id="health-title" title="Smoke harms health">
        <p>
          The World Health Organization estimates that household air pollution caused about 2.9
          million deaths in 2021, including more than 309,000 children under five. Around 2.1
          billion people still cook with open fires or inefficient stoves burning wood, charcoal,
          dung or kerosene.
        </p>
        <p>
          Thailand, where the Foundation&apos;s work begins, has repeatedly banned outdoor burning
          when fine-particle pollution reached unhealthy levels. One 2020 estimate attributed about
          6,800 deaths in Bangkok to air pollution in the first six months of the year.
        </p>
        <p>
          World Bank studies found that earlier clean-cooking efforts often failed because
          households did not know smoke causes illness, wood was cheap or free, and cleaner options
          were unaffordable or not made locally. Any community program needs to address all three.
        </p>
      </ContentBlock>

      <ContentBlock id="coconut-title" title="A waste stream in plain sight">
        <p>
          Around 60 million tonnes of coconuts are grown worldwide each year. Their hard shells are
          dense and carbonize well, yet they are often treated as waste. Turning them into charcoal
          could meet some of the demand that currently falls on living trees. The next section sets
          out how we plan to do it.
        </p>
      </ContentBlock>

      <SourceList sources={sources} />

      <NextPageCard
        description="The three stages of the proposed model, beginning with local shell recovery in Thailand."
        pageId="approach"
      />
    </>
  );
}
