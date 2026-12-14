import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FiBell, FiFilter, FiSearch, FiX } from 'react-icons/fi';
import api from '../api/client';
import SeoHead from '../components/SeoHead';
import ProductCard from '../components/ProductCard';
import ProductSkeleton from '../components/ProductSkeleton';
import QuickViewModal from '../components/QuickViewModal';

export default function LaptopsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [facets, setFacets] = useState({ brands: [], processors: [], rams: [], storages: [], conditions: [] });
  const [pagination, setPagination] = useState({ total: 0, page: 1, pages: 1 });
  const [loading, setLoading] = useState(true);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const [alertEmail, setAlertEmail] = useState('');
  const [alertName, setAlertName] = useState('');
  const [alertStatus, setAlertStatus] = useState('');

  const search = searchParams.get('search') || '';
  const brand = searchParams.get('brand') || 'All';
  const category = searchParams.get('category') || 'All';
  const processor = searchParams.get('processor') || 'All';
  const ram = searchParams.get('ram') || 'All';
  const storage = searchParams.get('storage') || 'All';
  const condition = searchParams.get('condition') || 'All';
  const maxPrice = searchParams.get('maxPrice') || '';
  const bestDeal = searchParams.get('bestDeal') || '';
  const sort = searchParams.get('sort') || 'featured';
  const page = Number(searchParams.get('page') || 1);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    const q = new URLSearchParams();
    if (search) q.set('search', search);
    if (brand !== 'All') q.set('brand', brand);
    if (category !== 'All') q.set('category', category);
    if (processor !== 'All') q.set('processor', processor);
    if (ram !== 'All') q.set('ram', ram);
    if (storage !== 'All') q.set('storage', storage);
    if (condition !== 'All') q.set('condition', condition);
    if (maxPrice) q.set('maxPrice', maxPrice);
    if (bestDeal === 'true') q.set('bestDeal', 'true');
    q.set('sort', sort);
    q.set('page', String(page));
    q.set('limit', '8');

    api
      .get(`/products?${q.toString()}`)
      .then((res) => {
        if (!mounted) return;
        setProducts(res.data.products || []);
        setPagination(res.data.pagination || { total: 0, page: 1, pages: 1 });
        if (res.data.facets) setFacets(res.data.facets);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [search, brand, category, processor, ram, storage, condition, maxPrice, bestDeal, sort, page]);

  const updateFilter = (key, val) => {
    const next = new URLSearchParams(searchParams);
    if (!val || val === 'All') next.delete(key);
    else next.set(key, val);
    next.delete('page');
    setSearchParams(next);
  };

  const resetFilters = () => setSearchParams({});

  const submitStockAlert = async (e) => {
    e.preventDefault();
    try {
      await api.post('/enquiries', {
        type: 'stock_alert',
        name: alertName || 'Stock Subscriber',
        email: alertEmail,
        subject: `Stock alert for ${brand !== 'All' ? brand : 'Incoming Laptops'}`,
        message: `Customer requested stock notification for ${brand}.`
      });
      setAlertStatus('Stock notification registered! We will email you as soon as inspected units clear QA.');
      setAlertEmail('');
      setAlertName('');
    } catch (err) {
      setAlertStatus(err.response?.data?.message || 'Unable to register stock alert.');
    }
  };

  return (
    <>
      <SeoHead
        title="Inspected Business & Student Laptops"
        description="Browse and filter INSOMATE internationally sourced laptops and desktops by brand, processor, RAM, SSD capacity, condition grade, and price."
        canonicalPath="/laptops"
      />

      <section className="py-5 text-white" style={{ background: 'linear-gradient(135deg, #071426 0%, #0B1930 100%)' }}>
        <div className="container">
          <h1 className="section-heading text-white mb-2">
            {category !== 'All' ? category : brand !== 'All' ? `${brand} Systems` : bestDeal === 'true' ? 'Best Deals' : 'All Inspected Laptops & Desktops'}
          </h1>
          <p className="mb-0 small" style={{ color: '#C5CCD6' }}>
            Transparent grading, verified hardware diagnostics, and ready-to-dispatch inventory.
          </p>
        </div>
      </section>

      <section className="section-py">
        <div className="container">
          <div className="row g-4">
            {/* Filters Sidebar */}
            <aside className="col-lg-3">
              <div className="bg-white rounded-4 border p-4 sticky-lg-top" style={{ top: '90px' }}>
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <h2 className="h6 fw-bold mb-0 d-flex align-items-center gap-2">
                    <FiFilter color="#087BFF" /> Filter Inventory
                  </h2>
                  <button type="button" className="btn btn-link btn-sm p-0 text-decoration-none" onClick={resetFilters}>
                    <FiX /> Reset
                  </button>
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-semibold">Search</label>
                  <div className="input-group input-group-sm">
                    <span className="input-group-text bg-light"><FiSearch /></span>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Latitude, EliteBook..."
                      value={search}
                      onChange={(e) => updateFilter('search', e.target.value)}
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-semibold">Brand / Division</label>
                  <select className="form-select form-select-sm" value={brand} onChange={(e) => updateFilter('brand', e.target.value)}>
                    <option value="All">All Brands</option>
                    {['HP', 'Dell', 'Lenovo', 'Acer', 'ASUS', 'Desktop Computers'].map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-semibold">Collection</label>
                  <select className="form-select form-select-sm" value={category} onChange={(e) => updateFilter('category', e.target.value)}>
                    <option value="All">All Collections</option>
                    {['Business Laptops', 'Student Laptops', 'Professional Laptops', 'Refurbished Laptops', 'Desktop Computers'].map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-semibold">Processor</label>
                  <select className="form-select form-select-sm" value={processor} onChange={(e) => updateFilter('processor', e.target.value)}>
                    <option value="All">Any Processor</option>
                    {facets.processors.map((p) => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-semibold">RAM</label>
                  <select className="form-select form-select-sm" value={ram} onChange={(e) => updateFilter('ram', e.target.value)}>
                    <option value="All">Any RAM</option>
                    {facets.rams.map((r) => (
                      <option key={r} value={String(r)}>{r} GB</option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-semibold">SSD Storage</label>
                  <select className="form-select form-select-sm" value={storage} onChange={(e) => updateFilter('storage', e.target.value)}>
                    <option value="All">Any Storage</option>
                    {facets.storages.map((s) => (
                      <option key={s} value={String(s)}>{s} GB SSD</option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-semibold">Condition Grade</label>
                  <select className="form-select form-select-sm" value={condition} onChange={(e) => updateFilter('condition', e.target.value)}>
                    <option value="All">All Grades</option>
                    {['Grade A+', 'Grade A', 'Grade B+'].map((g) => (
                      <option key={g} value={g}>{g}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="form-label small fw-semibold">
                    Max Budget: {maxPrice ? `₹${Number(maxPrice).toLocaleString('en-IN')}` : 'Any'}
                  </label>
                  <input
                    type="range"
                    className="form-range"
                    min="10000"
                    max="50000"
                    step="2500"
                    value={maxPrice || 50000}
                    onChange={(e) => updateFilter('maxPrice', e.target.value === '50000' ? '' : e.target.value)}
                  />
                </div>
              </div>
            </aside>

            {/* Product Results */}
            <div className="col-lg-9">
              <div className="bg-white rounded-4 border p-3 mb-4 d-flex flex-wrap align-items-center justify-content-between gap-2">
                <span className="small fw-semibold text-muted">
                  Showing {products.length} of {pagination.total} verified device{pagination.total === 1 ? '' : 's'}
                </span>
                <div className="d-flex align-items-center gap-2">
                  <label htmlFor="sortSelect" className="small text-muted mb-0">Sort by:</label>
                  <select
                    id="sortSelect"
                    className="form-select form-select-sm w-auto"
                    value={sort}
                    onChange={(e) => updateFilter('sort', e.target.value)}
                  >
                    <option value="featured">Featured</option>
                    <option value="price_asc">Price: Low to High</option>
                    <option value="price_desc">Price: High to Low</option>
                    <option value="newest">Newest Arrivals</option>
                  </select>
                </div>
              </div>

              {loading ? (
                <ProductSkeleton count={4} />
              ) : products.length === 0 ? (
                <div className="bg-white rounded-4 border p-4 p-md-5 text-center">
                  <div className="trust-icon-box mx-auto mb-3"><FiBell /></div>
                  <h3 className="h5 fw-bold mb-2">
                    {['Lenovo', 'Acer', 'ASUS'].includes(brand)
                      ? `${brand} International Shipment In Inspection`
                      : 'No Matching Devices Found'}
                  </h3>
                  <p className="text-muted small mx-auto mb-4" style={{ maxWidth: '520px' }}>
                    {['Lenovo', 'Acer', 'ASUS'].includes(brand)
                      ? `Our next batch of internationally sourced ${brand} systems is currently undergoing multi-point hardware QA. Register below for priority stock notification, or browse ready-to-ship Dell & HP systems.`
                      : 'Try adjusting your filters or clearing search terms to view all inspected HP and Dell systems.'}
                  </p>

                  {['Lenovo', 'Acer', 'ASUS'].includes(brand) && (
                    <form onSubmit={submitStockAlert} className="mx-auto mb-3 d-flex flex-column gap-2" style={{ maxWidth: '400px' }}>
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="Your name"
                        value={alertName}
                        onChange={(e) => setAlertName(e.target.value)}
                      />
                      <div className="input-group input-group-sm">
                        <input
                          type="email"
                          required
                          className="form-control"
                          placeholder="Email for stock alert"
                          value={alertEmail}
                          onChange={(e) => setAlertEmail(e.target.value)}
                        />
                        <button type="submit" className="btn btn-primary" style={{ backgroundColor: '#087BFF' }}>
                          Notify Me
                        </button>
                      </div>
                      {alertStatus && <div className="small text-success fw-semibold">{alertStatus}</div>}
                    </form>
                  )}

                  <button type="button" className="btn-insomate-dark-outline" onClick={resetFilters}>
                    View All Ready-to-Ship Stock
                  </button>
                </div>
              ) : (
                <>
                  <div className="row g-3 g-md-4">
                    {products.map((p) => (
                      <div key={p._id} className="col-12 col-sm-6 col-xl-4">
                        <ProductCard product={p} onQuickView={setQuickViewProduct} />
                      </div>
                    ))}
                  </div>

                  {pagination.pages > 1 && (
                    <nav className="d-flex justify-content-center mt-5" aria-label="Catalog pagination">
                      <ul className="pagination">
                        {Array.from({ length: pagination.pages }).map((_, idx) => {
                          const pNum = idx + 1;
                          return (
                            <li key={pNum} className={`page-item ${pNum === pagination.page ? 'active' : ''}`}>
                              <button
                                type="button"
                                className="page-link"
                                onClick={() => {
                                  const next = new URLSearchParams(searchParams);
                                  next.set('page', String(pNum));
                                  setSearchParams(next);
                                }}
                              >
                                {pNum}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </nav>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </>
  );
}
