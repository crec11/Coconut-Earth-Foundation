import { PanelIntro } from '../../home/components/PanelIntro';
import { NextPageCard } from '../components/NextPageCard';

// Served by GitHub Pages from the pushed repository, not bundled into the single-file build.
const videoBaseUrl = 'https://coconutearth.foundation/src/assets';

const videos = [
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
        Short clips from the project. They are illustrative and are not a substitute for the
        independent testing described on the evidence page.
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
        description="Meet the founding team and read the Foundation's mission and initial objective."
        pageId="overview"
      />
    </>
  );
}
