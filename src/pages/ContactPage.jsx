import { useState } from 'react';
import { FiMail, FiMapPin, FiPhone, FiSend } from 'react-icons/fi';
import { FaInstagram, FaLinkedinIn, FaWhatsapp, FaYoutube } from 'react-icons/fa';
import api from '../api/client';
import SeoHead from '../components/SeoHead';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ ok: '', err: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback({ ok: '', err: '' });
    try {
      const res = await api.post('/enquiries', { type: 'contact', ...form });
      setFeedback({ ok: res.data.message || 'Message received! Our Coimbatore team will reply shortly.', err: '' });
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err) {
      setFeedback({ ok: '', err: err.response?.data?.message || 'Unable to submit message. Please check fields.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SeoHead
        title="Contact INSOMATE — Sales, Support & Academy Desk"
        description="Reach INSOMATE in Coimbatore for enterprise laptop orders, bulk desktop quotes, warranty support, or Digital Academy student admissions."
        canonicalPath="/contact"
      />

      <section className="py-5 text-white" style={{ background: 'linear-gradient(135deg, #071426 0%, #0B1930 100%)' }}>
        <div className="container">
          <h1 className="section-heading text-white mb-2">Contact INSOMATE</h1>
          <p className="mb-0 small" style={{ color: '#C5CCD6' }}>
            Hardware procurement, warranty support, or Digital Academy student admissions—our team is ready to assist.
          </p>
        </div>
      </section>

      <section className="section-py">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-5">
              <div className="bg-white rounded-4 border p-4 h-100 d-flex flex-column justify-content-between">
                <div>
                  <h2 className="h4 fw-bold mb-3">Direct Channels</h2>
                  <div className="d-flex flex-column gap-3 mb-4">
                    <div className="d-flex align-items-start gap-3">
                      <div className="trust-icon-box"><FiMapPin /></div>
                      <div>
                        <div className="fw-bold small">Operations &amp; Academy Desk</div>
                        <div className="small text-muted">Coimbatore - 641 001, Tamil Nadu, India</div>
                      </div>
                    </div>
                    <div className="d-flex align-items-start gap-3">
                      <div className="trust-icon-box"><FiPhone /></div>
                      <div>
                        <div className="fw-bold small">Phone Support</div>
                        <a href="tel:+919876543210" className="small text-decoration-none">+91 98765 43210</a>
                      </div>
                    </div>
                    <div className="d-flex align-items-start gap-3">
                      <div className="trust-icon-box"><FiMail /></div>
                      <div>
                        <div className="fw-bold small">Email</div>
                        <a href="mailto:support@insomate.com" className="small text-decoration-none">support@insomate.com</a>
                      </div>
                    </div>
                  </div>

                  <a
                    href="https://wa.me/919876543210?text=Hello%20INSOMATE%2C%20I%20would%20like%20assistance."
                    target="_blank"
                    rel="noreferrer"
                    className="btn w-100 mb-4 d-flex align-items-center justify-content-center gap-2 text-white fw-semibold"
                    style={{ backgroundColor: '#16A34A', borderRadius: '10px', padding: '12px' }}
                  >
                    <FaWhatsapp size={18} /> Chat on WhatsApp
                  </a>
                </div>

                <div>
                  <div className="small fw-bold mb-2">Connect With Us</div>
                  <div className="d-flex gap-2">
                    <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" className="btn btn-outline-secondary btn-sm"><FaLinkedinIn /></a>
                    <a href="https://www.instagram.com" target="_blank" rel="noreferrer" className="btn btn-outline-secondary btn-sm"><FaInstagram /></a>
                    <a href="https://www.youtube.com" target="_blank" rel="noreferrer" className="btn btn-outline-secondary btn-sm"><FaYoutube /></a>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-7">
              <div className="bg-white rounded-4 border p-4 p-md-5">
                <h2 className="h4 fw-bold mb-3">Send Us a Message</h2>
                {feedback.ok && <div className="alert alert-success">{feedback.ok}</div>}
                {feedback.err && <div className="alert alert-danger">{feedback.err}</div>}
                <form onSubmit={handleSubmit} className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold">Full Name *</label>
                    <input type="text" required className="form-control" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold">Email Address *</label>
                    <input type="email" required className="form-control" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold">Phone Number</label>
                    <input type="tel" className="form-control" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold">Subject *</label>
                    <input type="text" required className="form-control" placeholder="Bulk quote, laptop query, warranty..." value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
                  </div>
                  <div className="col-12">
                    <label className="form-label small fw-semibold">Message *</label>
                    <textarea rows="4" required className="form-control" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                  </div>
                  <div className="col-12">
                    <button type="submit" disabled={submitting} className="btn-insomate-primary">
                      <FiSend /> {submitting ? 'Sending...' : 'Send Message'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-4 overflow-hidden border bg-white">
            <iframe
              title="INSOMATE Coimbatore Location Map"
              src="https://www.google.com/maps?q=Coimbatore,Tamil+Nadu,India&output=embed"
              width="100%"
              height="320"
              style={{ border: 0 }}
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </>
  );
}
