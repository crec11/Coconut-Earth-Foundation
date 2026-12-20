import { NextPageCard } from '../components/NextPageCard';
import { PanelIntro } from '../components/PanelIntro';

// Served by GitHub Pages straight from the repository, so the large clips aren't copied into the build.
const videoBaseUrl = 'https://coconutearth.foundation/src/assets';

const videos = [
  {
    id: 'before-the-fire',
    fileName: 'before_the_fire.mp4',
    title: 'Before the Fire',
    duration: '3 minutes 48 seconds',
  },
  {
    id: 'before-the-fire-ulingan',
    fileName: 'before_the_fire_ulingan.mp4',
    title: 'Before the Fire: Ulingan, Manila',
    duration: '55 seconds',
  },
  {
    id: 'kiln',
    fileName: 'kiln.mp4',
    title: 'Kiln',
    duration: '25 seconds',
  },
  {
    id: 'burning-log-1',
    fileName: 'burning_log_1.mp4',
    title: 'Burning log, clip 1',
    duration: '37 seconds',
  },
  {
    id: 'burning-log-2',
    fileName: 'burning_log_2.mp4',
    title: 'Burning log, clip 2',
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
      <PanelIntro eyebrow="Videos" title="See the process and the fuel in action.">
        Two short films on where charcoal comes from, followed by clips from the project. All are
        for illustration only. Planned independent testing is described on the evidence page.
      </PanelIntro>

      <ul className="video-grid">
        {videos.map((video) => (
          <li className="video-card" key={video.id}>
            <video
              aria-label={video.title}
              className="video-player"
              controls
              playsInline
              preload="metadata"
              src={`${videoBaseUrl}/${video.fileName}`}
            >
              <a href={`${videoBaseUrl}/${video.fileName}`}>Download {video.title}</a>
            </video>
            <div className="video-copy">
              <h3>{video.title}</h3>
              <p>{video.duration}</p>
            </div>
          </li>
        ))}
      </ul>

      <NextPageCard
        description="Read the proposal to recover crop waste that Thai farmers now burn, and turn it into charcoal instead."
        pageId="clean-air"
      />
    </>
  );
}
