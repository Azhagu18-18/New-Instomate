import { Link } from 'react-router-dom';
import { FiCheck, FiCpu, FiEye, FiHardDrive, FiHeart, FiShoppingCart, FiSliders } from 'react-icons/fi';
import OptimizedImage from './OptimizedImage';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useCompare } from '../context/CompareContext';

export default function ProductCard({ product, onQuickView }) {
  const { items, addItem } = useCart();
  const { toggleWishlist, isWishlisted } = useAuth();
  const { toggleCompare, isCompared } = useCompare();

  const cartItem = items.find((i) => i.productId === product._id);
  const cartQty = cartItem?.qty || 0;
  const atMaxStock = product.stock === 0 || cartQty >= product.stock;

  const wishlisted = isWishlisted(product._id);
  const compared = isCompared(product._id);
  const discountPct =
    product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  const handleAdd = () => {
    if (atMaxStock) return;
    addItem(product, 1);
  };

  return (
    <article className="product-card">
      <div className="product-card-media">
        <Link to={`/laptops/${product.slug}`} className="d-block w-100 h-100">
          <OptimizedImage image={product.images?.[0]} alt={product.title} />
        </Link>
        <span className="product-grade-badge">{product.conditionGrade}</span>
        {discountPct > 0 && <span className="product-discount-badge">-{discountPct}%</span>}

        {/* Action Overlay Buttons */}
        <div
          className="position-absolute bottom-0 end-0 p-2 d-flex gap-1"
          style={{ zIndex: 2 }}
        >
          <button
            type="button"
            className="btn btn-sm rounded-circle d-flex align-items-center justify-content-center"
            style={{
              width: 34,
              height: 34,
              backgroundColor: wishlisted ? '#087BFF' : 'rgba(7, 20, 38, 0.85)',
              color: '#FFFFFF',
              border: '1px solid rgba(197, 204, 214, 0.35)'
            }}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            title="Wishlist"
            onClick={() => toggleWishlist(product._id)}
          >
            <FiHeart size={15} fill={wishlisted ? '#FFFFFF' : 'none'} />
          </button>

          <button
            type="button"
            className="btn btn-sm rounded-circle d-flex align-items-center justify-content-center"
            style={{
              width: 34,
              height: 34,
              backgroundColor: compared ? '#087BFF' : 'rgba(7, 20, 38, 0.85)',
              color: '#FFFFFF',
              border: '1px solid rgba(197, 204, 214, 0.35)'
            }}
            aria-label="Compare laptop"
            title="Compare (up to 3)"
            onClick={() => toggleCompare(product)}
          >
            <FiSliders size={14} />
          </button>

          {onQuickView && (
            <button
              type="button"
              className="btn btn-sm rounded-circle d-flex align-items-center justify-content-center"
              style={{
                width: 34,
                height: 34,
                backgroundColor: 'rgba(7, 20, 38, 0.85)',
                color: '#FFFFFF',
                border: '1px solid rgba(197, 204, 214, 0.35)'
              }}
              aria-label={`Quick view ${product.title}`}
              title="Quick View"
              onClick={() => onQuickView(product)}
            >
              <FiEye size={15} />
            </button>
          )}
        </div>
      </div>

      <div className="p-3 p-md-4 d-flex flex-column flex-grow-1">
        <div className="d-flex align-items-center justify-content-between mb-1">
          <span className="text-uppercase fw-bold" style={{ fontSize: '0.72rem', color: '#087BFF', letterSpacing: '0.06em' }}>
            {product.brand}
          </span>
          <span style={{ fontSize: '0.74rem', color: product.stock > 0 ? '#059669' : '#DC2626', fontWeight: 600 }}>
            {product.stock > 0 ? `${product.stock} In Stock` : 'Out of Stock'}
          </span>
        </div>

        <h3 className="h6 fw-bold mb-2" style={{ minHeight: '2.6em', lineHeight: 1.35 }}>
          <Link to={`/laptops/${product.slug}`} className="text-decoration-none" style={{ color: '#182230' }}>
            {product.title}
          </Link>
        </h3>

        <div className="d-flex flex-wrap gap-1 mb-3">
          <span className="spec-chip">
            <FiCpu size={12} color="#087BFF" /> {product.processorFamily}
          </span>
          <span className="spec-chip">{product.ram}</span>
          <span className="spec-chip">
            <FiHardDrive size={12} color="#087BFF" /> {product.storage}
          </span>
        </div>

        <div className="mt-auto pt-2 border-top d-flex flex-wrap align-items-center justify-content-between gap-2">
          <div>
            <div className="fw-bold font-heading" style={{ fontSize: '1.18rem', color: '#071426' }}>
              ₹{Number(product.price).toLocaleString('en-IN')}
            </div>
            {product.originalPrice > product.price && (
              <div className="text-decoration-line-through small" style={{ color: '#667085' }}>
                ₹{Number(product.originalPrice).toLocaleString('en-IN')}
              </div>
            )}
          </div>

          <button
            type="button"
            disabled={atMaxStock}
            onClick={handleAdd}
            title={cartQty > 0 ? `${cartQty} in cart — click to add another` : 'Add to Cart'}
            className="btn-insomate-primary btn-add-cart"
            style={
              cartQty > 0
                ? { backgroundColor: '#059669', borderColor: '#059669' }
                : undefined
            }
          >
            {cartQty > 0 ? (
              <>
                <FiCheck size={15} /> Added ({cartQty})
              </>
            ) : (
              <>
                <FiShoppingCart size={15} /> Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
