import { useEffect, useState } from 'react';
import { FiArrowUp } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 300);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="floating-actions-stack" aria-label="Quick Floating Actions">
      <button
        type="button"
        onClick={scrollToTop}
        className={`floating-back-to-top ${showTop ? 'visible' : ''}`}
        title="Back to Top"
        aria-label="Back to Top"
        aria-hidden={!showTop}
        tabIndex={showTop ? 0 : -1}
      >
        <FiArrowUp size={20} />
      </button>

      <a
        href="https://wa.me/918438952633"
        target="_blank"
        rel="noopener noreferrer"
        className="floating-whatsapp-btn"
        aria-label="Chat with us on WhatsApp"
        title="Chat with us on WhatsApp"
      >
        <FaWhatsapp size={26} />
      </a>
    </div>
  );
}
