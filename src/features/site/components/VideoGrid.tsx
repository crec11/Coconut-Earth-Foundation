// Served by GitHub Pages straight from the repository, so the large clips aren't copied into the build.
const videoBaseUrl = 'https://coconutearth.foundation/src/assets';

export interface Video {
  id: string;
  fileName: string;
  title: string;
  duration: string;
  description?: string;
}

interface VideoGridProps {
  videos: readonly Video[];
}

/** Video players in a grid, each with its title, length and an optional description. */
export function VideoGrid({ videos }: VideoGridProps) {
  return (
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
            <h4>{video.title}</h4>
            <p>{video.duration}</p>
            {video.description ? <p className="video-description">{video.description}</p> : null}
          </div>
        </li>
      ))}
    </ul>
  );
}
