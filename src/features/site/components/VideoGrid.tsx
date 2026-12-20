import { captionText } from '../videos';
import type { Video } from '../videos';

// Served by GitHub Pages straight from media/videos/ in the repository root, outside the build.
const videoBaseUrl = '/media/videos';

interface VideoGridProps {
  videos: readonly Video[];
}

/** Video players in a grid, each with its title, length, description, transcript and download. */
export function VideoGrid({ videos }: VideoGridProps) {
  return (
    <ul className="video-grid">
      {videos.map((video) => {
        const videoUrl = `${videoBaseUrl}/${video.fileName}.mp4`;

        return (
          <li className="video-card" key={video.id}>
            <video
              aria-label={video.title}
              className="video-player"
              controls
              playsInline
              poster={video.poster}
              // Enough to show the length in the player without downloading the video.
              preload="metadata"
              src={videoUrl}
            >
              {video.captions ? (
                <track
                  kind="captions"
                  label="English"
                  src={`${videoBaseUrl}/${video.fileName}.en.vtt`}
                  srcLang="en"
                />
              ) : null}
            </video>
            <div className="video-copy">
              <h4>{video.title}</h4>
              <p>{video.duration}</p>
              <p className="video-description">{video.description}</p>
              {video.captions ? (
                <details className="detail-disclosure video-transcript">
                  <summary>
                    Transcript<span className="visually-hidden"> of {video.title}</span>
                  </summary>
                  <div className="disclosure-content">
                    <p>{captionText(video.captions).join(' ')}</p>
                  </div>
                </details>
              ) : null}
              <a className="section-link" download href={videoUrl}>
                Download {video.title} (MP4)
              </a>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
