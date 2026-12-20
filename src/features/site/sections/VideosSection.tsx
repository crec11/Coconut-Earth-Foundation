import { ContentBlock } from '../components/ContentBlock';
import { NextPageCard } from '../components/NextPageCard';
import { PanelIntro } from '../components/PanelIntro';
import { VideoGrid } from '../components/VideoGrid';
import { clips, films } from '../videos';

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
