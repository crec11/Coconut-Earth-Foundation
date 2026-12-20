import '../clean-air/CleanAir.css';
import { BulletList, SimpleTable } from '../clean-air/SimpleTable';
import { Disclosure } from '../components/Disclosure';
import { NextPageCard } from '../components/NextPageCard';
import { SectionIntro } from '../components/SectionIntro';

const problemCards = [
  {
    title: 'The problem',
    description: 'Open-field burning of crop residues adds to seasonal air pollution.',
  },
  {
    title: 'The alternative',
    description: 'Collect surplus residues and recycle them in industrial plants instead.',
  },
  {
    title: 'Controlled recycling',
    description: 'Engineered plants with emissions control and energy recovery.',
  },
  {
    title: 'Community benefits',
    description: 'Extra income for farmers, rural jobs and cleaner air.',
  },
];

const objectives = [
  'Reduce open-field burning of crop residues.',
  'Reduce PM2.5 and other harmful air pollutants.',
  'Give Thai farmers another source of income.',
  'Turn discarded crop residues into useful charcoal that does not come from trees.',
  'Reduce dependence on charcoal made from trees.',
  'Build modern recycling plants with controlled emissions.',
  'Create jobs in rural communities.',
  "Support Thailand's environmental and sustainable development goals.",
];

const materials = [
  ['Sugarcane stalk residue', 'Harvested sugarcane fields'],
  ['Sugarcane leaves and tops', 'Left after harvest'],
  ['Sugarcane bagasse', 'Sugar mills'],
  ['Coconut shells', 'Coconut processors and communities'],
  ['Corn stalks and cobs', 'Harvested cornfields'],
  ['Rice husks and straw', 'Rice farms and mills'],
  ['Cassava stalks', 'Farming communities'],
  ['Other suitable organic waste', 'Approved farm sources'],
];

const sugarcaneParts = [
  {
    part: 'Stubble',
    detail:
      'The bottom of the stalk left after harvest. Suitable if it carries little soil, but some must stay in the field so the cane regrows.',
  },
  {
    part: 'Roots',
    detail:
      'Less suitable: they carry soil, which raises ash, and they keep organic matter in the soil.',
  },
  {
    part: 'Bagasse',
    detail:
      'The fibre left after the juice is pressed out. Available from sugar mills, although many mills already burn it for energy.',
  },
  {
    part: 'Leaves and tops',
    detail:
      'A good feedstock where they would otherwise be burned. Some should stay in the field to protect the soil.',
  },
];

const collectionSteps = [
  'Registering participating farmers and cooperatives.',
  'Mapping the residue available in each region.',
  'Paying farmers for eligible residue.',
  'Regional collection and transport.',
  'Collection and storage centres.',
  'Delivery to professionally managed recycling plants.',
];

const plantObjectives = [
  'Capturing the gases from carbonization and burning them for heat.',
  'Advanced emissions control and filtration.',
  'Independent air-quality monitoring.',
  'Responsible handling of processing residues.',
  'Energy recovery wherever it is technically possible.',
  'Safe workplaces and fair employment.',
  'Compliance with Thai environmental and industrial regulations.',
];

const products = [
  ['Barbecue charcoal briquettes', 'Good'],
  ['Outdoor campfire logs', 'Promising'],
  ['Industrial biomass fuel', 'Good'],
  ['Agricultural biochar', 'Very promising'],
  ['Premium shisha charcoal', 'Less suitable'],
];

const researchAreas = [
  'How much crop residue each province produces.',
  'When crops are harvested and burned through the year.',
  'Which residues make good charcoal.',
  'Charcoal quality and energy value.',
  'Ash and contaminants in the charcoal.',
  'Air emissions from the plants.',
  'Soil health, and how much residue can be removed sustainably.',
  'The cost of collection and transport.',
  'Carbon footprint and greenhouse gases.',
  'The income farmers would earn.',
];

const phases = [
  {
    number: '01',
    title: 'Research',
    description:
      'Map residue supply by province, test local residues in an accredited laboratory, consult government agencies and assess regional partners.',
  },
  {
    number: '02',
    title: 'Pilot',
    description:
      'Run collection and processing in one farming region and measure the environmental, farming and financial results.',
  },
  {
    number: '03',
    title: 'Regional',
    description:
      'If the pilot succeeds, widen the collection network and add more controlled plants.',
  },
  {
    number: '04',
    title: 'National',
    description:
      'Build a coordinated recovery network across Thailand with government agencies, farming communities and partners.',
  },
];

