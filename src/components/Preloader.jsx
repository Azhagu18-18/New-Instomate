import { useEffect, useState } from 'react';

export default function Preloader() {
  const [fading, setFading] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), 650);
    const removeTimer = setTimeout(() => setGone(true), 1120);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (gone) return null;

  return (
    <div
      className={`insomate-preloader ${fading ? 'fade-out' : ''}`}
      role="status"
      aria-label="Loading INSOMATE"
    >
      <div className="preloader-logo-wrap">
        <img
          src="/assets/brand/insomate-logo-dark-card.webp"
          alt="INSOMATE — Growth • Success • Results"
          className="preloader-logo-img"
        />
      </div>
      <div className="preloader-bar-track" aria-hidden="true">
        <div className="preloader-bar-fill" />
      </div>
      <p className="mb-0 text-uppercase" style={{ color: '#C5CCD6', fontSize: '0.72rem', letterSpacing: '0.24em' }}>
        Growth • Success • Results
      </p>
    </div>
  );
}
