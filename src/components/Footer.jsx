import { Link } from 'react-router-dom';
import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { FaInstagram, FaLinkedinIn, FaWhatsapp, FaYoutube } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="insomate-footer pt-5 pb-4">
      <div className="container">
        <div className="row g-4 pb-4 border-bottom" style={{ borderColor: 'rgba(197, 204, 214, 0.14)' }}>
          <div className="col-lg-4">
            <Link to="/" className="d-inline-block mb-3">
              <img
                src="/assets/brand/insomate-logo-dark-card.webp"
                alt="INSOMATE — Laptops That Create Opportunities"
                style={{ height: '92px', width: 'auto', borderRadius: '12px', border: '1px solid rgba(8,123,255,0.28)' }}
              />
            </Link>
            <p className="small mb-3" style={{ color: '#C5CCD6', maxWidth: '340px' }}>
              International business laptop sourcing with multi-stage hardware verification, paired with career-ready SEO &amp; Digital Marketing training for college students.
            </p>
            <div className="d-flex gap-2">
              <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className="nav-icon-btn" aria-label="INSOMATE WhatsApp">
                <FaWhatsapp size={16} />
              </a>
              <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" className="nav-icon-btn" aria-label="INSOMATE LinkedIn">
                <FaLinkedinIn size={16} />
              </a>
              <a href="https://www.instagram.com" target="_blank" rel="noreferrer" className="nav-icon-btn" aria-label="INSOMATE Instagram">
                <FaInstagram size={16} />
              </a>
              <a href="https://www.youtube.com" target="_blank" rel="noreferrer" className="nav-icon-btn" aria-label="INSOMATE YouTube">
                <FaYoutube size={16} />
              </a>
            </div>
          </div>

          <div className="col-6 col-md-4 col-lg-2">
            <h6 className="text-white fw-bold mb-3">Laptops</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li><Link to="/laptops">All Laptops</Link></li>
              <li><Link to="/laptops?category=Business+Laptops">Business Laptops</Link></li>
              <li><Link to="/laptops?category=Student+Laptops">Student Laptops</Link></li>
              <li><Link to="/laptops?category=Professional+Laptops">Professional Laptops</Link></li>
              <li><Link to="/laptops?bestDeal=true">Best Deals</Link></li>
            </ul>
          </div>

          <div className="col-6 col-md-4 col-lg-2">
            <h6 className="text-white fw-bold mb-3">Categories</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li><Link to="/laptops?brand=HP">HP EliteBook</Link></li>
              <li><Link to="/laptops?brand=Dell">Dell Latitude</Link></li>
              <li><Link to="/laptops?brand=Desktop+Computers">Desktop Computers</Link></li>
              <li><Link to="/laptops?brand=Lenovo">Lenovo</Link></li>
              <li><Link to="/compare">Compare Devices</Link></li>
            </ul>
          </div>

          <div className="col-6 col-md-4 col-lg-2">
            <h6 className="text-white fw-bold mb-3">Academy &amp; Info</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li><Link to="/academy/seo-training">SEO Training</Link></li>
              <li><Link to="/academy/digital-marketing">Digital Marketing</Link></li>
              <li><Link to="/about">About INSOMATE</Link></li>
              <li><Link to="/about#process">Inspection Process</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          <div className="col-6 col-lg-2">
            <h6 className="text-white fw-bold mb-3">Support</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li className="d-flex align-items-start gap-2">
                <FiMapPin className="mt-1 flex-shrink-0 text-primary" />
                <span>Coimbatore - 641 001, Tamil Nadu, India</span>
              </li>
              <li className="d-flex align-items-center gap-2">
                <FiPhone className="flex-shrink-0 text-primary" />
                <a href="tel:+919876543210">+91 98765 43210</a>
              </li>
              <li className="d-flex align-items-center gap-2">
                <FiMail className="flex-shrink-0 text-primary" />
                <a href="mailto:support@insomate.com">support@insomate.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="d-flex flex-column flex-md-row align-items-center justify-content-between pt-3 gap-2 small" style={{ color: '#94A3B8' }}>
          <span>© {new Date().getFullYear()} INSOMATE. All rights reserved.</span>
          <span>GROWTH • SUCCESS • RESULTS — Transparent Hardware Grading &amp; Career Education</span>
        </div>
      </div>
    </footer>
  );
}
