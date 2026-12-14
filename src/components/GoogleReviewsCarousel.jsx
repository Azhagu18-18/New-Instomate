import { useEffect, useState } from 'react';
import { FiChevronLeft, FiChevronRight, FiInfo } from 'react-icons/fi';
import { FaStar } from 'react-icons/fa';

function GoogleLogoBadge() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-label="Google icon" role="img">
      <path fill="#EA4335" d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.9-5.5 3.9-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.9 1.5l2.7-2.6C16.9 3.3 14.7 2.4 12 2.4 6.7 2.4 2.4 6.7 2.4 12s4.3 9.6 9.6 9.6c5.5 0 9.2-3.9 9.2-9.4 0-.6-.1-1.1-.2-1.6H12z" />
      <path fill="#4285F4" d="M21.2 12.2c0-.6-.1-1.1-.2-1.6H12v3.9h5.5c-.3 1.4-1.1 2.5-2.2 3.3l3.4 2.6c2-1.9 2.5-4.7 2.5-8.2z" />
      <path fill="#FBBC05" d="M6 14.2c-.2-.7-.4-1.4-.4-2.2s.2-1.5.4-2.2L2.6 7.2C1.9 8.6 1.5 10.3 1.5 12s.4 3.4 1.1 4.8l3.4-2.6z" />
      <path fill="#34A853" d="M12 21.6c2.7 0 5-.9 6.7-2.4l-3.4-2.6c-.9.6-2 1-3.3 1-2.6 0-4.8-1.7-5.6-4.1L3 16.1c1.7 3.3 5 5.5 9 5.5z" />
    </svg>
  );
}

export default function GoogleReviewsCarousel({ reviews = [], isDemoMode = true }) {
  const [visibleCount, setVisibleCount] = useState(3);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const updateCount = () => {
      if (window.innerWidth < 768) setVisibleCount(1);
      else if (window.innerWidth < 992) setVisibleCount(2);
      else setVisibleCount(3);
    };
    updateCount();
    window.addEventListener('resize', updateCount);
    return () => window.removeEventListener('resize', updateCount);
  }, []);

  const maxIndex = Math.max(0, reviews.length - visibleCount);

  useEffect(() => {
    if (index > maxIndex) setIndex(0);
  }, [maxIndex, index]);

  useEffect(() => {
    if (paused || reviews.length <= visibleCount) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 4500);
    return () => clearInterval(timer);
  }, [paused, maxIndex, reviews.length, visibleCount]);

  if (!reviews.length) return null;

  const prevSlide = () => setIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  const nextSlide = () => setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  const pageDots = Array.from({ length: maxIndex + 1 });

  return (
    <section className="reviews-section section-py">
      <div className="container">
        <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-3 mb-4">
          <div>
            <span className="hero-eyebrow mb-2">Google Reviews Showcase</span>
            <h2 className="section-heading text-white mb-2">Customer Feedback Experience</h2>
            <p className="mb-0 small" style={{ color: '#C5CCD6', maxWidth: '640px' }}>
              Designed for direct integration with our verified Google Business Profile reviews feed.
            </p>
          </div>

          <div className="d-flex align-items-center gap-2">
            <button type="button" className="carousel-arrow-btn" onClick={prevSlide} aria-label="Previous reviews">
              <FiChevronLeft size={20} />
            </button>
            <button type="button" className="carousel-arrow-btn" onClick={nextSlide} aria-label="Next reviews">
              <FiChevronRight size={20} />
            </button>
          </div>
        </div>

        {isDemoMode && (
          <div
            className="rounded-3 px-3 py-2 mb-4 d-inline-flex align-items-center gap-2 small"
            style={{
              backgroundColor: 'rgba(8, 123, 255, 0.14)',
              border: '1px solid rgba(8, 123, 255, 0.35)',
              color: '#BFDBFE'
            }}
          >
            <FiInfo className="flex-shrink-0" />
            <span>
              <strong>Sample Preview Cards:</strong> Representative template cards shown for layout demonstration until live Google Business Profile reviews are connected.
            </span>
          </div>
        )}

        <div
          className="overflow-hidden"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div
            className="d-flex"
            style={{
              transform: `translateX(-${index * (100 / visibleCount)}%)`,
              transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)'
            }}
          >
            {reviews.map((rev) => (
              <div
                key={rev._id}
                className="px-2 flex-shrink-0"
                style={{ width: `${100 / visibleCount}%` }}
              >
                <article className="google-review-card">
                  <div>
                    <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
                      <div className="d-flex align-items-center gap-3">
                        <div className="review-avatar" style={{ backgroundColor: rev.avatarColor || '#087BFF' }}>
                          {rev.initials}
                        </div>
                        <div>
                          <div className="fw-semibold text-white" style={{ fontSize: '0.95rem' }}>
                            {rev.authorName}
                          </div>
                          <div style={{ fontSize: '0.76rem', color: '#94A3B8' }}>
                            {rev.reviewDateLabel}
                          </div>
                        </div>
                      </div>
                      <GoogleLogoBadge />
                    </div>

                    <div className="d-flex gap-1 mb-3" aria-label={`${rev.rating} out of 5 stars`}>
                      {Array.from({ length: rev.rating || 5 }).map((_, i) => (
                        <FaStar key={i} color="#FACC15" size={16} />
                      ))}
                    </div>

                    <p className="mb-0" style={{ color: '#E2E8F0', fontSize: '0.92rem', lineHeight: 1.6 }}>
                      “{rev.text}”
                    </p>
                  </div>

                  <div className="pt-3 mt-3 border-top d-flex align-items-center justify-content-between" style={{ borderColor: '#232D3F' }}>
                    <span style={{ fontSize: '0.72rem', color: '#94A3B8' }}>
                      {rev.isDemo ? 'Demo Layout Preview' : 'Verified Google Review'}
                    </span>
                    <span className="badge" style={{ backgroundColor: 'rgba(8,123,255,0.16)', color: '#93C5FD' }}>
                      5.0 Rating
                    </span>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        <div className="d-flex justify-content-center gap-2 mt-4">
          {pageDots.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show review slide ${i + 1}`}
              style={{
                width: i === index ? '28px' : '10px',
                height: '10px',
                borderRadius: '999px',
                border: 'none',
                backgroundColor: i === index ? '#087BFF' : 'rgba(197, 204, 214, 0.35)',
                transition: 'all 0.25s ease',
                cursor: 'pointer'
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
