import { useState } from 'react';

export default function OptimizedImage({
  image,
  src,
  alt,
  className = '',
  style = {},
  sizes = '(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 33vw',
  eager = false
}) {
  const [loaded, setLoaded] = useState(false);

  const fallbackSrc = image?.src960 || image?.url || src || '/assets/brand/insomate-logo-dark.webp';
  const webpSet = image?.src480
    ? `${image.src480} 480w, ${image.src960 || image.src480} 960w, ${image.src1440 || image.src960 || image.src480} 1440w`
    : undefined;
  const avifSet = image?.avif960 ? `${image.avif960} 960w` : undefined;

  return (
    <div className="position-relative w-100 h-100 overflow-hidden" style={{ backgroundColor: '#EDF1F7' }}>
      {!loaded && <div className="skeleton-box position-absolute top-0 start-0 w-100 h-100" aria-hidden="true" />}
      <picture>
        {avifSet && <source type="image/avif" srcSet={avifSet} sizes={sizes} />}
        {webpSet && <source type="image/webp" srcSet={webpSet} sizes={sizes} />}
        <img
          src={fallbackSrc}
          alt={alt || image?.alt || 'INSOMATE verified device'}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          className={`w-100 h-100 ${className}`.trim()}
          style={{
            objectFit: 'cover',
            display: 'block',
            opacity: loaded ? 1 : 0,
            transition: 'opacity 0.3s ease',
            ...style
          }}
        />
      </picture>
    </div>
  );
}
