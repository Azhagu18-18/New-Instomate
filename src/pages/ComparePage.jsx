import { Link } from 'react-router-dom';
import { FiShoppingCart, FiSliders, FiTrash2 } from 'react-icons/fi';
import SeoHead from '../components/SeoHead';
import { useCompare } from '../context/CompareContext';
import { useCart } from '../context/CartContext';

export default function ComparePage() {
  const { compareList, removeCompare, clearCompare } = useCompare();
  const { addItem } = useCart();

  const rows = [
    { label: 'Brand', get: (p) => p.brand },
    { label: 'Condition Grade', get: (p) => p.conditionGrade },
    { label: 'Processor', get: (p) => p.processor },
    { label: 'RAM', get: (p) => p.ram },
    { label: 'Storage', get: (p) => p.storage },
    { label: 'Display', get: (p) => p.display },
    { label: 'Battery / Power', get: (p) => p.batteryHealth },
    { label: 'Operating System', get: (p) => p.os },
    { label: 'Warranty', get: (p) => `${p.warrantyMonths} Months` },
    { label: 'Stock', get: (p) => (p.stock > 0 ? `${p.stock} Available` : 'Out of Stock') }
  ];

  return (
    <>
      <SeoHead
        title="Compare Laptops Side by Side"
        description="Compare up to three INSOMATE inspected laptops across processor, RAM, SSD storage, battery health, condition grade, and price."
        canonicalPath="/compare"
      />

      <section className="section-py">
        <div className="container">
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-4">
            <div>
              <h1 className="section-heading mb-1">Laptop Comparison ({compareList.length}/3)</h1>
              <p className="text-muted mb-0">Compare specifications side-by-side before placing your order.</p>
            </div>
            {compareList.length > 0 && (
              <button type="button" className="btn btn-outline-danger btn-sm" onClick={clearCompare}>
                Clear Comparison
              </button>
            )}
          </div>

          {compareList.length === 0 ? (
            <div className="bg-white rounded-4 border p-5 text-center">
              <div className="trust-icon-box mx-auto mb-3"><FiSliders /></div>
              <h2 className="h5 fw-bold mb-2">No Devices Selected for Comparison</h2>
              <p className="text-muted small mb-4">Click the compare icon on up to 3 laptops in our catalog to compare specs side-by-side.</p>
              <Link to="/laptops" className="btn-insomate-primary">Browse Laptops</Link>
            </div>
          ) : (
            <div className="table-responsive bg-white rounded-4 border shadow-sm">
              <table className="table align-middle mb-0">
                <thead>
                  <tr>
                    <th style={{ minWidth: '170px' }} className="p-4 bg-light">Specification</th>
                    {compareList.map((p) => (
                      <th key={p._id} style={{ minWidth: '240px' }} className="p-4">
                        <div className="d-flex justify-content-between align-items-start mb-2">
                          <img
                            src={p.images?.[0]?.src480 || p.images?.[0]?.url}
                            alt={p.title}
                            className="rounded-3 object-fit-cover"
                            style={{ width: '96px', height: '72px' }}
                          />
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => removeCompare(p._id)}
                            aria-label={`Remove ${p.title}`}
                          >
                            <FiTrash2 size={14} />
                          </button>
                        </div>
                        <Link to={`/laptops/${p.slug}`} className="text-decoration-none fw-bold text-dark d-block mb-1">
                          {p.title}
                        </Link>
                        <div className="fw-bold font-heading fs-5" style={{ color: '#087BFF' }}>
                          ₹{Number(p.price).toLocaleString('en-IN')}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.label}>
                      <td className="fw-semibold px-4 py-3 bg-light">{r.label}</td>
                      {compareList.map((p) => (
                        <td key={p._id + r.label} className="px-4 py-3 small">{r.get(p)}</td>
                      ))}
                    </tr>
                  ))}
                  <tr>
                    <td className="px-4 py-3 bg-light fw-semibold">Action</td>
                    {compareList.map((p) => (
                      <td key={p._id + 'act'} className="px-4 py-3">
                        <button
                          type="button"
                          className="btn-insomate-primary btn-add-cart w-100"
                          onClick={() => addItem(p, 1)}
                        >
                          <FiShoppingCart /> Add to Cart
                        </button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
