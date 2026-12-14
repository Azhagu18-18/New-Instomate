import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import api from '../api/client';
import SeoHead from '../components/SeoHead';

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/categories')
      .then((res) => setCategories(res.data.categories || []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <SeoHead
        title="Hardware Categories — HP, Dell, Lenovo, Acer, ASUS & Desktops"
        description="Browse INSOMATE internationally sourced laptop and desktop divisions by brand and form factor."
        canonicalPath="/categories"
      />

      <section className="py-5 text-white" style={{ background: 'linear-gradient(135deg, #071426 0%, #0B1930 100%)' }}>
        <div className="container">
          <h1 className="section-heading text-white mb-2">Hardware Categories</h1>
          <p className="mb-0 small" style={{ color: '#C5CCD6' }}>
            Explore all six INSOMATE computer and enterprise laptop divisions.
          </p>
        </div>
      </section>

      <section className="section-py">
        <div className="container">
          {loading ? (
            <p className="text-muted">Loading categories...</p>
          ) : (
            <div className="row g-4">
              {categories.map((cat) => (
                <div key={cat._id} className="col-md-6 col-lg-4">
                  <div className="bg-white rounded-4 border p-4 h-100 d-flex flex-column justify-content-between">
                    <div>
                      <div
                        className="rounded-3 overflow-hidden mb-3 d-flex align-items-center justify-content-center"
                        style={{ height: '190px', backgroundColor: '#EDF1F7' }}
                      >
                        {cat.image ? (
                          <img src={cat.image} alt={cat.name} className="w-100 h-100 object-fit-cover" />
                        ) : (
                          <span className="font-heading fw-bold fs-2" style={{ color: '#071426' }}>{cat.name}</span>
                        )}
                      </div>
                      <div className="d-flex align-items-center justify-content-between mb-2">
                        <h2 className="h5 fw-bold mb-0">{cat.name}</h2>
                        <span className="badge" style={{ backgroundColor: cat.productCount > 0 ? '#087BFF' : '#64748B' }}>
                          {cat.productCount > 0 ? `${cat.productCount} Available` : cat.badge}
                        </span>
                      </div>
                      <p className="small text-muted mb-3">{cat.description}</p>
                      {cat.incomingNotice && (
                        <p className="small p-2 rounded-2" style={{ backgroundColor: '#F5F7FA', color: '#475569' }}>
                          {cat.incomingNotice}
                        </p>
                      )}
                    </div>
                    <Link to={`/laptops?brand=${encodeURIComponent(cat.name)}`} className="btn-insomate-primary w-100 mt-2">
                      {cat.productCount > 0 ? `Shop ${cat.name}` : `Request ${cat.name} Stock Alert`} <FiArrowRight />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
