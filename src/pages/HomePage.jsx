import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiArrowRight,
  FiAward,
  FiBookOpen,
  FiBox,
  FiCheckCircle,
  FiChevronDown,
  FiCpu,
  FiGlobe,
  FiHeadphones,
  FiLayers,
  FiMail,
  FiShield,
  FiTruck
} from 'react-icons/fi';
import api from '../api/client';
import SeoHead from '../components/SeoHead';
import ProductCard from '../components/ProductCard';
import ProductSkeleton from '../components/ProductSkeleton';
import QuickViewModal from '../components/QuickViewModal';
import GoogleReviewsCarousel from '../components/GoogleReviewsCarousel';
import OptimizedImage from '../components/OptimizedImage';

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'International Sourcing',
    desc: 'Direct procurement from vetted global corporate refresh fleets with verified ownership history.',
    icon: <FiGlobe />
  },
  {
    step: '02',
    title: 'Product Inspection',
    desc: 'Detailed visual assessment of chassis, hinges, palmrest, display panel, and port integrity.',
    icon: <FiLayers />
  },
  {
    step: '03',
    title: 'Hardware Testing',
    desc: 'Automated thermal stress, NVMe SMART health, battery retention, keyboard, and Wi-Fi diagnostics.',
    icon: <FiCpu />
  },
  {
    step: '04',
    title: 'Condition Grading',
    desc: 'Honest Grade A+ / Grade A grading with transparent notes so you know exactly what arrives.',
    icon: <FiAward />
  },
  {
    step: '05',
    title: 'Secure Packaging',
    desc: 'Anti-static sleeves and shock-absorbent multi-layer cartons sealed for pan-India transit safety.',
    icon: <FiBox />
  },
  {
    step: '06',
    title: 'Customer Delivery',
    desc: 'Tracked dispatch from Coimbatore with GST invoice, warranty documentation, and support.',
    icon: <FiTruck />
  }
];

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [reviewsData, setReviewsData] = useState({ reviews: [], isDemoMode: true });
  const [siteContent, setSiteContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterState, setNewsletterState] = useState({ loading: false, msg: '', err: '' });

  useEffect(() => {
    let mounted = true;
    Promise.all([
      api.get('/products?limit=12'),
      api.get('/categories'),
      api.get('/reviews'),
      api.get('/content')
    ])
      .then(([prodRes, catRes, revRes, contRes]) => {
        if (!mounted) return;
        setProducts(prodRes.data.products || []);
        setCategories(catRes.data.categories || []);
        setReviewsData(revRes.data || { reviews: [], isDemoMode: true });
        setSiteContent(contRes.data.content || null);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const featuredProducts = products.filter((p) => p.featured).slice(0, 4);
  const bestDeals = products.filter((p) => p.bestDeal).slice(0, 4);
  const collectionProducts = products.slice(0, 8);

  const handleNewsletter = async (e) => {
    e.preventDefault();
    setNewsletterState({ loading: true, msg: '', err: '' });
    try {
      const res = await api.post('/content/newsletter', { email: newsletterEmail });
      setNewsletterState({ loading: false, msg: res.data.message, err: '' });
      setNewsletterEmail('');
    } catch (error) {
      setNewsletterState({
        loading: false,
        msg: '',
        err: error.response?.data?.message || 'Unable to subscribe right now.'
      });
    }
  };

  const hero = siteContent?.hero || {
    eyebrow: 'INTERNATIONALLY SOURCED • MULTI-STAGE INSPECTED',
    headline: 'Enterprise Laptops Engineered for Growth & Performance',
    subheadline:
      'Discover internationally sourced Dell Latitude, HP EliteBook, and compact OptiPlex workstations—rigorously hardware-tested, transparently graded, and backed by warranty.',
    primaryCtaText: 'Explore Laptops',
    secondaryCtaText: 'Shop Now'
  };

  const faqs = siteContent?.faq || [];

  return (
    <>
      <SeoHead
        title="Internationally Sourced Enterprise Laptops & Digital Academy"
        description="Shop internationally sourced, hardware-tested Dell Latitude, HP EliteBook, and Dell OptiPlex systems with transparent grading and warranty. Explore INSOMATE Digital Academy for college students."
        canonicalPath="/"
      />

      {/* 1. HERO SECTION (Focused on Premium Laptop E-Commerce Brand) */}
      <section className="hero-navy-section">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <span className="hero-eyebrow mb-3">{hero.eyebrow}</span>
              <h1 className="hero-heading text-white mb-3">{hero.headline}</h1>
              <p className="mb-4" style={{ color: '#C5CCD6', fontSize: '1.06rem', maxWidth: '560px' }}>
                {hero.subheadline}
              </p>

              <div className="d-flex flex-wrap gap-3 mb-4">
                <Link to="/laptops" className="btn-insomate-primary">
                  {hero.primaryCtaText} <FiArrowRight />
                </Link>
                <Link to="/laptops?bestDeal=true" className="btn-insomate-outline">
                  {hero.secondaryCtaText}
                </Link>
              </div>

              <div className="d-flex flex-wrap gap-4 pt-2 small" style={{ color: '#94A3B8' }}>
                <span className="d-inline-flex align-items-center gap-2">
                  <FiCheckCircle color="#087BFF" /> 6-Month Hardware Warranty
                </span>
                <span className="d-inline-flex align-items-center gap-2">
                  <FiCheckCircle color="#087BFF" /> Transparent Grade A+ / A
                </span>
                <span className="d-inline-flex align-items-center gap-2">
                  <FiCheckCircle color="#087BFF" /> GST Invoice Included
                </span>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="hero-photo-frame">
                <img
                  src="/assets/products/hp-elitebook-open-front-1440w.webp"
                  alt="HP EliteBook internationally sourced enterprise laptop inspected by INSOMATE"
                  className="hero-photo-img"
                />
                <div className="hero-floating-badge">
                  <div>
                    <div className="fw-bold text-white" style={{ fontSize: '0.92rem' }}>
                      Verified Corporate Fleet Inventory
                    </div>
                    <div className="small" style={{ color: '#C5CCD6' }}>
                      HP EliteBook • Dell Latitude 7410 &amp; 5290 • OptiPlex Micro
                    </div>
                  </div>
                  <Link
                    to="/laptops"
                    className="btn btn-sm text-white flex-shrink-0"
                    style={{ backgroundColor: '#087BFF', borderRadius: '8px', fontWeight: 600 }}
                  >
                    View Stock
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST STRIP */}
      <section className="trust-strip" aria-label="INSOMATE Quality Guarantees">
        <div className="container">
          <div className="row g-4">
            <div className="col-sm-6 col-lg-3">
              <div className="trust-item">
                <div className="trust-icon-box"><FiCheckCircle /></div>
                <div>
                  <div className="fw-bold small">Quality Inspected Devices</div>
                  <div className="small text-muted">Multi-point thermal &amp; I/O testing</div>
                </div>
              </div>
            </div>
            <div className="col-sm-6 col-lg-3">
              <div className="trust-item">
                <div className="trust-icon-box"><FiAward /></div>
                <div>
                  <div className="fw-bold small">Transparent Grading</div>
                  <div className="small text-muted">Verified Grade A+ &amp; A reports</div>
                </div>
              </div>
            </div>
            <div className="col-sm-6 col-lg-3">
              <div className="trust-item">
                <div className="trust-icon-box"><FiShield /></div>
                <div>
                  <div className="fw-bold small">Secure Shopping</div>
                  <div className="small text-muted">GST billing &amp; 6-month warranty</div>
                </div>
              </div>
            </div>
            <div className="col-sm-6 col-lg-3">
              <div className="trust-item">
                <div className="trust-icon-box"><FiHeadphones /></div>
                <div>
                  <div className="fw-bold small">Customer Support</div>
                  <div className="small text-muted">Coimbatore technical helpdesk</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SHOP BY CATEGORY */}
      <section className="section-py">
        <div className="container">
          <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between mb-4 gap-2">
            <div>
              <span className="text-uppercase fw-bold small" style={{ color: '#087BFF', letterSpacing: '0.08em' }}>
                Hardware Divisions
              </span>
              <h2 className="section-heading mb-1">Shop by Category</h2>
              <p className="text-muted mb-0">Explore internationally sourced business laptops and enterprise mini desktops.</p>
            </div>
            <Link to="/categories" className="btn-insomate-dark-outline">
              All Categories <FiArrowRight />
            </Link>
          </div>

          <div className="row g-3 g-md-4">
            {categories.map((cat) => (
              <div key={cat._id || cat.slug} className="col-6 col-md-4 col-lg-2">
                <Link
                  to={`/laptops?brand=${encodeURIComponent(cat.name)}`}
                  className="category-card text-center align-items-center justify-content-between"
                >
                  <div className="w-100">
                    <div
                      className="rounded-3 overflow-hidden mb-3 d-flex align-items-center justify-content-center"
                      style={{ height: '110px', backgroundColor: '#EEF2F7' }}
                    >
                      {cat.image ? (
                        <img
                          src={cat.image}
                          alt={`${cat.name} systems at INSOMATE`}
                          loading="lazy"
                          className="w-100 h-100 object-fit-cover"
                        />
                      ) : (
                        <div
                          className="w-100 h-100 d-flex flex-column align-items-center justify-content-center"
                          style={{
                            background: 'linear-gradient(135deg, #071426 0%, #0B1930 100%)',
                            border: '1px solid rgba(8, 123, 255, 0.32)'
                          }}
                        >
                          <span className="font-heading fw-bold fs-5 text-white">{cat.name}</span>
                          <span style={{ fontSize: '0.68rem', color: '#93C5FD', letterSpacing: '0.06em' }}>
                            INCOMING QA
                          </span>
                        </div>
                      )}
                    </div>
                    <h3 className="h6 fw-bold mb-1">{cat.name}</h3>
                  </div>
                  <span
                    className="badge rounded-pill mt-2"
                    style={{
                      backgroundColor: cat.productCount > 0 ? 'rgba(8,123,255,0.12)' : '#F1F5F9',
                      color: cat.productCount > 0 ? '#087BFF' : '#64748B'
                    }}
                  >
                    {cat.productCount > 0 ? `${cat.productCount} Models` : cat.badge || 'Incoming'}
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED PRODUCTS */}
      <section className="section-py bg-white border-top border-bottom">
        <div className="container">
          <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between mb-4 gap-2">
            <div>
              <span className="text-uppercase fw-bold small" style={{ color: '#087BFF', letterSpacing: '0.08em' }}>
                Ready to Ship
              </span>
              <h2 className="section-heading mb-1">Featured Systems</h2>
              <p className="text-muted mb-0">Photographed directly from our inspected inventory—never stock-art placeholders.</p>
            </div>
            <Link to="/laptops" className="btn-insomate-dark-outline">
              Browse Full Catalog <FiArrowRight />
            </Link>
          </div>

          {loading ? (
            <ProductSkeleton count={4} />
          ) : (
            <div className="row g-3 g-md-4">
              {featuredProducts.map((product) => (
                <div key={product._id} className="col-12 col-sm-6 col-md-4 col-xl-3">
                  <ProductCard product={product} onQuickView={setQuickViewProduct} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 5. WHY CHOOSE INSOMATE + 6-STAGE PROCESS */}
      <section className="section-py" style={{ backgroundColor: '#F5F7FA' }}>
        <div className="container">
          <div className="row align-items-center g-4 mb-5">
            <div className="col-lg-6">
              <span className="text-uppercase fw-bold small" style={{ color: '#087BFF', letterSpacing: '0.08em' }}>
                Why Choose INSOMATE
              </span>
              <h2 className="section-heading mb-3">
                International Corporate Sourcing Meets Engineering-Grade QA
              </h2>
              <p className="text-muted mb-3">
                Unlike unverified marketplace resellers, INSOMATE procures enterprise-tier HP EliteBook, Dell Latitude, and Dell OptiPlex fleets engineered for multi-year corporate durability.
              </p>
              <p className="text-muted mb-4">
                Every unit is photographed in-house, benchmarked under load, and paired with transparent condition grades and battery health telemetry before shipping.
              </p>
              <Link to="/about#quality" className="btn-insomate-primary">
                Inspect Our Quality Standards <FiArrowRight />
              </Link>
            </div>
            <div className="col-lg-6">
              <div className="row g-3">
                <div className="col-6">
                  <div className="rounded-4 overflow-hidden shadow-sm" style={{ aspectRatio: '3 / 4' }}>
                    <OptimizedImage
                      image={{ url: '/assets/products/dell-latitude-7410-stack-960w.webp' }}
                      alt="Dell Latitude 7410 inspected batch inventory"
                    />
                  </div>
                </div>
                <div className="col-6">
                  <div className="rounded-4 overflow-hidden shadow-sm" style={{ aspectRatio: '3 / 4' }}>
                    <OptimizedImage
                      image={{ url: '/assets/products/dell-latitude-7410-ports-960w.webp' }}
                      alt="Dell Latitude 7410 side I/O Thunderbolt and HDMI inspection"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mb-4 pt-2">
            <h3 className="section-heading mb-2">Our 6-Stage Hardware Verification Process</h3>
            <p className="text-muted mx-auto" style={{ maxWidth: '620px' }}>
              From global enterprise procurement to your desk, every INSOMATE device clears six documented checkpoints.
            </p>
          </div>

          <div className="row g-3 g-md-4">
            {PROCESS_STEPS.map((st) => (
              <div key={st.step} className="col-md-6 col-lg-4">
                <div className="bg-white rounded-4 p-4 border h-100">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div className="trust-icon-box">{st.icon}</div>
                    <span className="font-heading fw-bold fs-4" style={{ color: 'rgba(8,123,255,0.28)' }}>
                      {st.step}
                    </span>
                  </div>
                  <h4 className="h5 fw-bold mb-2">{st.title}</h4>
                  <p className="small text-muted mb-0">{st.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BEST DEALS SECTION */}
      <section className="section-py bg-white border-top">
        <div className="container">
          <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between mb-4 gap-2">
            <div>
              <span className="text-uppercase fw-bold small" style={{ color: '#087BFF', letterSpacing: '0.08em' }}>
                High-Value Picks
              </span>
              <h2 className="section-heading mb-1">Best Deals This Week</h2>
              <p className="text-muted mb-0">High-demand business laptops and compact desktops at aggressive fleet pricing.</p>
            </div>
            <Link to="/laptops?bestDeal=true" className="btn-insomate-dark-outline">
              See All Deals <FiArrowRight />
            </Link>
          </div>

          {loading ? (
            <ProductSkeleton count={4} />
          ) : (
            <div className="row g-3 g-md-4">
              {bestDeals.map((product) => (
                <div key={product._id} className="col-12 col-sm-6 col-md-4 col-xl-3">
                  <ProductCard product={product} onQuickView={setQuickViewProduct} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 7. FEATURED COLLECTION SECTION (Full 8-Unit Inventory Showcase) */}
      <section className="section-py" style={{ backgroundColor: '#F5F7FA' }}>
        <div className="container">
          <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between mb-4 gap-2">
            <div>
              <span className="text-uppercase fw-bold small" style={{ color: '#087BFF', letterSpacing: '0.08em' }}>
                Complete Lineup
              </span>
              <h2 className="section-heading mb-1">Featured Collection</h2>
              <p className="text-muted mb-0">Compare configurations across HP EliteBook, Dell Latitude, and Dell OptiPlex systems.</p>
            </div>
            <Link to="/compare" className="btn-insomate-dark-outline">
              Compare Up to 3 Laptops
            </Link>
          </div>

          {loading ? (
            <ProductSkeleton count={4} />
          ) : (
            <div className="row g-3 g-md-4">
              {collectionProducts.map((product) => (
                <div key={product._id} className="col-12 col-sm-6 col-md-4 col-xl-3">
                  <ProductCard product={product} onQuickView={setQuickViewProduct} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 8. GOOGLE CUSTOMER REVIEWS CAROUSEL */}
      <GoogleReviewsCarousel reviews={reviewsData.reviews} isDemoMode={reviewsData.isDemoMode} />

      {/* 9. DIGITAL ACADEMY DIVISION SPOTLIGHT (Secondary Division Introduction) */}
      <section className="section-py bg-white">
        <div className="container">
          <div
            className="rounded-4 p-4 p-lg-5 text-white overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #071426 0%, #0B1930 70%, #0E2954 100%)',
              border: '1px solid rgba(8, 123, 255, 0.35)'
            }}
          >
            <div className="row align-items-center g-4">
              <div className="col-lg-7">
                <span className="hero-eyebrow mb-3">
                  <FiBookOpen /> INSOMATE Digital Academy
                </span>
                <h2 className="section-heading text-white mb-3">
                  Career-Focused SEO &amp; Digital Marketing Training for College Students
                </h2>
                <p className="mb-4" style={{ color: '#C5CCD6' }}>
                  Alongside enterprise hardware, INSOMATE operates a dedicated Digital Academy preparing college students with practical skills in Technical SEO, Google Search Console, GA4, Meta Ads, Google Ads, and live campaign analytics.
                </p>
                <div className="d-flex flex-wrap gap-3">
                  <Link to="/academy" className="btn-insomate-primary">
                    Explore Digital Academy <FiArrowRight />
                  </Link>
                  <Link to="/academy#enquiry" className="btn-insomate-outline">
                    Student Enquiry
                  </Link>
                </div>
              </div>
              <div className="col-lg-5">
                <div className="row g-3">
                  <div className="col-6">
                    <div className="p-3 rounded-3 h-100" style={{ backgroundColor: 'rgba(255,255,255,0.06)', border: '1px solid rgba(8,123,255,0.28)' }}>
                      <div className="fw-bold text-white mb-1">SEO Training</div>
                      <div className="small" style={{ color: '#C5CCD6' }}>Keyword Research, On-Page, Technical SEO, GSC &amp; Auditing</div>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="p-3 rounded-3 h-100" style={{ backgroundColor: 'rgba(255,255,255,0.06)', border: '1px solid rgba(8,123,255,0.28)' }}>
                      <div className="fw-bold text-white mb-1">Digital Marketing</div>
                      <div className="small" style={{ color: '#C5CCD6' }}>Google Ads, Meta Ads, Social, Content &amp; Analytics</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FAQ SECTION */}
      <section className="section-py" style={{ backgroundColor: '#F5F7FA' }}>
        <div className="container" style={{ maxWidth: '880px' }}>
          <div className="text-center mb-4">
            <span className="text-uppercase fw-bold small" style={{ color: '#087BFF', letterSpacing: '0.08em' }}>
              Clear Answers
            </span>
            <h2 className="section-heading mb-1">Frequently Asked Questions</h2>
          </div>

          <div className="d-flex flex-column gap-3">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="bg-white rounded-4 border overflow-hidden">
                  <button
                    type="button"
                    className="w-100 p-4 bg-transparent border-0 d-flex align-items-center justify-content-between text-start fw-bold"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                  >
                    <span style={{ color: '#182230' }}>{item.q}</span>
                    <FiChevronDown
                      size={18}
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'none',
                        transition: 'transform 0.2s ease',
                        color: '#087BFF'
                      }}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 small" style={{ color: '#667085' }}>
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 11. NEWSLETTER */}
      <section className="section-py bg-white border-top">
        <div className="container" style={{ maxWidth: '760px' }}>
          <div className="text-center">
            <div className="trust-icon-box mx-auto mb-3"><FiMail /></div>
            <h2 className="section-heading mb-2">Stay Updated on Incoming Fleet Arrivals</h2>
            <p className="text-muted mb-4">
              Receive stock alerts for new Dell, HP, and Lenovo corporate shipments plus Digital Academy batch schedules.
            </p>
            <form onSubmit={handleNewsletter} className="d-flex flex-column flex-sm-row gap-2 justify-content-center">
              <input
                type="email"
                required
                className="form-control form-control-lg"
                style={{ maxWidth: '380px' }}
                placeholder="Enter your email address"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
              />
              <button type="submit" disabled={newsletterState.loading} className="btn-insomate-primary">
                {newsletterState.loading ? 'Subscribing...' : 'Subscribe'}
              </button>
            </form>
            {newsletterState.msg && <div className="alert alert-success mt-3 py-2 small">{newsletterState.msg}</div>}
            {newsletterState.err && <div className="alert alert-danger mt-3 py-2 small">{newsletterState.err}</div>}
          </div>
        </div>
      </section>

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </>
  );
}
