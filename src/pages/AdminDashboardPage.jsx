import { useEffect, useState } from 'react';
import {
  FiBookOpen,
  FiBox,
  FiFileText,
  FiLayers,
  FiMail,
  FiPackage,
  FiPlus,
  FiShield,
  FiShoppingBag,
  FiStar,
  FiTrash2,
  FiUpload,
  FiUsers
} from 'react-icons/fi';
import { FaRupeeSign } from 'react-icons/fa';
import api from '../api/client';
import SeoHead from '../components/SeoHead';
import { useAuth } from '../context/AuthContext';

export default function AdminDashboardPage() {
  const { user, isAdmin, login, logout } = useAuth();
  const [tab, setTab] = useState('overview');
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [authErr, setAuthErr] = useState('');

  const [loading, setLoading] = useState(false);
  const [analytics, setAnalytics] = useState(null);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [content, setContent] = useState(null);
  const [toast, setToast] = useState('');

  const [newProd, setNewProd] = useState({
    title: '',
    slug: '',
    sku: '',
    brand: 'Dell',
    processor: 'Intel Core i5',
    processorFamily: 'Intel Core i5',
    ram: '16GB DDR4',
    ramGb: 16,
    storage: '512GB NVMe SSD',
    storageGb: 512,
    conditionGrade: 'Grade A+',
    price: 29900,
    originalPrice: 36900,
    stock: 5,
    shortDescription: '',
    imageUrl: '/assets/products/dell-latitude-7410-stack-960w.webp'
  });

  const [newReview, setNewReview] = useState({
    authorName: '',
    initials: 'SC',
    reviewDateLabel: 'Sample Preview • Just now',
    rating: 5,
    text: '',
    isDemo: true
  });

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const loadAdminData = async () => {
    setLoading(true);
    try {
      const [an, pr, ca, or, co, en, re, ct] = await Promise.all([
        api.get('/admin/analytics'),
        api.get('/products?limit=50&includeInactive=true'),
        api.get('/categories'),
        api.get('/orders'),
        api.get('/courses'),
        api.get('/enquiries'),
        api.get('/reviews?all=true'),
        api.get('/content')
      ]);
      setAnalytics(an.data);
      setProducts(pr.data.products || []);
      setCategories(ca.data.categories || []);
      setOrders(or.data.orders || []);
      setCourses(co.data.courses || []);
      setEnquiries(en.data.enquiries || []);
      setReviews(re.data.reviews || []);
      setContent(ct.data.content || null);

      if (['admin', 'superadmin'].includes(user?.role)) {
        const us = await api.get('/admin/customers');
        setUsers(us.data.users || []);
      }
    } catch (err) {
      notify(err.response?.data?.message || 'Error loading dashboard');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAdmin) {
      loadAdminData();
    }
  }, [isAdmin]);

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setAuthErr('');
    try {
      await login(loginForm.email, loginForm.password);
    } catch (err) {
      setAuthErr(err.response?.data?.message || 'Invalid credentials');
    }
  };

  const handleUploadImage = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('image', file);
    try {
      const res = await api.post('/admin/upload', fd);
      setNewProd((prev) => ({ ...prev, imageUrl: res.data.url }));
      notify(`Uploaded via ${res.data.provider}`);
    } catch (err) {
      notify(err.response?.data?.message || 'Upload failed');
    }
  };

  const handleCreateProduct = async (e) => {
    e.preventDefault();
    try {
      const slug = newProd.slug || newProd.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      await api.post('/products', {
        ...newProd,
        slug,
        categories: ['All Laptops', newProd.brand],
        images: [{ url: newProd.imageUrl, src960: newProd.imageUrl, alt: newProd.title, role: 'Primary View' }]
      });
      notify('Product created');
      loadAdminData();
    } catch (err) {
      notify(err.response?.data?.message || 'Failed to create product');
    }
  };

  const updateStock = async (id, stock) => {
    await api.put(`/products/${id}`, { stock: Math.max(0, Number(stock)) });
    notify('Inventory updated');
    loadAdminData();
  };

  const deleteProduct = async (id) => {
    await api.delete(`/products/${id}`);
    notify('Product deleted');
    loadAdminData();
  };

  const updateOrderStatus = async (id, orderStatus) => {
    await api.patch(`/orders/${id}/status`, { orderStatus });
    notify('Order status updated');
    loadAdminData();
  };

  const updateEnquiryStatus = async (id, status) => {
    await api.patch(`/enquiries/${id}`, { status });
    notify('Enquiry status updated');
    loadAdminData();
  };

  const updateUserRole = async (id, role) => {
    await api.patch(`/admin/users/${id}/role`, { role });
    notify('Role permissions updated');
    loadAdminData();
  };

  const createReview = async (e) => {
    e.preventDefault();
    await api.post('/reviews', newReview);
    setNewReview({ authorName: '', initials: 'SC', reviewDateLabel: 'Sample Preview • Just now', rating: 5, text: '', isDemo: true });
    notify('Review added');
    loadAdminData();
  };

  const deleteReview = async (id) => {
    await api.delete(`/reviews/${id}`);
    notify('Review deleted');
    loadAdminData();
  };

  const saveContent = async (e) => {
    e.preventDefault();
    await api.put('/content', content);
    notify('Website content & banners saved');
  };

  if (!user) {
    return (
      <section className="section-py">
        <SeoHead title="Admin Sign In" description="INSOMATE secure admin panel." canonicalPath="/admin" />
        <div className="container" style={{ maxWidth: '460px' }}>
          <div className="bg-white rounded-4 border p-4 p-md-5 shadow-sm">
            <div className="trust-icon-box mb-3"><FiShield /></div>
            <h1 className="h4 fw-bold mb-1">INSOMATE Admin Portal</h1>
            <p className="small text-muted mb-4">Authorized administrators and content managers only.</p>
            {authErr && <div className="alert alert-danger small">{authErr}</div>}
            <form onSubmit={handleAdminLogin} className="d-flex flex-column gap-3">
              <div>
                <label className="form-label small fw-semibold">Admin Email</label>
                <input type="email" required className="form-control" value={loginForm.email} onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })} />
              </div>
              <div>
                <label className="form-label small fw-semibold">Password</label>
                <input type="password" required className="form-control" value={loginForm.password} onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })} />
              </div>
              <button type="submit" className="btn-insomate-primary w-100">Sign In to Admin Panel</button>
            </form>
          </div>
        </div>
      </section>
    );
  }

  if (!isAdmin) {
    return (
      <section className="section-py">
        <div className="container text-center">
          <h1 className="section-heading mb-2">Access Restricted</h1>
          <p className="text-muted mb-4">Your account role ({user.role}) does not have admin dashboard permissions.</p>
          <button type="button" className="btn btn-outline-danger" onClick={logout}>Sign Out</button>
        </div>
      </section>
    );
  }

  const m = analytics?.metrics || {};
  const tabs = [
    { id: 'overview', label: 'Dashboard', icon: <FiLayers /> },
    { id: 'products', label: 'Products & Inventory', icon: <FiBox /> },
    { id: 'categories', label: 'Categories', icon: <FiPackage /> },
    { id: 'orders', label: 'Orders', icon: <FiShoppingBag /> },
    { id: 'customers', label: 'Customers & Roles', icon: <FiUsers /> },
    { id: 'courses', label: 'Courses', icon: <FiBookOpen /> },
    { id: 'enquiries', label: 'Enquiries', icon: <FiMail /> },
    { id: 'reviews', label: 'Reviews', icon: <FiStar /> },
    { id: 'content', label: 'Banners & Content', icon: <FiFileText /> }
  ];

  return (
    <>
      <SeoHead title="Admin Dashboard" description="Manage INSOMATE products, orders, academy courses, and site content." canonicalPath="/admin" />

      <section className="py-4 text-white" style={{ backgroundColor: '#071426', borderBottom: '1px solid rgba(8,123,255,0.35)' }}>
        <div className="container d-flex flex-wrap align-items-center justify-content-between gap-2">
          <div>
            <h1 className="h4 fw-bold text-white mb-0">INSOMATE Operations &amp; CMS Console</h1>
            <div className="small" style={{ color: '#93C5FD' }}>
              Signed in as {user.name} ({user.role})
            </div>
          </div>
          {toast && <div className="badge bg-success px-3 py-2">{toast}</div>}
        </div>
      </section>

      <section className="py-4">
        <div className="container">
          {/* Navigation Pills */}
          <div className="d-flex flex-wrap gap-2 mb-4">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`btn btn-sm d-inline-flex align-items-center gap-2 rounded-3 px-3 py-2 fw-semibold ${
                  tab === t.id ? 'btn-primary' : 'btn-outline-secondary bg-white'
                }`}
                style={tab === t.id ? { backgroundColor: '#087BFF', borderColor: '#087BFF' } : {}}
              >
                {t.icon} {t.label}
              </button>
            ))}
          </div>

          {loading && !analytics ? (
            <div className="row g-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="col-md-4"><div className="skeleton-box" style={{ height: '110px' }} /></div>
              ))}
            </div>
          ) : (
            <>
              {/* 1. OVERVIEW */}
              {tab === 'overview' && (
                <div className="d-flex flex-column gap-4">
                  <div className="row g-3">
                    {[
                      { label: 'Total Revenue', val: `₹${Number(m.totalRevenue || 0).toLocaleString('en-IN')}`, icon: <FaRupeeSign /> },
                      { label: 'Total Sales (Units)', val: m.totalSales || 0, icon: <FiShoppingBag /> },
                      { label: 'Total Orders', val: m.totalOrders || 0, icon: <FiPackage /> },
                      { label: 'Total Customers', val: m.totalCustomers || 0, icon: <FiUsers /> },
                      { label: 'Total Products', val: m.totalProducts || 0, icon: <FiBox /> },
                      { label: 'Course Enquiries', val: m.courseEnquiries || 0, icon: <FiBookOpen /> }
                    ].map((kpi) => (
                      <div key={kpi.label} className="col-6 col-md-4 col-lg-2">
                        <div className="bg-white rounded-4 border p-3 h-100">
                          <div className="d-flex align-items-center justify-content-between text-primary mb-2">{kpi.icon}</div>
                          <div className="fs-4 fw-bold font-heading" style={{ color: '#071426' }}>{kpi.val}</div>
                          <div className="small text-muted">{kpi.label}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="row g-4">
                    <div className="col-lg-6">
                      <div className="bg-white rounded-4 border p-4 h-100">
                        <h2 className="h6 fw-bold mb-3">Sales &amp; Order Analytics</h2>
                        <div className="d-flex flex-column gap-2 small">
                          {Object.entries(analytics?.statusBreakdown || {}).map(([st, count]) => (
                            <div key={st} className="d-flex justify-content-between align-items-center p-2 rounded bg-light">
                              <span className="text-capitalize fw-semibold">{st}</span>
                              <span className="badge bg-primary">{count} orders</span>
                            </div>
                          ))}
                          {Object.keys(analytics?.statusBreakdown || {}).length === 0 && (
                            <div className="text-muted">No orders placed yet. Analytics update automatically on checkout.</div>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="col-lg-6">
                      <div className="bg-white rounded-4 border p-4 h-100">
                        <h2 className="h6 fw-bold mb-3">Low Stock Watchlist (≤ 5 units)</h2>
                        {(analytics?.lowStockProducts || []).length === 0 ? (
                          <p className="small text-muted mb-0">All products have healthy inventory levels.</p>
                        ) : (
                          <ul className="list-unstyled small mb-0 d-flex flex-column gap-2">
                            {analytics.lowStockProducts.map((p) => (
                              <li key={p._id} className="d-flex justify-content-between align-items-center gap-2 p-2 rounded bg-light">
                                <span>{p.title} ({p.sku})</span>
                                <span className="badge bg-warning text-dark flex-shrink-0">{p.stock} left</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* 2. PRODUCTS & INVENTORY */}
              {tab === 'products' && (
                <div className="d-flex flex-column gap-4">
                  <div className="bg-white rounded-4 border p-4">
                    <h2 className="h6 fw-bold mb-3 d-flex align-items-center gap-2"><FiPlus /> Add New Laptop / Desktop</h2>
                    <form onSubmit={handleCreateProduct} className="row g-2">
                      <div className="col-md-4"><input type="text" required className="form-control form-control-sm" placeholder="Product Title *" value={newProd.title} onChange={(e) => setNewProd({ ...newProd, title: e.target.value })} /></div>
                      <div className="col-md-2"><input type="text" required className="form-control form-control-sm" placeholder="SKU *" value={newProd.sku} onChange={(e) => setNewProd({ ...newProd, sku: e.target.value })} /></div>
                      <div className="col-md-2">
                        <select className="form-select form-select-sm" value={newProd.brand} onChange={(e) => setNewProd({ ...newProd, brand: e.target.value })}>
                          {['HP', 'Dell', 'Lenovo', 'Acer', 'ASUS', 'Desktop Computers'].map((b) => <option key={b}>{b}</option>)}
                        </select>
                      </div>
                      <div className="col-md-2"><input type="text" required className="form-control form-control-sm" placeholder="Processor" value={newProd.processor} onChange={(e) => setNewProd({ ...newProd, processor: e.target.value })} /></div>
                      <div className="col-md-2"><input type="number" required className="form-control form-control-sm" placeholder="Price INR" value={newProd.price} onChange={(e) => setNewProd({ ...newProd, price: Number(e.target.value) })} /></div>
                      <div className="col-md-2"><input type="text" className="form-control form-control-sm" placeholder="RAM" value={newProd.ram} onChange={(e) => setNewProd({ ...newProd, ram: e.target.value })} /></div>
                      <div className="col-md-2"><input type="text" className="form-control form-control-sm" placeholder="Storage" value={newProd.storage} onChange={(e) => setNewProd({ ...newProd, storage: e.target.value })} /></div>
                      <div className="col-md-2"><input type="number" className="form-control form-control-sm" placeholder="Stock" value={newProd.stock} onChange={(e) => setNewProd({ ...newProd, stock: Number(e.target.value) })} /></div>
                      <div className="col-md-4">
                        <label className="btn btn-sm btn-outline-secondary w-100 d-inline-flex align-items-center justify-content-center gap-1">
                          <FiUpload /> Upload Image (Multer/Cloudinary)
                          <input type="file" hidden accept="image/*" onChange={handleUploadImage} />
                        </label>
                      </div>
                      <div className="col-md-2"><button type="submit" className="btn btn-sm btn-primary w-100" style={{ backgroundColor: '#087BFF' }}>Create</button></div>
                    </form>
                  </div>

                  <div className="bg-white rounded-4 border p-4 table-responsive">
                    <table className="table align-middle small mb-0">
                      <thead>
                        <tr><th>SKU</th><th>Product</th><th>Brand</th><th>Price</th><th>Stock</th><th>Action</th></tr>
                      </thead>
                      <tbody>
                        {products.map((p) => (
                          <tr key={p._id}>
                            <td className="fw-semibold">{p.sku}</td>
                            <td>{p.title}</td>
                            <td>{p.brand}</td>
                            <td>₹{Number(p.price).toLocaleString('en-IN')}</td>
                            <td style={{ width: '120px' }}>
                              <input
                                type="number"
                                className="form-control form-control-sm"
                                defaultValue={p.stock}
                                onBlur={(e) => updateStock(p._id, e.target.value)}
                              />
                            </td>
                            <td>
                              {['admin', 'superadmin'].includes(user.role) && (
                                <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => deleteProduct(p._id)}>
                                  <FiTrash2 />
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* 3. CATEGORIES */}
              {tab === 'categories' && (
                <div className="bg-white rounded-4 border p-4 table-responsive">
                  <table className="table align-middle small mb-0">
                    <thead><tr><th>Name</th><th>Slug</th><th>Products</th><th>Badge</th></tr></thead>
                    <tbody>
                      {categories.map((c) => (
                        <tr key={c._id}><td className="fw-bold">{c.name}</td><td>{c.slug}</td><td>{c.productCount}</td><td>{c.badge}</td></tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* 4. ORDERS */}
              {tab === 'orders' && (
                <div className="bg-white rounded-4 border p-4 table-responsive">
                  <table className="table align-middle small mb-0">
                    <thead><tr><th>Order #</th><th>Customer</th><th>Total</th><th>Payment</th><th>Status</th></tr></thead>
                    <tbody>
                      {orders.map((o) => (
                        <tr key={o._id}>
                          <td className="fw-bold">{o.orderNumber}</td>
                          <td>{o.customer?.name}<br /><span className="text-muted">{o.customer?.email}</span></td>
                          <td className="fw-bold">₹{Number(o.grandTotal).toLocaleString('en-IN')}</td>
                          <td>{o.paymentMethod} ({o.paymentStatus})</td>
                          <td>
                            <select className="form-select form-select-sm" value={o.orderStatus} onChange={(e) => updateOrderStatus(o._id, e.target.value)}>
                              {['placed', 'inspected', 'packed', 'shipped', 'delivered', 'cancelled'].map((s) => (
                                <option key={s} value={s}>{s}</option>
                              ))}
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* 5. CUSTOMERS & RBAC */}
              {tab === 'customers' && (
                <div className="bg-white rounded-4 border p-4 table-responsive">
                  {!['admin', 'superadmin'].includes(user.role) ? (
                    <p className="small text-muted mb-0">Only Admin or Superadmin roles can manage customer RBAC permissions.</p>
                  ) : (
                    <table className="table align-middle small mb-0">
                      <thead><tr><th>Name</th><th>Email</th><th>Orders</th><th>Spent</th><th>Role</th></tr></thead>
                      <tbody>
                        {users.map((u) => (
                          <tr key={u._id}>
                            <td className="fw-semibold">{u.name}</td>
                            <td>{u.email}</td>
                            <td>{u.orderCount}</td>
                            <td>₹{Number(u.totalSpent || 0).toLocaleString('en-IN')}</td>
                            <td>
                              {u.role === 'superadmin' ? (
                                <span className="badge bg-dark">superadmin</span>
                              ) : (
                                <select className="form-select form-select-sm w-auto" value={u.role} onChange={(e) => updateUserRole(u._id, e.target.value)}>
                                  <option value="customer">customer</option>
                                  <option value="editor">editor</option>
                                  <option value="admin">admin</option>
                                </select>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              )}

              {/* 6. COURSES */}
              {tab === 'courses' && (
                <div className="bg-white rounded-4 border p-4">
                  <div className="row g-3">
                    {courses.map((c) => (
                      <div key={c._id} className="col-md-6">
                        <div className="p-3 rounded-3 border h-100">
                          <div className="badge bg-primary mb-2">{c.category}</div>
                          <h3 className="h6 fw-bold">{c.title}</h3>
                          <p className="small text-muted mb-2">{c.duration} • ₹{Number(c.fee).toLocaleString('en-IN')}</p>
                          <div className="small">{c.curriculum.length} Curriculum Modules</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 7. ENQUIRIES */}
              {tab === 'enquiries' && (
                <div className="bg-white rounded-4 border p-4 table-responsive">
                  <table className="table align-middle small mb-0">
                    <thead><tr><th>Type</th><th>Name &amp; Contact</th><th>Details</th><th>Status</th></tr></thead>
                    <tbody>
                      {enquiries.map((eq) => (
                        <tr key={eq._id}>
                          <td><span className="badge bg-secondary">{eq.type}</span></td>
                          <td><strong>{eq.name}</strong><br />{eq.email}<br />{eq.phone}</td>
                          <td>{eq.courseSlug || eq.subject}<br /><span className="text-muted">{eq.message}</span></td>
                          <td>
                            <select className="form-select form-select-sm" value={eq.status} onChange={(e) => updateEnquiryStatus(eq._id, e.target.value)}>
                              {['new', 'contacted', 'enrolled', 'closed'].map((s) => <option key={s} value={s}>{s}</option>)}
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* 8. REVIEWS */}
              {tab === 'reviews' && (
                <div className="d-flex flex-column gap-4">
                  <form onSubmit={createReview} className="bg-white rounded-4 border p-4 row g-2">
                    <div className="col-md-3"><input type="text" required className="form-control form-control-sm" placeholder="Display Name" value={newReview.authorName} onChange={(e) => setNewReview({ ...newReview, authorName: e.target.value })} /></div>
                    <div className="col-md-2"><input type="text" required maxLength={3} className="form-control form-control-sm" placeholder="Initials" value={newReview.initials} onChange={(e) => setNewReview({ ...newReview, initials: e.target.value })} /></div>
                    <div className="col-md-5"><input type="text" required className="form-control form-control-sm" placeholder="Review snippet" value={newReview.text} onChange={(e) => setNewReview({ ...newReview, text: e.target.value })} /></div>
                    <div className="col-md-2"><button type="submit" className="btn btn-sm btn-primary w-100" style={{ backgroundColor: '#087BFF' }}>Add Card</button></div>
                  </form>

                  <div className="bg-white rounded-4 border p-4 table-responsive">
                    <table className="table align-middle small mb-0">
                      <thead><tr><th>Author</th><th>Text</th><th>Type</th><th>Action</th></tr></thead>
                      <tbody>
                        {reviews.map((r) => (
                          <tr key={r._id}>
                            <td className="fw-bold">{r.authorName}</td>
                            <td>{r.text}</td>
                            <td>{r.isDemo ? 'Demo Preview' : 'Verified'}</td>
                            <td><button type="button" className="btn btn-sm btn-outline-danger" onClick={() => deleteReview(r._id)}><FiTrash2 /></button></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* 9. BANNERS & WEBSITE CONTENT */}
              {tab === 'content' && content && (
                <form onSubmit={saveContent} className="bg-white rounded-4 border p-4 d-flex flex-column gap-3">
                  <h2 className="h6 fw-bold mb-1">Homepage Hero &amp; Contact Settings</h2>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold">Hero Eyebrow</label>
                      <input type="text" className="form-control" value={content.hero?.eyebrow || ''} onChange={(e) => setContent({ ...content, hero: { ...content.hero, eyebrow: e.target.value } })} />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold">Hero Headline</label>
                      <input type="text" className="form-control" value={content.hero?.headline || ''} onChange={(e) => setContent({ ...content, hero: { ...content.hero, headline: e.target.value } })} />
                    </div>
                    <div className="col-12">
                      <label className="form-label small fw-semibold">Hero Subheadline</label>
                      <textarea rows="2" className="form-control" value={content.hero?.subheadline || ''} onChange={(e) => setContent({ ...content, hero: { ...content.hero, subheadline: e.target.value } })} />
                    </div>
                    <div className="col-md-4">
                      <label className="form-label small fw-semibold">Support Email</label>
                      <input type="email" className="form-control" value={content.contactInfo?.email || ''} onChange={(e) => setContent({ ...content, contactInfo: { ...content.contactInfo, email: e.target.value } })} />
                    </div>
                    <div className="col-md-4">
                      <label className="form-label small fw-semibold">Support Phone</label>
                      <input type="text" className="form-control" value={content.contactInfo?.phone || ''} onChange={(e) => setContent({ ...content, contactInfo: { ...content.contactInfo, phone: e.target.value } })} />
                    </div>
                    <div className="col-md-4">
                      <label className="form-label small fw-semibold">Address</label>
                      <input type="text" className="form-control" value={content.contactInfo?.address || ''} onChange={(e) => setContent({ ...content, contactInfo: { ...content.contactInfo, address: e.target.value } })} />
                    </div>
                  </div>
                  <div>
                    <button type="submit" className="btn-insomate-primary">Save Website Content</button>
                  </div>
                </form>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
