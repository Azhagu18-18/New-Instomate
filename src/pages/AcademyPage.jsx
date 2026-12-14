import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FiAward, FiBookOpen, FiCheckCircle, FiClock, FiLayers, FiSend, FiTarget } from 'react-icons/fi';
import api from '../api/client';
import SeoHead from '../components/SeoHead';

export default function AcademyPage() {
  const { slug } = useParams();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    college: '',
    courseSlug: slug || 'seo-training',
    preferredBatch: 'Evening Batch (College Friendly)',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ ok: '', err: '' });

  useEffect(() => {
    api
      .get('/courses')
      .then((res) => setCourses(res.data.courses || []))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (slug) {
      setForm((prev) => ({ ...prev, courseSlug: slug }));
    }
  }, [slug]);

  const activeCourse = slug ? courses.find((c) => c.slug === slug) : null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback({ ok: '', err: '' });
    try {
      const res = await api.post('/enquiries', {
        type: 'course',
        ...form,
        subject: `Course Registration / Enquiry: ${form.courseSlug}`
      });
      setFeedback({ ok: res.data.message || 'Registration enquiry submitted!', err: '' });
      setForm((prev) => ({ ...prev, name: '', email: '', phone: '', college: '', message: '' }));
    } catch (err) {
      setFeedback({ ok: '', err: err.response?.data?.message || 'Submission failed. Check your fields.' });
    } finally {
      setSubmitting(false);
    }
  };

  const courseLd = activeCourse
    ? {
        '@context': 'https://schema.org',
        '@type': 'Course',
        name: activeCourse.title,
        description: activeCourse.summary,
        provider: { '@type': 'Organization', name: 'INSOMATE Digital Academy' }
      }
    : null;

  return (
    <>
      <SeoHead
        title={activeCourse ? activeCourse.title : 'INSOMATE Digital Academy — SEO & Digital Marketing'}
        description="Industry-aligned SEO and Digital Marketing training for college students: Keyword Research, Technical SEO, Search Console, GA4, Google Ads, Meta Ads, and live projects."
        canonicalPath={slug ? `/academy/${slug}` : '/academy'}
        jsonLd={courseLd}
      />

      {/* Academy Hero */}
      <section className="hero-navy-section" style={{ padding: '64px 0' }}>
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-lg-8">
              <span className="hero-eyebrow mb-3">
                <FiBookOpen /> INSOMATE Digital Academy • College Career Division
              </span>
              <h1 className="hero-heading text-white mb-3">
                {activeCourse ? activeCourse.title : 'Practical SEO & Digital Marketing Training for College Students'}
              </h1>
              <p className="mb-4" style={{ color: '#C5CCD6', maxWidth: '680px' }}>
                {activeCourse
                  ? activeCourse.summary
                  : 'Bridge the gap between university classrooms and digital agency careers. Learn live technical SEO audits, Google Search Console, GA4, Google Ads, Meta Ads, and real client analytics.'}
              </p>
              <div className="d-flex flex-wrap gap-3">
                <a href="#enquiry" className="btn-insomate-primary">
                  Apply / Student Enquiry
                </a>
                <a href="#curriculum" className="btn-insomate-outline">
                  View Curriculum
                </a>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="p-4 rounded-4" style={{ backgroundColor: 'rgba(11, 25, 48, 0.85)', border: '1px solid rgba(8,123,255,0.4)' }}>
                <div className="small text-uppercase fw-bold mb-2" style={{ color: '#93C5FD' }}>
                  Student Advantage
                </div>
                <ul className="list-unstyled small mb-0 d-flex flex-column gap-2" style={{ color: '#E2E8F0' }}>
                  <li className="d-flex align-items-center gap-2"><FiCheckCircle color="#087BFF" /> Live website SEO &amp; ad lab access</li>
                  <li className="d-flex align-items-center gap-2"><FiCheckCircle color="#087BFF" /> Evening &amp; weekend college-friendly batches</li>
                  <li className="d-flex align-items-center gap-2"><FiCheckCircle color="#087BFF" /> Portfolio case studies &amp; interview prep</li>
                  <li className="d-flex align-items-center gap-2"><FiCheckCircle color="#087BFF" /> Completion certificate &amp; mentor feedback</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Courses & Curriculum */}
      <section id="curriculum" className="section-py">
        <div className="container">
          <div className="d-flex flex-wrap justify-content-between align-items-end mb-4 gap-2">
            <div>
              <span className="text-uppercase fw-bold small" style={{ color: '#087BFF', letterSpacing: '0.08em' }}>
                Curriculum Tracks
              </span>
              <h2 className="section-heading mb-1">Career-Ready Programs</h2>
            </div>
            {slug && (
              <Link to="/academy" className="btn-insomate-dark-outline">
                View Both Courses
              </Link>
            )}
          </div>

          {loading ? (
            <p className="text-muted">Loading academy curriculum...</p>
          ) : (
            <div className="row g-4">
              {(activeCourse ? [activeCourse] : courses).map((course) => (
                <div key={course._id} className={activeCourse ? 'col-12' : 'col-lg-6'}>
                  <div className="bg-white rounded-4 border p-4 p-md-5 h-100 d-flex flex-column">
                    <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
                      <span className="badge" style={{ backgroundColor: '#087BFF' }}>{course.badge}</span>
                      <span className="small fw-semibold text-muted d-flex align-items-center gap-1">
                        <FiClock color="#087BFF" /> {course.duration}
                      </span>
                    </div>

                    <h3 className="h4 fw-bold mb-2">{course.title}</h3>
                    <p className="small text-muted mb-3">{course.summary}</p>

                    <div className="p-3 rounded-3 mb-4 d-flex flex-wrap justify-content-between align-items-center gap-2" style={{ backgroundColor: '#F5F7FA' }}>
                      <div className="small"><strong>Mode:</strong> {course.mode}</div>
                      <div className="fw-bold font-heading fs-5" style={{ color: '#071426' }}>
                        ₹{Number(course.fee).toLocaleString('en-IN')}
                      </div>
                    </div>

                    <h4 className="h6 fw-bold mb-2 d-flex align-items-center gap-2">
                      <FiLayers color="#087BFF" /> Core Syllabus Modules
                    </h4>
                    <div className="row g-2 mb-4">
                      {course.curriculum.map((mod) => (
                        <div key={mod.moduleTitle} className="col-md-6">
                          <div className="p-3 rounded-3 border h-100">
                            <div className="fw-bold small mb-2" style={{ color: '#071426' }}>{mod.moduleTitle}</div>
                            <ul className="list-unstyled small text-muted mb-0 d-flex flex-column gap-1">
                              {mod.topics.map((t) => (
                                <li key={t}>• {t}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="row g-3 mb-4">
                      <div className="col-md-6">
                        <h4 className="h6 fw-bold mb-2 d-flex align-items-center gap-2">
                          <FiTarget color="#087BFF" /> Learning Outcomes
                        </h4>
                        <ul className="list-unstyled small text-muted mb-0 d-flex flex-column gap-1">
                          {course.outcomes.map((o) => (
                            <li key={o} className="d-flex align-items-start gap-2">
                              <FiCheckCircle color="#059669" className="mt-1 flex-shrink-0" />
                              <span>{o}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="col-md-6">
                        <h4 className="h6 fw-bold mb-2 d-flex align-items-center gap-2">
                          <FiAward color="#087BFF" /> Practical Projects
                        </h4>
                        <ul className="list-unstyled small text-muted mb-0 d-flex flex-column gap-1">
                          {course.practicalProjects.map((p) => (
                            <li key={p}>• {p}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {course.faq?.length > 0 && (
                      <div className="mt-auto pt-3 border-top">
                        <h4 className="h6 fw-bold mb-2">Course FAQ</h4>
                        {course.faq.map((f) => (
                          <div key={f.q} className="small mb-2">
                            <strong>{f.q}</strong>
                            <div className="text-muted">{f.a}</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Student Enquiry & Registration Form */}
      <section id="enquiry" className="section-py bg-white border-top">
        <div className="container" style={{ maxWidth: '820px' }}>
          <div className="rounded-4 border p-4 p-md-5 shadow-sm" style={{ backgroundColor: '#F5F7FA' }}>
            <div className="text-center mb-4">
              <span className="text-uppercase fw-bold small" style={{ color: '#087BFF' }}>
                Admissions &amp; Counseling
              </span>
              <h2 className="section-heading mb-2">Student Enquiry &amp; Course Registration</h2>
              <p className="text-muted small mb-0">
                College students can request syllabus details, batch timings, or reserve a seat for the upcoming cohort.
              </p>
            </div>

            {feedback.ok && <div className="alert alert-success">{feedback.ok}</div>}
            {feedback.err && <div className="alert alert-danger">{feedback.err}</div>}

            <form onSubmit={handleSubmit} className="row g-3">
              <div className="col-md-6">
                <label className="form-label small fw-semibold">Student Full Name *</label>
                <input
                  type="text"
                  required
                  className="form-control"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label small fw-semibold">Email Address *</label>
                <input
                  type="email"
                  required
                  className="form-control"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label small fw-semibold">Phone / WhatsApp *</label>
                <input
                  type="tel"
                  required
                  className="form-control"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label small fw-semibold">College / University &amp; Year</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g., PSG / Final Year B.Sc CS"
                  value={form.college}
                  onChange={(e) => setForm({ ...form, college: e.target.value })}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label small fw-semibold">Select Program</label>
                <select
                  className="form-select"
                  value={form.courseSlug}
                  onChange={(e) => setForm({ ...form, courseSlug: e.target.value })}
                >
                  <option value="seo-training">Search Engine Optimization (SEO) Mastery</option>
                  <option value="digital-marketing">Full-Stack Digital Marketing Training</option>
                  <option value="both-combo">Combined SEO + Digital Marketing Track</option>
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label small fw-semibold">Preferred Schedule</label>
                <select
                  className="form-select"
                  value={form.preferredBatch}
                  onChange={(e) => setForm({ ...form, preferredBatch: e.target.value })}
                >
                  <option>Evening Batch (College Friendly)</option>
                  <option>Weekend Intensive Batch</option>
                  <option>Live Online Mentorship Batch</option>
                </select>
              </div>
              <div className="col-12">
                <label className="form-label small fw-semibold">Questions or Career Goals</label>
                <textarea
                  rows="3"
                  className="form-control"
                  placeholder="Tell us what you'd like to learn or ask about batch dates..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>
              <div className="col-12 text-center pt-2">
                <button type="submit" disabled={submitting} className="btn-insomate-primary px-5">
                  <FiSend /> {submitting ? 'Submitting...' : 'Submit Student Enquiry'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
