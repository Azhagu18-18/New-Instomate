import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiCheckCircle, FiLock, FiShield } from 'react-icons/fi';
import api from '../api/client';
import SeoHead from '../components/SeoHead';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function CheckoutPage() {
  const { items, subtotal, shippingCharge, grandTotal, clearCart } = useCart();
  const { user } = useAuth();

  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    line1: '',
    line2: '',
    city: 'Coimbatore',
    state: 'Tamil Nadu',
    postalCode: '641001',
    country: 'India',
    paymentMethod: 'upi',
    notes: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const payload = {
        customer: { name: form.name, email: form.email, phone: form.phone },
        shippingAddress: {
          line1: form.line1,
          line2: form.line2,
          city: form.city,
          state: form.state,
          postalCode: form.postalCode,
          country: form.country
        },
        items: items.map((i) => ({ productId: i.productId, qty: i.qty })),
        paymentMethod: form.paymentMethod,
        notes: form.notes
      };
      const res = await api.post('/orders', payload);
      setConfirmedOrder(res.data.order);
      clearCart();
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to place order. Please review your details.');
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmedOrder) {
    return (
      <section className="section-py">
        <SeoHead title="Order Confirmed" description="Your INSOMATE order has been confirmed." canonicalPath="/checkout" />
        <div className="container" style={{ maxWidth: '720px' }}>
          <div className="bg-white rounded-4 border p-4 p-md-5 text-center shadow-sm">
            <div className="trust-icon-box mx-auto mb-3" style={{ backgroundColor: '#DCFCE7', color: '#16A34A' }}>
              <FiCheckCircle size={24} />
            </div>
            <h1 className="section-heading mb-2">Order Confirmed!</h1>
            <p className="text-muted mb-4">
              Thank you, <strong>{confirmedOrder.customer.name}</strong>. Your order reference is{' '}
              <span className="badge" style={{ backgroundColor: '#071426', fontSize: '0.9rem' }}>
                {confirmedOrder.orderNumber}
              </span>
            </p>
            <div className="text-start bg-light rounded-4 p-4 mb-4 small">
              <div className="mb-2"><strong>Delivery To:</strong> {confirmedOrder.shippingAddress.line1}, {confirmedOrder.shippingAddress.city}, {confirmedOrder.shippingAddress.state} - {confirmedOrder.shippingAddress.postalCode}</div>
              <div className="mb-2"><strong>Payment Method:</strong> {confirmedOrder.paymentMethod.toUpperCase()} ({confirmedOrder.paymentStatus})</div>
              <div className="mb-2"><strong>Grand Total:</strong> ₹{Number(confirmedOrder.grandTotal).toLocaleString('en-IN')}</div>
              <hr />
              {confirmedOrder.items.map((it) => (
                <div key={it.sku} className="d-flex justify-content-between">
                  <span>{it.title} × {it.qty}</span>
                  <strong>₹{(it.price * it.qty).toLocaleString('en-IN')}</strong>
                </div>
              ))}
            </div>
            <div className="d-flex flex-wrap justify-content-center gap-3">
              <Link to="/laptops" className="btn-insomate-primary">Continue Shopping</Link>
              <Link to="/account" className="btn-insomate-dark-outline">View My Orders</Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <SeoHead title="Secure Checkout" description="Complete your INSOMATE laptop or desktop order." canonicalPath="/checkout" />
      <section className="section-py">
        <div className="container">
          <h1 className="section-heading mb-4">Secure Checkout</h1>
          {items.length === 0 ? (
            <div className="bg-white rounded-4 border p-5 text-center">
              <p className="text-muted mb-3">Your cart is empty. Add a verified laptop or desktop first.</p>
              <Link to="/laptops" className="btn-insomate-primary">Explore Laptops</Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="row g-4">
              <div className="col-lg-8">
                <div className="bg-white rounded-4 border p-4 mb-4">
                  <h2 className="h5 fw-bold mb-3">1. Customer &amp; Shipping Details</h2>
                  {error && <div className="alert alert-danger small">{error}</div>}
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold">Full Name *</label>
                      <input type="text" name="name" required className="form-control" value={form.name} onChange={handleChange} />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold">Email Address *</label>
                      <input type="email" name="email" required className="form-control" value={form.email} onChange={handleChange} />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold">Phone / WhatsApp *</label>
                      <input type="tel" name="phone" required className="form-control" value={form.phone} onChange={handleChange} />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold">Postal PIN Code *</label>
                      <input type="text" name="postalCode" required className="form-control" value={form.postalCode} onChange={handleChange} />
                    </div>
                    <div className="col-12">
                      <label className="form-label small fw-semibold">Street Address *</label>
                      <input type="text" name="line1" required className="form-control" placeholder="Door No, Street, Landmark" value={form.line1} onChange={handleChange} />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold">City *</label>
                      <input type="text" name="city" required className="form-control" value={form.city} onChange={handleChange} />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold">State *</label>
                      <input type="text" name="state" required className="form-control" value={form.state} onChange={handleChange} />
                    </div>
                    <div className="col-12">
                      <label className="form-label small fw-semibold">Order / Delivery Notes (Optional)</label>
                      <textarea name="notes" rows="2" className="form-control" value={form.notes} onChange={handleChange} />
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-4 border p-4">
                  <h2 className="h5 fw-bold mb-3">2. Payment Gateway Selection</h2>
                  <div className="row g-2">
                    {[
                      { id: 'upi', label: 'UPI (GPay / PhonePe / BHIM)' },
                      { id: 'card', label: 'Credit / Debit Card' },
                      { id: 'netbanking', label: 'Corporate NetBanking' },
                      { id: 'cod', label: 'Pay on Delivery (Verified Orders)' }
                    ].map((pm) => (
                      <div key={pm.id} className="col-sm-6">
                        <label
                          className="d-flex align-items-center gap-2 p-3 rounded-3 border w-100"
                          style={{
                            cursor: 'pointer',
                            borderColor: form.paymentMethod === pm.id ? '#087BFF' : '#E2E8F0',
                            backgroundColor: form.paymentMethod === pm.id ? 'rgba(8,123,255,0.06)' : '#FFFFFF'
                          }}
                        >
                          <input
                            type="radio"
                            name="paymentMethod"
                            value={pm.id}
                            checked={form.paymentMethod === pm.id}
                            onChange={handleChange}
                          />
                          <span className="small fw-semibold">{pm.label}</span>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="col-lg-4">
                <div className="bg-white rounded-4 border p-4 sticky-lg-top" style={{ top: '90px' }}>
                  <h2 className="h5 fw-bold mb-3">Order Summary</h2>
                  <div className="d-flex flex-column gap-2 mb-3 small">
                    {items.map((it) => (
                      <div key={it.productId} className="d-flex justify-content-between gap-2">
                        <span className="text-truncate">{it.title} × {it.qty}</span>
                        <span className="fw-semibold flex-shrink-0">₹{(it.price * it.qty).toLocaleString('en-IN')}</span>
                      </div>
                    ))}
                  </div>
                  <hr />
                  <div className="d-flex justify-content-between mb-2 small">
                    <span className="text-muted">Subtotal</span>
                    <span>₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="d-flex justify-content-between mb-2 small">
                    <span className="text-muted">Insured Shipping</span>
                    <span>{shippingCharge === 0 ? 'FREE' : `₹${shippingCharge}`}</span>
                  </div>
                  <div className="d-flex justify-content-between align-items-baseline mt-3 mb-4">
                    <span className="fw-bold">Grand Total</span>
                    <span className="fs-4 fw-bold font-heading">₹{grandTotal.toLocaleString('en-IN')}</span>
                  </div>
                  <button type="submit" disabled={submitting} className="btn-insomate-primary w-100 mb-3">
                    <FiLock /> {submitting ? 'Processing Order...' : 'Confirm & Place Order'}
                  </button>
                  <div className="small text-muted d-flex align-items-center justify-content-center gap-1">
                    <FiShield color="#087BFF" /> Server-verified pricing &amp; 6-month warranty
                  </div>
                </div>
              </div>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
