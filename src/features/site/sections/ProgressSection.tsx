import { ContentBlock } from '../components/ContentBlock';
import { NextPageCard } from '../components/NextPageCard';
import { SectionIntro } from '../components/SectionIntro';

const progressItems = [
  {
    status: 'Under construction',
    title: 'Thailand eco-factory',
    description: 'The eco-factory in Thailand is being built and is not yet producing charcoal.',
  },
  {
    status: 'Being built',
    title: 'Gas handling and recovery',
    description:
      "Equipment to capture the factory's gases and reuse them for heat is being built with the factory. It will be tested independently, including for emissions, once the factory is running.",
  },
  {
    status: 'Site purchased',
    title: 'California research and restoration',
    description:
      'The headquarters site in El Cajon has been purchased. The greenhouse, nursery, soil studies, and restoration work planned there have not started and still need permits and budgets.',
  },
];

export function ProgressSection() {
  return (
    <>
      <SectionIntro
        eyebrow="Current activity and plans"
        lead="The eco-factory in Thailand is under construction, and the California headquarters site has been purchased."
        title="Building in Thailand, preparing in California."
      />
      <div className="progress-grid">
        {progressItems.map((item) => (
          <article className="progress-card" key={item.title}>
            <span className="status-pill">{item.status}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
      <ContentBlock id="headquarters-title" title="California headquarters">
        <p>
          The headquarters is a site of about seven acres in El Cajon, California, which has been
          purchased.
        </p>
        <p>
          Plans for the site include a greenhouse of about 2,000 square feet, nursery and soil
          studies, restoration trials, meetings, and research coordination. Each of these still
          needs county permits, a water supply, and an approved operating budget before it begins.
        </p>
      </ContentBlock>
      <NextPageCard
        description="Read the proposal to recover crop waste that Thai farmers now burn, and turn it into charcoal instead."
        pageId="clean-air"
      />
    </>
  );
}
