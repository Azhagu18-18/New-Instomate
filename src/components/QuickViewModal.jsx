import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiBatteryCharging, FiCheck, FiCheckCircle, FiShield, FiShoppingCart, FiX } from 'react-icons/fi';
import OptimizedImage from './OptimizedImage';
import { useCart } from '../context/CartContext';

export default function QuickViewModal({ product, onClose }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const { items, addItem } = useCart();

  if (!product) return null;
  const cartQty = items.find((i) => i.productId === product._id)?.qty || 0;
  const atMaxStock = product.stock === 0 || cartQty >= product.stock;

  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3"
      style={{ zIndex: 1100, backgroundColor: 'rgba(7, 20, 38, 0.78)', backdropFilter: 'blur(6px)' }}
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view ${product.title}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="bg-white rounded-4 shadow-lg overflow-hidden position-relative"
        style={{ maxWidth: '880px', width: '100%', maxHeight: '90vh', overflowY: 'auto' }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="btn btn-light rounded-circle position-absolute top-0 end-0 m-3"
          style={{ zIndex: 5, width: 38, height: 38 }}
        >
          <FiX size={18} />
        </button>

        <div className="row g-0">
          <div className="col-md-6 p-4 bg-light d-flex flex-column gap-3">
            <div className="rounded-3 overflow-hidden" style={{ aspectRatio: '4 / 3', backgroundColor: '#E8EDF5' }}>
              <OptimizedImage image={product.images?.[activeIdx]} alt={product.title} eager />
            </div>
            {product.images?.length > 1 && (
              <div className="d-flex gap-2 overflow-auto">
                {product.images.map((img, idx) => (
                  <button
                    key={img.url + idx}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className="p-0 border rounded-2 overflow-hidden flex-shrink-0"
                    style={{
                      width: 64,
                      height: 52,
                      borderColor: idx === activeIdx ? '#087BFF' : '#CBD5E1',
                      borderWidth: idx === activeIdx ? 2 : 1
                    }}
                  >
                    <img src={img.src480 || img.url} alt={img.alt} className="w-100 h-100 object-fit-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="col-md-6 p-4 d-flex flex-column">
            <div className="d-flex align-items-center gap-2 mb-2">
              <span className="badge" style={{ backgroundColor: '#071426' }}>{product.brand}</span>
              <span className="badge" style={{ backgroundColor: '#087BFF' }}>{product.conditionGrade}</span>
            </div>
            <h4 className="fw-bold mb-2">{product.title}</h4>
            <p className="small mb-3" style={{ color: '#667085' }}>{product.shortDescription}</p>

            <div className="d-flex align-items-baseline gap-2 mb-3">
              <span className="fs-3 fw-bold font-heading" style={{ color: '#071426' }}>
                ₹{Number(product.price).toLocaleString('en-IN')}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-decoration-line-through text-muted">
                  ₹{Number(product.originalPrice).toLocaleString('en-IN')}
                </span>
              )}
            </div>

            <div className="p-3 rounded-3 mb-3 small" style={{ backgroundColor: '#F5F7FA' }}>
              <div className="mb-1"><strong>Processor:</strong> {product.processor}</div>
              <div className="mb-1"><strong>Memory &amp; Storage:</strong> {product.ram} • {product.storage}</div>
              <div className="mb-1 d-flex align-items-center gap-1">
                <FiBatteryCharging color="#087BFF" /> <strong>Battery / Power:</strong> {product.batteryHealth}
              </div>
              <div className="d-flex align-items-center gap-1">
                <FiShield color="#087BFF" /> <strong>Warranty:</strong> {product.warrantyMonths} Months Hardware Warranty
              </div>
            </div>

            <div className="d-flex align-items-center gap-2 small mb-4" style={{ color: '#059669', fontWeight: 600 }}>
              <FiCheckCircle /> Multi-Stage Inspected &amp; Ready for Dispatch ({product.stock} available)
            </div>

            <div className="mt-auto d-flex flex-wrap gap-2">
              <button
                type="button"
                className="btn-insomate-primary btn-add-cart flex-grow-1"
                disabled={atMaxStock}
                style={
                  cartQty > 0
                    ? { backgroundColor: '#059669', borderColor: '#059669' }
                    : undefined
                }
                onClick={() => {
                  addItem(product, 1);
                  onClose();
                }}
              >
                {cartQty > 0 ? (
                  <>
                    <FiCheck size={15} /> Added ({cartQty}) — Add +1
                  </>
                ) : (
                  <>
                    <FiShoppingCart size={15} /> Add to Cart
                  </>
                )}
              </button>
              <Link
                to={`/laptops/${product.slug}`}
                className="btn-insomate-dark-outline"
                onClick={onClose}
              >
                Full Details
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
