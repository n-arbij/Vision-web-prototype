import type { MediaAsset } from '../data/media';
import './PhotoPageBanner.css';

interface PhotoPageBannerProps {
  title: string;
  lead: string;
  media: MediaAsset;
}

export function PhotoPageBanner({ title, lead, media }: PhotoPageBannerProps) {
  return (
    <section className="photo-banner on-dark">
      <img
        src={media.src}
        alt={media.alt}
        width={media.width}
        height={media.height}
        loading="eager"
        className="photo-banner__img"
      />
      <div className="photo-banner__scrim" aria-hidden="true" />
      <div className="container photo-banner__content">
        <h1 className="photo-banner__title">{title}</h1>
        <p className="photo-banner__lead">{lead}</p>
      </div>
    </section>
  );
}
