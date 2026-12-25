import { Card, CardGrid } from '../../../components/ui/CardGrid';
import { ContentBlock } from '../components/ContentBlock';
import { NextPageCard } from '../components/NextPageCard';
import { PageIntro } from '../components/PageIntro';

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
      <PageIntro
        eyebrow="Current activity and plans"
        lead="The eco-factory in Thailand is under construction, and the California headquarters site has been purchased."
        title="Building in Thailand, preparing in California."
      />
      <CardGrid columns={3}>
        {progressItems.map((item) => (
          <Card key={item.title} status={item.status} title={item.title}>
            <p>{item.description}</p>
          </Card>
        ))}
      </CardGrid>
      <ContentBlock id="headquarters-title" title="California headquarters">
        <p>The headquarters is a site of about seven acres in El Cajon, California.</p>
        <p>
          Plans for the site include a greenhouse of about 2,000 square feet, nursery and soil
          studies, restoration trials, meetings, and research coordination. Each of these still
          needs county permits, a water supply, and an approved operating budget before it begins.
        </p>
      </ContentBlock>
      <NextPageCard
        description="Watch short films on where charcoal comes from, and clips of the kiln and the charcoal burning."
        pageId="videos"
      />
    </>
  );
}
