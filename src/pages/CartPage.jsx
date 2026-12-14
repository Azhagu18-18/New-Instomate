import { Link } from 'react-router-dom';
import { FiArrowRight, FiMinus, FiPlus, FiShoppingBag, FiTrash2 } from 'react-icons/fi';
import SeoHead from '../components/SeoHead';
import { useCart } from '../context/CartContext';

export default function CartPage() {
  const { items, subtotal, shippingCharge, grandTotal, updateQty, removeItem } = useCart();

  return (
    <>
      <SeoHead
        title="Shopping Cart"
        description="Review your selected INSOMATE laptops and desktops before secure checkout."
        canonicalPath="/cart"
      />

      <section className="section-py">
        <div className="container">
          <h1 className="section-heading mb-4">Your Shopping Cart</h1>

          {items.length === 0 ? (
            <div className="bg-white rounded-4 border p-5 text-center">
              <div className="trust-icon-box mx-auto mb-3"><FiShoppingBag /></div>
              <h2 className="h5 fw-bold mb-2">Your Cart is Currently Empty</h2>
              <p className="text-muted small mb-4">Explore our inspected HP EliteBook, Dell Latitude, and OptiPlex systems.</p>
              <Link to="/laptops" className="btn-insomate-primary">Browse Laptops</Link>
            </div>
          ) : (
            <div className="row g-4">
              <div className="col-lg-8">
                <div className="bg-white rounded-4 border p-3 p-md-4 d-flex flex-column gap-3">
                  {items.map((item) => (
                    <div
                      key={item.productId}
                      className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3 pb-3 border-bottom"
                    >
                      <div className="d-flex align-items-center gap-3">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="rounded-3 object-fit-cover flex-shrink-0"
                          style={{ width: 88, height: 68 }}
                        />
                        <div>
                          <div className="small fw-bold" style={{ color: '#087BFF' }}>{item.brand} • {item.conditionGrade}</div>
                          <Link to={`/laptops/${item.slug}`} className="fw-bold text-dark text-decoration-none">
                            {item.title}
                          </Link>
                          <div className="small text-muted">SKU: {item.sku}</div>
                        </div>
                      </div>

                      <div className="d-flex align-items-center justify-content-between gap-3">
                        <div className="input-group input-group-sm" style={{ width: '112px' }}>
                          <button
                            type="button"
                            className="btn btn-outline-secondary"
                            onClick={() => updateQty(item.productId, item.qty - 1)}
                            aria-label="Decrease quantity"
                          >
                            <FiMinus size={12} />
                          </button>
                          <input
                            type="text"
                            readOnly
                            className="form-control text-center fw-bold"
                            value={item.qty}
                            aria-label="Quantity"
                          />
                          <button
                            type="button"
                            className="btn btn-outline-secondary"
                            onClick={() => updateQty(item.productId, item.qty + 1)}
                            aria-label="Increase quantity"
                          >
                            <FiPlus size={12} />
                          </button>
                        </div>

                        <div className="fw-bold font-heading" style={{ minWidth: '105px', textAlign: 'right' }}>
                          ₹{(item.price * item.qty).toLocaleString('en-IN')}
                        </div>

                        <button
                          type="button"
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => removeItem(item.productId)}
                          aria-label={`Remove ${item.title}`}
                        >
                          <FiTrash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="col-lg-4">
                <div className="bg-white rounded-4 border p-4">
                  <h2 className="h5 fw-bold mb-3">Order Summary</h2>
                  <div className="d-flex justify-content-between mb-2 small">
                    <span className="text-muted">Subtotal</span>
                    <span className="fw-semibold">₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="d-flex justify-content-between mb-2 small">
                    <span className="text-muted">Insured Shipping</span>
                    <span className="fw-semibold">
                      {shippingCharge === 0 ? <span className="text-success">FREE</span> : `₹${shippingCharge}`}
                    </span>
                  </div>
                  {subtotal > 0 && subtotal < 25000 && (
                    <div className="small text-muted mb-2">
                      Add ₹{(25000 - subtotal).toLocaleString('en-IN')} more for free insured shipping.
                    </div>
                  )}
                  <hr />
                  <div className="d-flex justify-content-between align-items-baseline mb-4">
                    <span className="fw-bold">Grand Total</span>
                    <span className="fs-4 fw-bold font-heading" style={{ color: '#071426' }}>
                      ₹{grandTotal.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <Link to="/checkout" className="btn-insomate-primary w-100">
                    Proceed to Checkout <FiArrowRight />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
