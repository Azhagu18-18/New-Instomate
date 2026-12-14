import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  FiBatteryCharging,
  FiCheck,
  FiCheckCircle,
  FiCpu,
  FiHeart,
  FiShield,
  FiShoppingCart,
  FiSliders,
  FiZap
} from 'react-icons/fi';
import api from '../api/client';
import SeoHead from '../components/SeoHead';
import OptimizedImage from '../components/OptimizedImage';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useCompare } from '../context/CompareContext';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { items, addItem } = useCart();
  const { toggleWishlist, isWishlisted } = useAuth();
  const { toggleCompare, isCompared } = useCompare();

  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [zoomPos, setZoomPos] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setActiveIdx(0);
    api
      .get(`/products/${slug}`)
      .then((res) => {
        if (!mounted) return;
        setProduct(res.data.product);
        setRelated(res.data.related || []);
        setError('');
      })
      .catch(() => {
        if (mounted) setError('Product not found.');
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="container section-py">
        <div className="row g-4">
          <div className="col-lg-6"><div className="skeleton-box" style={{ height: '420px' }} /></div>
          <div className="col-lg-6"><div className="skeleton-box" style={{ height: '420px' }} /></div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container section-py text-center">
        <h1 className="section-heading mb-3">Device Unavailable</h1>
        <p className="text-muted mb-4">{error || 'This product could not be located.'}</p>
        <Link to="/laptops" className="btn-insomate-primary">Browse All Laptops</Link>
      </div>
    );
  }

  const activeImg = product.images?.[activeIdx];
  const cartQty = items.find((i) => i.productId === product._id)?.qty || 0;
  const atMaxStock = product.stock === 0 || cartQty >= product.stock;
  const discountPct =
    product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    sku: product.sku,
    brand: { '@type': 'Brand', name: product.brand },
    description: product.description,
    image: activeImg?.src960 || activeImg?.url,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: product.price,
      availability: product.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock'
    }
  };

  return (
    <>
      <SeoHead
        title={product.title}
        description={product.shortDescription || product.description}
        canonicalPath={`/laptops/${product.slug}`}
        ogImage={activeImg?.src960 || activeImg?.url}
        jsonLd={productJsonLd}
      />

      <section className="section-py">
        <div className="container">
          <nav aria-label="Breadcrumb" className="mb-4 small">
            <Link to="/" className="text-decoration-none text-muted">Home</Link>
            <span className="mx-2 text-muted">/</span>
            <Link to="/laptops" className="text-decoration-none text-muted">Laptops</Link>
            <span className="mx-2 text-muted">/</span>
            <span className="fw-semibold">{product.title}</span>
          </nav>

          <div className="row g-5">
            {/* Multi-photo Gallery + Interactive Hover Zoom */}
            <div className="col-lg-6">
              <div
                className="position-relative bg-white rounded-4 border overflow-hidden mb-3"
                style={{ aspectRatio: '4 / 3', cursor: 'zoom-in' }}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const x = ((e.clientX - rect.left) / rect.width) * 100;
                  const y = ((e.clientY - rect.top) / rect.height) * 100;
                  setZoomPos({ x, y });
                }}
                onMouseLeave={() => setZoomPos(null)}
              >
                <div
                  className="w-100 h-100"
                  style={
                    zoomPos
                      ? {
                          transform: 'scale(1.65)',
                          transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                          transition: 'transform 0.08s ease-out'
                        }
                      : { transition: 'transform 0.25s ease' }
                  }
                >
                  <OptimizedImage image={activeImg} alt={activeImg?.alt || product.title} eager />
                </div>
                <span className="product-grade-badge">{product.conditionGrade}</span>
              </div>

              {activeImg?.role && (
                <div className="small text-muted mb-2">
                  View: <strong>{activeImg.role}</strong> (hover image to zoom)
                </div>
              )}

              <div className="d-flex flex-wrap gap-2">
                {product.images?.map((img, idx) => (
                  <button
                    key={img.url + idx}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className="p-0 rounded-3 overflow-hidden bg-white"
                    style={{
                      width: 84,
                      height: 68,
                      border: idx === activeIdx ? '2.5px solid #087BFF' : '1px solid #CBD5E1'
                    }}
                    aria-label={`View photo ${idx + 1}: ${img.role || product.title}`}
                  >
                    <img src={img.src480 || img.url} alt={img.alt} className="w-100 h-100 object-fit-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Specifications & Purchase Actions */}
            <div className="col-lg-6">
              <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
                <span className="badge" style={{ backgroundColor: '#071426' }}>{product.brand}</span>
                <span className="badge" style={{ backgroundColor: '#087BFF' }}>{product.conditionGrade}</span>
                <span className="badge bg-light text-dark border">SKU: {product.sku}</span>
              </div>

              <h1 className="h2 fw-bold mb-2">{product.title}</h1>
              <p className="text-muted mb-3">{product.description}</p>

              <div className="d-flex align-items-baseline gap-3 mb-4">
                <span className="display-6 fw-bold font-heading" style={{ color: '#071426' }}>
                  ₹{Number(product.price).toLocaleString('en-IN')}
                </span>
                {product.originalPrice > product.price && (
                  <>
                    <span className="text-decoration-line-through text-muted fs-5">
                      ₹{Number(product.originalPrice).toLocaleString('en-IN')}
                    </span>
                    <span className="badge bg-success">Save {discountPct}%</span>
                  </>
                )}
              </div>

              <div className="d-flex flex-wrap gap-2 mb-4">
                <button
                  type="button"
                  disabled={atMaxStock}
                  onClick={() => addItem(product, 1)}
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

                <button
                  type="button"
                  disabled={product.stock === 0}
                  onClick={() => {
                    addItem(product, 1);
                    navigate('/checkout');
                  }}
                  className="btn-insomate-dark-outline"
                >
                  <FiZap /> Buy Now
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product._id)}
                  className="btn btn-outline-secondary rounded-3"
                  aria-label="Toggle wishlist"
                >
                  <FiHeart fill={isWishlisted(product._id) ? '#087BFF' : 'none'} color={isWishlisted(product._id) ? '#087BFF' : 'currentColor'} />
                </button>

                <button
                  type="button"
                  onClick={() => toggleCompare(product)}
                  className={`btn rounded-3 ${isCompared(product._id) ? 'btn-primary' : 'btn-outline-secondary'}`}
                >
                  <FiSliders /> {isCompared(product._id) ? 'In Compare' : 'Compare'}
                </button>
              </div>

              {/* Key Transparency Box */}
              <div className="bg-white rounded-4 border p-4 mb-4">
                <h2 className="h6 fw-bold mb-3 d-flex align-items-center gap-2">
                  <FiCpu color="#087BFF" /> Verified Hardware Specifications
                </h2>
                <div className="row g-2 small">
                  <div className="col-sm-6"><strong>Processor:</strong> {product.processor}</div>
                  <div className="col-sm-6"><strong>Memory:</strong> {product.ram}</div>
                  <div className="col-sm-6"><strong>Storage:</strong> {product.storage}</div>
                  <div className="col-sm-6"><strong>Display:</strong> {product.display}</div>
                  <div className="col-sm-6"><strong>Operating System:</strong> {product.os}</div>
                  <div className="col-sm-6"><strong>Stock:</strong> {product.stock > 0 ? `${product.stock} Ready to Ship` : 'Out of Stock'}</div>
                  <div className="col-12"><strong>Ports:</strong> {(product.ports || []).join(', ')}</div>
                </div>
              </div>

              <div className="bg-white rounded-4 border p-4">
                <h2 className="h6 fw-bold mb-3 d-flex align-items-center gap-2">
                  <FiShield color="#087BFF" /> Condition, Battery &amp; Inspection Report
                </h2>
                <p className="small text-muted mb-2">{product.conditionNotes}</p>
                <div className="d-flex flex-wrap gap-3 small fw-semibold mb-3">
                  <span className="d-inline-flex align-items-center gap-1" style={{ color: '#059669' }}>
                    <FiBatteryCharging /> {product.batteryHealth}
                  </span>
                  <span className="d-inline-flex align-items-center gap-1" style={{ color: '#087BFF' }}>
                    <FiShield /> {product.warrantyMonths} Months Hardware Warranty
                  </span>
                </div>
                <ul className="list-unstyled mb-0 small d-flex flex-column gap-1">
                  {(product.inspectionChecklist || []).map((check) => (
                    <li key={check} className="d-flex align-items-center gap-2">
                      <FiCheckCircle color="#059669" className="flex-shrink-0" />
                      <span>{check}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Related Products */}
          {related.length > 0 && (
            <div className="mt-5 pt-4 border-top">
              <h2 className="section-heading mb-4">Related Inspected Systems</h2>
              <div className="row g-3 g-md-4">
                {related.map((item) => (
                  <div key={item._id} className="col-12 col-sm-6 col-md-4 col-xl-3">
                    <ProductCard product={item} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
