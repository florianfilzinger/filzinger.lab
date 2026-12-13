import type { ProjectImage } from './studioContent';

export function PortfolioImage({ image, cover }: { image: ProjectImage; cover?: boolean }) {
  const { caption, ...attributes } = image;
  return (
    <figure className={cover ? 'studio-portfolio__image studio-portfolio__cover' : 'studio-portfolio__image'}>
      <img {...attributes} loading={cover ? undefined : 'lazy'} decoding="async" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
