import { Link } from 'react-router-dom';
import { FiAward, FiBookOpen, FiCheckCircle, FiCpu, FiGlobe, FiLayers, FiMonitor, FiShield, FiTarget } from 'react-icons/fi';
import SeoHead from '../components/SeoHead';
import OptimizedImage from '../components/OptimizedImage';

export default function AboutPage() {
  return (
    <>
      <SeoHead
        title="About INSOMATE — International Sourcing & Quality Assurance"
        description="Learn how INSOMATE procures, inspects, and grades enterprise laptops and desktops while empowering college students through our Digital Academy."
        canonicalPath="/about"
      />

      <section className="hero-navy-section" style={{ padding: '64px 0' }}>
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-lg-7">
              <span className="hero-eyebrow mb-3">GROWTH • SUCCESS • RESULTS</span>
              <h1 className="hero-heading text-white mb-3">
                Built on Verified Hardware &amp; Practical Career Skills
              </h1>
              <p className="mb-0" style={{ color: '#C5CCD6', maxWidth: '640px' }}>
                INSOMATE is a Coimbatore-based technology enterprise operating two focused divisions: Internationally Sourced Business Laptops &amp; Desktops, and a practical SEO &amp; Digital Marketing Academy for college students.
              </p>
            </div>
            <div className="col-lg-5 text-lg-end">
              <img
                src="/assets/brand/insomate-logo-dark-card.webp"
                alt="INSOMATE Brand Identity"
                className="img-fluid rounded-4 border"
                style={{ maxHeight: '220px', borderColor: 'rgba(8,123,255,0.4)' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Story, Vision, Mission */}
      <section id="story" className="section-py bg-white">
        <div className="container">
          <div className="row g-4 align-items-center mb-5">
            <div className="col-lg-6">
              <span className="text-uppercase fw-bold small" style={{ color: '#087BFF' }}>Our Story</span>
              <h2 className="section-heading mb-3">Laptops That Create Opportunities</h2>
              <p className="text-muted mb-3">
                Students, freelancers, startups, and growing offices often face a difficult choice between fragile low-budget plastic laptops and overpriced brand-new retail machines.
              </p>
              <p className="text-muted mb-0">
                INSOMATE bridges that gap by importing enterprise-grade corporate fleet hardware—such as Dell Latitude, HP EliteBook, and Dell OptiPlex systems—subjecting every unit to transparent multi-stage inspection, and pairing dependable computing access with career-focused digital skills training.
              </p>
            </div>
            <div className="col-lg-6">
              <div className="row g-3">
                <div className="col-md-6">
                  <div className="p-4 rounded-4 h-100 border" style={{ backgroundColor: '#F5F7FA' }}>
                    <div className="trust-icon-box mb-3"><FiTarget /></div>
                    <h3 className="h5 fw-bold mb-2">Our Vision</h3>
                    <p className="small text-muted mb-0">
                      To become a trusted benchmark for transparently graded enterprise computing hardware and measurable digital marketing education.
                    </p>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="p-4 rounded-4 h-100 border" style={{ backgroundColor: '#F5F7FA' }}>
                    <div className="trust-icon-box mb-3"><FiShield /></div>
                    <h3 className="h5 fw-bold mb-2">Our Mission</h3>
                    <p className="small text-muted mb-0">
                      Deliver thoroughly tested laptops with honest condition reporting, GST accountability, and hands-on training that helps students launch careers.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Two Divisions */}
          <div className="row g-4">
            <div className="col-lg-6">
              <div className="rounded-4 border p-4 p-md-5 h-100">
                <div className="trust-icon-box mb-3"><FiMonitor /></div>
                <h3 className="h4 fw-bold mb-2">Division 1: Internationally Sourced Laptop Sales</h3>
                <p className="small text-muted mb-3">
                  We procure corporate-grade Dell Latitude, HP EliteBook, and OptiPlex Micro/SFF systems from international commercial fleets—built with magnesium, aluminum, and carbon-fiber materials designed for longevity.
                </p>
                <Link to="/laptops" className="btn-insomate-primary">Explore Hardware Catalog</Link>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="rounded-4 border p-4 p-md-5 h-100">
                <div className="trust-icon-box mb-3"><FiBookOpen /></div>
                <h3 className="h4 fw-bold mb-2">Division 2: INSOMATE Digital Academy</h3>
                <p className="small text-muted mb-3">
                  Practical SEO and Digital Marketing workshops crafted for college students—covering Keyword Research, Technical SEO, Search Console, GA4, Google Ads, Meta Ads, and live campaign analytics.
                </p>
                <Link to="/academy" className="btn-insomate-dark-outline">Explore Academy Programs</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quality & Inspection Process */}
      <section id="quality" className="section-py" style={{ backgroundColor: '#F5F7FA' }}>
        <div className="container">
          <div className="row g-4 align-items-center mb-5">
            <div className="col-lg-6">
              <span className="text-uppercase fw-bold small" style={{ color: '#087BFF' }}>Quality Assurance</span>
              <h2 className="section-heading mb-3">International Sourcing &amp; Hardware Inspection</h2>
              <p className="text-muted mb-3">
                Every incoming batch is checked physically and diagnostically before listing. We document exact chassis condition, verify SSD SMART health, inspect Thunderbolt/HDMI/USB ports, and benchmark thermal load.
              </p>
              <ul className="list-unstyled d-flex flex-column gap-2 small">
                <li className="d-flex align-items-center gap-2"><FiCheckCircle color="#087BFF" /> Clean BIOS &amp; licensed Windows Pro readiness</li>
                <li className="d-flex align-items-center gap-2"><FiCheckCircle color="#087BFF" /> Battery health verification (85%+ to 90%+ retained capacity)</li>
                <li className="d-flex align-items-center gap-2"><FiCheckCircle color="#087BFF" /> Unaltered in-house photographs of actual fleet models</li>
              </ul>
            </div>
            <div className="col-lg-6">
              <div className="row g-3">
                <div className="col-6">
                  <div className="rounded-4 overflow-hidden border" style={{ aspectRatio: '3 / 4' }}>
                    <OptimizedImage image={{ url: '/assets/products/hp-elitebook-chassis-hinge-960w.webp' }} alt="HP EliteBook chassis inspection" />
                  </div>
                </div>
                <div className="col-6">
                  <div className="rounded-4 overflow-hidden border" style={{ aspectRatio: '3 / 4' }}>
                    <OptimizedImage image={{ url: '/assets/products/dell-optiplex-9020-micro-ports-960w.webp' }} alt="Dell OptiPlex port verification" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div id="process" className="row g-3">
            {[
              { n: '1', t: 'International Sourcing', d: 'Vetted corporate refresh fleets', i: <FiGlobe /> },
              { n: '2', t: 'Product Inspection', d: 'Chassis, hinge, screen & I/O review', i: <FiLayers /> },
              { n: '3', t: 'Hardware Testing', d: 'Thermal, RAM, SSD & battery benchmarks', i: <FiCpu /> },
              { n: '4', t: 'Condition Grading', d: 'Transparent Grade A+ / Grade A labeling', i: <FiAward /> }
            ].map((s) => (
              <div key={s.n} className="col-sm-6 col-lg-3">
                <div className="bg-white rounded-4 border p-4 h-100">
                  <div className="trust-icon-box mb-3">{s.i}</div>
                  <h4 className="h6 fw-bold mb-1">{s.n}. {s.t}</h4>
                  <p className="small text-muted mb-0">{s.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
