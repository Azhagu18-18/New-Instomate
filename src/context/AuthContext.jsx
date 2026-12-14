import { createContext, useContext, useEffect, useState } from 'react';
import api from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [guestWishlist, setGuestWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('insomate_wishlist') || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const token = localStorage.getItem('insomate_token');
    if (!token) {
      setLoading(false);
      return;
    }
    api
      .get('/auth/me')
      .then((res) => setUser(res.data.user))
      .catch(() => {
        localStorage.removeItem('insomate_token');
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    localStorage.setItem('insomate_wishlist', JSON.stringify(guestWishlist));
  }, [guestWishlist]);

  async function login(email, password) {
    const res = await api.post('/auth/login', { email, password });
    localStorage.setItem('insomate_token', res.data.token);
    setUser(res.data.user);
    return res.data.user;
  }

  async function register(payload) {
    const res = await api.post('/auth/register', payload);
    localStorage.setItem('insomate_token', res.data.token);
    setUser(res.data.user);
    return res.data.user;
  }

  function logout() {
    localStorage.removeItem('insomate_token');
    setUser(null);
  }

  async function toggleWishlist(productId) {
    if (user) {
      const res = await api.post(`/auth/wishlist/${productId}`);
      setUser((prev) => ({ ...prev, wishlist: res.data.wishlist }));
      return res.data.added;
    }
    const exists = guestWishlist.includes(productId);
    setGuestWishlist((prev) => (exists ? prev.filter((id) => id !== productId) : [...prev, productId]));
    return !exists;
  }

  function isWishlisted(productId) {
    if (user && Array.isArray(user.wishlist)) {
      return user.wishlist.some((item) => (item._id || item) === productId);
    }
    return guestWishlist.includes(productId);
  }

  const wishlistIds =
    user && Array.isArray(user.wishlist) ? user.wishlist.map((item) => item._id || item) : guestWishlist;

  const isAdmin = user && ['admin', 'superadmin', 'editor'].includes(user.role);

  return (
    <AuthContext.Provider
      value={{ user, loading, isAdmin, login, register, logout, toggleWishlist, isWishlisted, wishlistIds }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
