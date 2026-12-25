import { Link } from 'react-router';
import network800Avif from '../../../assets/coconut-earth-root-network-800.avif';
import network1280Avif from '../../../assets/coconut-earth-root-network-1280.avif';
import network1774Avif from '../../../assets/coconut-earth-root-network-1774.avif';
import network800 from '../../../assets/coconut-earth-root-network-800.webp';
import network1280 from '../../../assets/coconut-earth-root-network-1280.webp';
import network1774 from '../../../assets/coconut-earth-root-network-1774.webp';
import { useParallax } from '../../../hooks/useParallax';
import { sectionPath } from '../sectionList';

const imageSizes = '(max-width: 799px) 100vw, 55vw';

/** Full-width band that joins waste, forests and air, beside a picture of a glowing root network. */
export function RootsConnection() {
  // Keep in step with the spare height of .roots-image picture in Site.css.
  const imageRef = useParallax<HTMLElement>(16);

  return (
    <section className="roots" aria-labelledby="roots-title" data-theme="dark">
      <div className="roots-copy flow">
        <p className="eyebrow">Waste, forests and air</p>
        <h2 id="roots-title">Everything is connected.</h2>
        <p>
          Coconut shells are routinely thrown away while forests are cut down for fuel. How charcoal
          is made also affects the air people breathe.
        </p>
        <p>
          We are working to turn that waste into charcoal, starting in Thailand, and testing the
          results in the open so others can copy what works.
        </p>
        <Link className="text-link" to={sectionPath('clean-air')}>
          Read the clean air proposal
        </Link>
      </div>
      <div className="roots-image">
        <picture ref={imageRef}>
          <source
            sizes={imageSizes}
            srcSet={`${network800Avif} 800w, ${network1280Avif} 1280w, ${network1774Avif} 1774w`}
            type="image/avif"
          />
          {/* Decorative: the text beside it carries the meaning. */}
          <img
            alt=""
            height={887}
            loading="lazy"
            sizes={imageSizes}
            src={network1774}
            srcSet={`${network800} 800w, ${network1280} 1280w, ${network1774} 1774w`}
            width={1774}
          />
        </picture>
      </div>
    </section>
  );
}
