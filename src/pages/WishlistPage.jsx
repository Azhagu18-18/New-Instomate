import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiHeart } from 'react-icons/fi';
import api from '../api/client';
import SeoHead from '../components/SeoHead';
import ProductCard from '../components/ProductCard';
import { useAuth } from '../context/AuthContext';

export default function WishlistPage() {
  const { wishlistIds } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/products?limit=50')
      .then((res) => {
        const all = res.data.products || [];
        setProducts(all.filter((p) => wishlistIds.includes(p._id)));
      })
      .finally(() => setLoading(false));
  }, [wishlistIds]);

  return (
    <>
      <SeoHead title="Saved Wishlist" description="Your saved INSOMATE laptops and desktops." canonicalPath="/wishlist" />
      <section className="section-py">
        <div className="container">
          <h1 className="section-heading mb-4">Saved Wishlist ({products.length})</h1>
          {loading ? (
            <p className="text-muted">Loading wishlist...</p>
          ) : products.length === 0 ? (
            <div className="bg-white rounded-4 border p-5 text-center">
              <div className="trust-icon-box mx-auto mb-3"><FiHeart /></div>
              <h2 className="h5 fw-bold mb-2">No Saved Devices Yet</h2>
              <p className="text-muted small mb-4">Tap the heart icon on any laptop or desktop to save it here.</p>
              <Link to="/laptops" className="btn-insomate-primary">Explore Inventory</Link>
            </div>
          ) : (
            <div className="row g-3 g-md-4">
              {products.map((p) => (
                <div key={p._id} className="col-12 col-sm-6 col-md-4 col-xl-3">
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
