import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiLogOut, FiPackage, FiShield, FiUser } from 'react-icons/fi';
import api from '../api/client';
import SeoHead from '../components/SeoHead';
import { useAuth } from '../context/AuthContext';

export default function AccountPage() {
  const { user, isAdmin, login, register, logout } = useAuth();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!user) return;
    api.get('/orders/my').then((res) => setOrders(res.data.orders || [])).catch(() => {});
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (mode === 'login') {
        await login(form.email, form.password);
      } else {
        await register(form);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SeoHead title="My Account" description="Sign in or manage your INSOMATE orders and wishlist." canonicalPath="/account" />
      <section className="section-py">
        <div className="container" style={{ maxWidth: '880px' }}>
          {!user ? (
            <div className="bg-white rounded-4 border p-4 p-md-5 mx-auto" style={{ maxWidth: '500px' }}>
              <div className="d-flex gap-2 mb-4">
                <button
                  type="button"
                  className={`btn flex-grow-1 fw-semibold ${mode === 'login' ? 'btn-primary' : 'btn-outline-secondary'}`}
                  style={mode === 'login' ? { backgroundColor: '#087BFF' } : {}}
                  onClick={() => setMode('login')}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  className={`btn flex-grow-1 fw-semibold ${mode === 'register' ? 'btn-primary' : 'btn-outline-secondary'}`}
                  style={mode === 'register' ? { backgroundColor: '#087BFF' } : {}}
                  onClick={() => setMode('register')}
                >
                  Create Account
                </button>
              </div>

              {error && <div className="alert alert-danger small">{error}</div>}

              <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
                {mode === 'register' && (
                  <>
                    <div>
                      <label className="form-label small fw-semibold">Full Name *</label>
                      <input type="text" required className="form-control" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                    </div>
                    <div>
                      <label className="form-label small fw-semibold">Phone</label>
                      <input type="tel" className="form-control" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                    </div>
                  </>
                )}
                <div>
                  <label className="form-label small fw-semibold">Email *</label>
                  <input type="email" required className="form-control" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                </div>
                <div>
                  <label className="form-label small fw-semibold">Password *</label>
                  <input type="password" required minLength={8} className="form-control" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
                </div>
                <button type="submit" disabled={loading} className="btn-insomate-primary w-100 mt-1">
                  {loading ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}
                </button>
              </form>
            </div>
          ) : (
            <div className="d-flex flex-column gap-4">
              <div className="bg-white rounded-4 border p-4 d-flex flex-wrap align-items-center justify-content-between gap-3">
                <div className="d-flex align-items-center gap-3">
                  <div className="trust-icon-box"><FiUser /></div>
                  <div>
                    <h1 className="h4 fw-bold mb-0">{user.name}</h1>
                    <div className="small text-muted">{user.email} • Role: <span className="badge bg-dark">{user.role}</span></div>
                  </div>
                </div>
                <div className="d-flex gap-2">
                  {isAdmin && (
                    <Link to="/admin" className="btn-insomate-primary" style={{ padding: '8px 16px', fontSize: '0.86rem' }}>
                      <FiShield /> Admin Dashboard
                    </Link>
                  )}
                  <button type="button" onClick={logout} className="btn btn-outline-danger btn-sm d-inline-flex align-items-center gap-1">
                    <FiLogOut /> Logout
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-4 border p-4">
                <h2 className="h5 fw-bold mb-3 d-flex align-items-center gap-2">
                  <FiPackage color="#087BFF" /> Order History ({orders.length})
                </h2>
                {orders.length === 0 ? (
                  <p className="text-muted small mb-0">You have not placed any orders yet.</p>
                ) : (
                  <div className="table-responsive">
                    <table className="table align-middle small mb-0">
                      <thead>
                        <tr>
                          <th>Order #</th>
                          <th>Date</th>
                          <th>Items</th>
                          <th>Total</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.map((o) => (
                          <tr key={o._id}>
                            <td className="fw-bold">{o.orderNumber}</td>
                            <td>{new Date(o.createdAt).toLocaleDateString()}</td>
                            <td>{o.items.map((i) => `${i.title} (×${i.qty})`).join(', ')}</td>
                            <td className="fw-bold">₹{Number(o.grandTotal).toLocaleString('en-IN')}</td>
                            <td><span className="badge bg-primary">{o.orderStatus}</span></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
