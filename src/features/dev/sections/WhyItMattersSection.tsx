import { PanelIntro } from '../../home/components/PanelIntro';
import { NextPageCard } from '../components/NextPageCard';
import { SourceList } from '../components/SourceList';
import type { Source } from '../components/SourceList';

const scaleFacts = [
  {
    id: 'production',
    value: '54M tonnes',
    description: 'of wood charcoal produced worldwide in 2019, up from 36 million tonnes in 1995.',
  },
  {
    id: 'africa',
    value: '~60%',
    description: 'of the world’s charcoal is produced in Africa, where urban demand keeps rising.',
  },
  {
    id: 'wood-burned',
    value: '~50%',
    description:
      'of all wood used worldwide is burned for cooking and heating; 17% of that is first turned into charcoal.',
  },
  {
    id: 'deaths',
    value: '2.9M',
    description:
      'deaths in 2021 linked to household air pollution from cooking with polluting fuels.',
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
      <PanelIntro
        eyebrow="Why it matters"
        title="Charcoal demand is growing, and forests are paying for it."
      >
        Charcoal remains an everyday fuel for billions of people and a popular import in wealthier
        countries. Much of it is made from trees felled with little record of where they grew.
      </PanelIntro>

      <ul className="fact-grid" aria-label="The scale of the problem">
        {scaleFacts.map((fact) => (
          <li className="fact-card" key={fact.id}>
            <p className="fact-value">{fact.value}</p>
            <p>{fact.description}</p>
          </li>
        ))}
      </ul>

      <section className="content-block" aria-labelledby="forest-pressures-title">
        <h3 id="forest-pressures-title">Why charcoal production damages forests</h3>
        <p>
          Researchers tracing the global charcoal supply chain found that forest loss persists
          because of how charcoal is made, not just how much is used.
        </p>
        <ul className="point-grid">
          {forestPressures.map((pressure) => (
            <li className="point-card" key={pressure.id}>
              <p className="point-title">{pressure.title}</p>
              <p>{pressure.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="content-block" aria-labelledby="where-it-goes-title">
        <h3 id="where-it-goes-title">Where the charcoal ends up</h3>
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
        <p className="callout-note">
          <strong>The rules are changing.</strong> The EU Deforestation Regulation applies from 30
          December 2026 for large and medium companies, and from 30 June 2027 for smaller ones. Wood
          charcoal is among the covered products, so importers will need to show it is not linked to
          deforestation.
        </p>
      </section>

      <section className="content-block" aria-labelledby="health-title">
        <h3 id="health-title">Smoke harms health</h3>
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
      </section>

      <section className="content-block" aria-labelledby="coconut-title">
        <h3 id="coconut-title">A waste stream in plain sight</h3>
        <p>
          Around 60 million tonnes of coconuts are grown worldwide each year. Their hard shells are
          dense and carbonize well, yet they are often treated as waste. Turning them into charcoal
          could meet some of the demand that currently falls on living trees, if the fuel performs
          well and the process is clean. The next section looks at what the evidence shows.
        </p>
      </section>

      <SourceList sources={sources} />

      <NextPageCard
        description="See what laboratory tests and published research say about coconut-shell charcoal, and what still needs to be proven."
        pageId="evidence"
      />
    </>
  );
}