const regions = [
  'Lop Buri',
  'Nakhon Ratchasima',
  'Khon Kaen',
  'Kanchanaburi',
  'Nakhon Sawan',
  'Udon Thani',
];

const cooperationAreas = [
  'Crop residue statistics.',
  'Identifying the regions where burning is worst.',
  'Access to farming cooperatives and communities.',
  'Research and laboratory support.',
  'Environmental and industrial permits.',
  'Finding suitable plant locations.',
  'Environmental grants and development funding.',
  'Farmer participation and payment programs.',
  'Public education and awareness campaigns.',
  'Independent environmental monitoring.',
];

const partners = [
  ['Ministry of Natural Resources and Environment', 'Environmental policy and cooperation'],
  ['Pollution Control Department (PCD)', 'PM2.5 statistics and emissions monitoring'],
  ['Ministry of Agriculture and Cooperatives', 'Farmer participation'],
  ['Office of the Cane and Sugar Board (OCSB)', 'Sugarcane statistics and industry partners'],
  ['Department of Agricultural Extension', 'Regional collection programs'],
  ['Department of Industrial Works', 'Factory licensing and emissions compliance'],
  [
    'Thailand Greenhouse Gas Management Organization (TGO)',
    'Carbon accounting and possible carbon credits',
  ],
  ['Thailand Board of Investment (BOI)', 'Investment incentives'],
  ['Ministry of Energy', 'Renewable energy and energy recovery research'],
];

const measures = [
  'Tonnes of crop residue recovered.',
  'Open-field burning avoided.',
  'Verified reductions in air pollutants.',
  'Number of participating farmers.',
  'Extra income paid to farming communities.',
  'Jobs created.',
  'Charcoal produced without cutting trees.',
  'Wood charcoal replaced.',
  'Net greenhouse-gas reductions, once independently verified.',
];

const researchPriorities = [
  "Thailand's sugarcane industry: annual production, area planted and the residue it leaves.",
  "Thailand's burning problem: PM2.5 data, seasonal burning patterns and health effects.",
  'Scientific evidence: published research on sugarcane charcoal and biochar quality.',
  'Plant feasibility: residue supply, transport costs and possible plant locations.',
  'Farmer payments: what it would cost to buy surplus residue instead of farmers burning it.',
  'Funding: environmental grants, incentives and public-private partnerships.',
];

