import { ContentBlock } from '../components/ContentBlock';
import { NextPageCard } from '../components/NextPageCard';
import { PanelIntro } from '../components/PanelIntro';
import { VideoGrid } from '../components/VideoGrid';
import type { Video } from '../components/VideoGrid';

const films: readonly Video[] = [
  {
    id: 'before-the-fire',
    fileName: 'before_the_fire.mp4',
    title: 'Before the Fire',
    duration: '3 minutes 48 seconds',
    description:
      'From forests in Africa, Asia and South America to the American cookout: why charcoal is hard to trace, and how discarded coconut shells could help. Uses illustrative images.',
  },
  {
    id: 'before-the-fire-ulingan',
    fileName: 'before_the_fire_ulingan.mp4',
    title: 'Before the Fire: Ulingan, Manila',
    duration: '55 seconds',
    description:
      'Daily life in a Manila community where families made charcoal from scrap wood, working in the smoke.',
  },
];

const clips: readonly Video[] = [
  {
    id: 'kiln',
    fileName: 'kiln.mp4',
    title: 'Kiln',
    duration: '25 seconds',
  },
  {
    id: 'burning-log-1',
    fileName: 'burning_log_1.mp4',
    title: 'Coconut-shell charcoal log, clip 1',
    duration: '37 seconds',
  },
  {
    id: 'burning-log-2',
    fileName: 'burning_log_2.mp4',
    title: 'Coconut-shell charcoal log, clip 2',
    duration: '18 seconds',
  },
  {
    id: 'burning-square',
    fileName: 'burning_square.mp4',
    title: 'Burning square briquette',
    duration: '15 seconds',
  },
];

export function VideosSection() {
  return (
    <>
      <PanelIntro eyebrow="Videos" title="Where charcoal comes from, and how ours burns.">
        Two short films on the forests and people behind charcoal, followed by clips of the
        Foundation&apos;s own coconut-shell charcoal burning.
      </PanelIntro>

      <ContentBlock id="films-title" title="The story behind charcoal">
        <p>Before you light the grill, do you know where the charcoal came from?</p>
        <VideoGrid videos={films} />
      </ContentBlock>

      <ContentBlock id="clips-title" title="The kiln and the fuel">
        <p>
          These clips show the Foundation&apos;s own coconut-shell charcoal burning, not ordinary
          wood charcoal.
        </p>
        <VideoGrid videos={clips} />
      </ContentBlock>

      <NextPageCard
        description="Read the proposal to recover crop waste that Thai farmers now burn, and turn it into charcoal instead."
        pageId="clean-air"
      />
    </>
  );
}