export function CleanAirSection() {
  return (
    <div className="clean-air-charts">
      <SectionIntro
        eyebrow="A proposed third program"
        lead="After each harvest, Thai farmers burn large quantities of sugarcane leaves, stalks and other crop residues, adding to the country's seasonal PM2.5 pollution. The Foundation proposes to collect these residues and turn them into charcoal in controlled plants, and to offer the program to the Government of Thailand as part of the solution."
        title="Recovering crop waste instead of burning it."
      >
        <p className="callout-note">
          This is a preliminary proposal for discussion with the Thai government, subject to
          research, feasibility studies and regulatory approval.
        </p>
      </SectionIntro>

      <div className="step-grid step-grid-four">
        {problemCards.map((card) => (
          <article className="step-card" key={card.title}>
            <h3>{card.title}</h3>
            <p>{card.description}</p>
          </article>
        ))}
      </div>

      <section className="content-block" aria-labelledby="clean-air-goals-title">
        <h3 id="clean-air-goals-title">What the program aims to do</h3>
        <p>
          The program would be the Foundation&apos;s third major initiative, alongside coconut-shell
          recovery and coconut tree planting. Together they would protect existing forests, plant
          new trees, recover crop waste and cut air pollution across Thailand.
        </p>
        <BulletList items={objectives} />
      </section>

      <section className="content-block" aria-labelledby="clean-air-materials-title">
        <h3 id="clean-air-materials-title">Residues to study</h3>
        <p>
          Only surplus residue would be collected: material that can be removed without harming soil
          fertility, erosion protection or the next crop.
        </p>
        <SimpleTable
          caption="Candidate crop residues"
          columns={['Residue', 'Where it comes from']}
          rows={materials}
        />
      </section>

      <Disclosure summary="Which parts of the sugarcane plant can be used">
        <ul className="term-list">
          {sugarcaneParts.map((item) => (
            <li key={item.part}>
              <strong>{item.part}.</strong> {item.detail}
            </li>
          ))}
        </ul>
        <p>
          Sugarcane regrows from its roots after harvest (ratooning), so collection must leave the
          productive roots and stalk bases in place.
        </p>
      </Disclosure>

      <section className="content-block" aria-labelledby="clean-air-collection-title">
        <h3 id="clean-air-collection-title">Regional collection</h3>
        <p>
          Regional collection centres would give farmers an alternative to burning. The program
          would include:
        </p>
        <BulletList items={collectionSteps} />
        <p>
          The Foundation will design payments so that selling residue pays farmers better than
          burning it.
        </p>
      </section>

      <section className="content-block" aria-labelledby="clean-air-plants-title">
        <h3 id="clean-air-plants-title">The recycling plants</h3>
        <p>
          The Foundation intends to support several modern carbonization plants across Thailand,
          engineered to limit their environmental impact, recover energy and control emissions.
          Their design would cover:
        </p>
        <BulletList items={plantObjectives} />
        <p>Emission reductions will be independently measured before they are claimed.</p>
      </section>

      <section className="content-block" aria-labelledby="clean-air-products-title">
        <h3 id="clean-air-products-title">What the plants could make</h3>
        <p>
          Recovered residue could become non-wood barbecue briquettes, campfire fuel, industrial
          fuel and agricultural biochar. Suitable products could also go to the Foundation&apos;s
          donation programs.
        </p>
        <SimpleTable
          caption="Products from sugarcane charcoal"
          columns={['Product', 'Suitability']}
          rows={products}
        />
        <p className="table-note">
          Coconut shells remain the preferred material for premium charcoal.
        </p>
      </section>

      <section className="content-block" aria-labelledby="clean-air-research-areas-title">
        <h3 id="clean-air-research-areas-title">Research before building</h3>
        <p>
          Before large-scale operations, the Foundation would run a research program with Thai
          universities, independent laboratories and environmental engineers, covering:
        </p>
        <BulletList items={researchAreas} />
      </section>

      <section className="content-block" aria-labelledby="clean-air-phases-title">
        <h3 id="clean-air-phases-title">How the program would grow</h3>
        <p>Each phase would begin once the one before it has shown results.</p>
        <div className="step-grid step-grid-four">
          {phases.map((phase) => (
            <article className="step-card" key={phase.number}>
              <p className="step-number">{phase.number}</p>
              <h3>{phase.title}</h3>
              <p>{phase.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="content-block" aria-labelledby="clean-air-regions-title">
        <h3 id="clean-air-regions-title">Candidate regions</h3>
        <p>
          Six provinces are candidate regions for research. They are not confirmed plant locations.
          Lop Buri and Nakhon Ratchasima are the likely starting points.
        </p>
        <ul aria-label="Candidate regions" className="chip-list">
          {regions.map((region) => (
            <li key={region}>{region}</li>
          ))}
        </ul>
      </section>

      <section className="content-block" aria-labelledby="clean-air-government-title">
        <h3 id="clean-air-government-title">Working with the Thai government</h3>
        <p>
          The Foundation would welcome the chance to work with the Government of Thailand on
          practical, long-term solutions to crop burning and air pollution, including:
        </p>
        <BulletList items={cooperationAreas} />
        <SimpleTable
          caption="Potential government partners"
          columns={['Agency', 'Possible role']}
          rows={partners}
        />
      </section>

      <section className="content-block" aria-labelledby="clean-air-measures-title">
        <h3 id="clean-air-measures-title">What would be measured</h3>
        <p>The Foundation would keep open records of:</p>
        <BulletList items={measures} />
      </section>

      <section className="content-block" aria-labelledby="clean-air-priorities-title">
        <h3 id="clean-air-priorities-title">Next research priorities</h3>
        <p>Six supporting reports would accompany the proposal to the Thai government:</p>
        <BulletList items={researchPriorities} ordered />
      </section>

      <section className="content-block" aria-labelledby="clean-air-vision-title">
        <h3 id="clean-air-vision-title">The long-term vision</h3>
        <p>
          Crop waste should be treated as a valuable renewable resource, not something to burn.
          Working with the Thai government, farmers, scientists and environmental groups, the
          Foundation hopes to build a system that protects Thailand&apos;s air, supports rural
          communities and reduces pressure on forests, turning an environmental problem into an
          environmental and economic opportunity.
        </p>
        <p className="vision-quote">
          Stop cutting trees for charcoal. Stop burning valuable agricultural waste. Protect our
          air, our forests and our future.
        </p>
      </section>

      <NextPageCard
        description="See the published studies, the production process, emissions controls and a model of what a network of plants could produce."
        pageId="clean-air-research"
      />
    </div>
  );
}
