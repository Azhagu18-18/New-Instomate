import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  FiArrowRight,
  FiChevronDown,
  FiHeart,
  FiMenu,
  FiPhone,
  FiSearch,
  FiShoppingCart,
  FiSliders,
  FiUser,
  FiX
} from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import api from '../api/client';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useCompare } from '../context/CompareContext';

const NAV_ITEMS = [
  {
    key: 'home',
    label: 'Home',
    to: '/'
  },
  {
    key: 'laptops',
    label: 'Laptops',
    to: '/laptops',
    pill: 'Shop',
    dropdown: [
      { label: 'All Laptops', to: '/laptops', tag: 'All' },
      { label: 'Business Laptops', to: '/laptops?category=Business+Laptops', tag: 'Pro' },
      { label: 'Student Laptops', to: '/laptops?category=Student+Laptops', tag: 'Value' },
      { label: 'Professional Laptops', to: '/laptops?category=Professional+Laptops' },
      { label: 'Refurbished Laptops', to: '/laptops?category=Refurbished+Laptops' },
      { label: 'Best Deals', to: '/laptops?bestDeal=true', tag: 'Save' }
    ]
  },
  {
    key: 'categories',
    label: 'Categories',
    to: '/categories',
    pill: '6',
    dropdown: [
      { label: 'HP', to: '/laptops?brand=HP', tag: 'In Stock' },
      { label: 'Dell', to: '/laptops?brand=Dell', tag: 'In Stock' },
      { label: 'Lenovo', to: '/laptops?brand=Lenovo', tag: 'Incoming' },
      { label: 'Acer', to: '/laptops?brand=Acer', tag: 'Incoming' },
      { label: 'ASUS', to: '/laptops?brand=ASUS', tag: 'Incoming' },
      { label: 'Desktop Computers', to: '/laptops?brand=Desktop+Computers', tag: 'Bulk' }
    ]
  },
  {
    key: 'about',
    label: 'About Us',
    to: '/about',
    dropdown: [
      { label: 'Our Story', to: '/about#story' },
      { label: 'Quality Assurance', to: '/about#quality' },
      { label: 'Our Process', to: '/about#process' }
    ]
  },
  {
    key: 'academy',
    label: 'Digital Academy',
    to: '/academy',
    pill: 'Courses',
    dropdown: [
      { label: 'SEO Training', to: '/academy/seo-training', tag: '8 Wks' },
      { label: 'Digital Marketing', to: '/academy/digital-marketing', tag: '10 Wks' },
      { label: 'Course Curriculum', to: '/academy#curriculum' },
      { label: 'Student Enquiry', to: '/academy#enquiry', tag: 'Apply' }
    ]
  },
  {
    key: 'contact',
    label: 'Contact',
    to: '/contact'
  }
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMobileSub, setOpenMobileSub] = useState(null);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const navRef = useRef(null);
  const searchRef = useRef(null);
  const searchBtnRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { itemCount } = useCart();
  const { user, isAdmin, wishlistIds } = useAuth();
  const { compareList } = useCompare();

  useEffect(() => {
    setActiveDropdown(null);
    setMobileOpen(false);
    setOpenMobileSub(null);
    setSearchOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setActiveDropdown(null);
      }
      if (
        searchRef.current &&
        !searchRef.current.contains(e.target) &&
        !(searchBtnRef.current && searchBtnRef.current.contains(e.target))
      ) {
        setSearchOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveDropdown(null);
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('touchstart', handleOutsideClick, { passive: true });
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('touchstart', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!searchOpen) return;
    const q = searchTerm.trim();
    if (!q) {
      setSearchResults([]);
      setSearchLoading(false);
      return;
    }
    let active = true;
    setSearchLoading(true);
    const timer = setTimeout(() => {
      api
        .get(`/products?search=${encodeURIComponent(q)}&limit=6`)
        .then((res) => {
          if (active) setSearchResults(res.data.products || []);
        })
        .catch(() => {
          if (active) setSearchResults([]);
        })
        .finally(() => {
          if (active) setSearchLoading(false);
        });
    }, 180);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [searchTerm, searchOpen]);

  const handleToggleDropdown = (key) => {
    setActiveDropdown((prev) => (prev === key ? null : key));
  };

  const handleDropdownItemClick = (path) => {
    setActiveDropdown(null);
    setMobileOpen(false);
    setOpenMobileSub(null);
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    navigate(path);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    setSearchOpen(false);
    setMobileOpen(false);
    setActiveDropdown(null);
    navigate(`/laptops?search=${encodeURIComponent(searchTerm.trim())}`);
  };

  const isMenuActive = (item) => {
    if (item.to === '/') return location.pathname === '/';
    return location.pathname.startsWith(item.to);
  };

  return (
    <>
      <header className="insomate-navbar">
        <div className="navbar-inner-container">
          <div className="d-flex align-items-center justify-content-between gap-3">
            {/* Primary Navbar Brand Lockup (Left) */}
            <Link
              to="/"
              className="navbar-brand-lockup"
              aria-label="INSOMATE Home"
              onClick={() => setActiveDropdown(null)}
            >
              <img
                src="/assets/brand/insomate-mark.webp"
                alt="INSOMATE brand mark"
                className="navbar-brand-icon"
              />
              <div className="navbar-brand-wordmark">
                <span className="navbar-brand-title">INSOMATE</span>
                <span className="navbar-brand-tagline">GROWTH • SUCCESS • RESULTS</span>
              </div>
            </Link>

            {/* Desktop Six Main Menus (Center) */}
            <nav ref={navRef} className="d-none d-xl-block" aria-label="Primary Navigation">
              <ul className="nav-menu-list">
                {NAV_ITEMS.map((item) => {
                  const active = isMenuActive(item);
                  const isOpen = activeDropdown === item.key;

                  if (!item.dropdown) {
                    return (
                      <li key={item.key} className="nav-menu-item">
                        <NavLink
                          to={item.to}
                          end={item.to === '/'}
                          className={`nav-menu-link ${active ? 'active' : ''}`}
                          onClick={() => setActiveDropdown(null)}
                        >
                          <span>{item.label}</span>
                        </NavLink>
                      </li>
                    );
                  }

                  return (
                    <li key={item.key} className={`nav-menu-item ${isOpen ? 'open' : ''}`}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-haspopup="menu"
                        className={`nav-menu-link ${active ? 'active' : ''}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleToggleDropdown(item.key);
                        }}
                      >
                        <span>{item.label}</span>
                        {item.pill && <span className="nav-pill-tag">{item.pill}</span>}
                        <FiChevronDown
                          size={14}
                          aria-hidden="true"
                          style={{
                            transform: isOpen ? 'rotate(180deg)' : 'none',
                            transition: 'transform 0.2s ease'
                          }}
                        />
                      </button>

                      <div className="nav-dropdown-panel" role="menu">
                        {item.dropdown.map((sub) => (
                          <button
                            key={sub.label}
                            type="button"
                            className="nav-dropdown-link"
                            role="menuitem"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDropdownItemClick(sub.to);
                            }}
                          >
                            <span>{sub.label}</span>
                            {sub.tag && (
                              <span
                                className="nav-pill-tag"
                                style={{ fontSize: '0.64rem', padding: '2px 8px' }}
                              >
                                {sub.tag}
                              </span>
                            )}
                          </button>
                        ))}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Right Utility Controls */}
            <div className="d-flex align-items-center gap-2 flex-shrink-0">
              <button
                ref={searchBtnRef}
                type="button"
                className="nav-icon-btn"
                aria-label="Search laptops"
                aria-expanded={searchOpen}
                onClick={() => {
                  setActiveDropdown(null);
                  setSearchOpen((s) => !s);
                }}
              >
                <FiSearch size={17} />
              </button>

              <Link
                to="/compare"
                className="nav-icon-btn d-none d-sm-inline-flex"
                aria-label="Compare laptops"
                onClick={() => setActiveDropdown(null)}
              >
                <FiSliders size={16} />
                {compareList.length > 0 && <span className="nav-badge-count">{compareList.length}</span>}
              </Link>

              <Link
                to="/wishlist"
                className="nav-icon-btn d-none d-sm-inline-flex"
                aria-label="Wishlist"
                onClick={() => setActiveDropdown(null)}
              >
                <FiHeart size={16} />
                {wishlistIds.length > 0 && <span className="nav-badge-count">{wishlistIds.length}</span>}
              </Link>

              <Link
                to="/cart"
                className="nav-icon-btn"
                aria-label="Shopping cart"
                onClick={() => setActiveDropdown(null)}
              >
                <FiShoppingCart size={17} />
                {itemCount > 0 && <span className="nav-badge-count">{itemCount}</span>}
              </Link>

              <Link
                to={isAdmin ? '/admin' : '/account'}
                className="nav-icon-btn d-none d-md-inline-flex"
                aria-label={user ? 'Account dashboard' : 'Sign in'}
                title={user ? `${user.name} (${user.role})` : 'Sign in / Account'}
                onClick={() => setActiveDropdown(null)}
              >
                <FiUser size={17} />
              </Link>

              <button
                type="button"
                className="nav-icon-btn d-xl-none"
                aria-label="Open navigation menu"
                onClick={() => setMobileOpen(true)}
              >
                <FiMenu size={20} />
              </button>
            </div>
          </div>

          {/* Expandable Live Search Box + Instant Suggestions Dropdown */}
          {searchOpen && (
            <div ref={searchRef} className="navbar-search-wrapper mt-2 pb-1">
              <form onSubmit={handleSearchSubmit} className="navbar-search-bar">
                <FiSearch size={18} className="navbar-search-icon" aria-hidden="true" />
                <input
                  type="text"
                  className="navbar-search-input"
                  placeholder="Search HP EliteBook, Dell Latitude, Core i5, OptiPlex..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  autoFocus
                  aria-label="Search laptops and desktops"
                />
                {searchTerm && (
                  <button
                    type="button"
                    className="navbar-search-clear"
                    aria-label="Clear search"
                    onClick={() => setSearchTerm('')}
                  >
                    <FiX size={16} />
                  </button>
                )}
                <button type="submit" className="btn-insomate-primary navbar-search-submit">
                  Search
                </button>
              </form>

              {searchTerm.trim() && (
                <div className="navbar-search-dropdown" role="listbox" aria-label="Search results">
                  {searchLoading ? (
                    <div className="p-3 small" style={{ color: '#93C5FD' }}>
                      Searching inspected inventory...
                    </div>
                  ) : searchResults.length === 0 ? (
                    <div className="p-3 d-flex flex-wrap align-items-center justify-content-between gap-2 small" style={{ color: '#C5CCD6' }}>
                      <span>No matching devices found for &ldquo;{searchTerm.trim()}&rdquo;.</span>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-light"
                        onClick={() => {
                          setSearchOpen(false);
                          navigate('/laptops');
                        }}
                      >
                        Browse All Laptops
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="navbar-search-results-list">
                        {searchResults.map((p) => (
                          <button
                            key={p._id}
                            type="button"
                            role="option"
                            className="navbar-search-result-item"
                            onClick={() => {
                              setSearchOpen(false);
                              setSearchTerm('');
                              navigate(`/laptops/${p.slug}`);
                            }}
                          >
                            <img
                              src={p.images?.[0]?.src480 || p.images?.[0]?.url}
                              alt={p.title}
                              className="navbar-search-thumb"
                            />
                            <div className="flex-grow-1 text-start min-w-0">
                              <div className="fw-semibold text-white text-truncate" style={{ fontSize: '0.88rem' }}>
                                {p.title}
                              </div>
                              <div className="small text-truncate" style={{ color: '#94A3B8', fontSize: '0.76rem' }}>
                                {p.brand} • {p.processorFamily} • {p.ram} • {p.storage} • {p.conditionGrade}
                              </div>
                            </div>
                            <div className="fw-bold flex-shrink-0" style={{ color: '#60A5FA', fontSize: '0.9rem' }}>
                              ₹{Number(p.price).toLocaleString('en-IN')}
                            </div>
                          </button>
                        ))}
                      </div>
                      <button
                        type="button"
                        className="navbar-search-footer-btn"
                        onClick={() => {
                          const q = searchTerm.trim();
                          setSearchOpen(false);
                          navigate(`/laptops?search=${encodeURIComponent(q)}`);
                        }}
                      >
                        <span>View all results for &ldquo;{searchTerm.trim()}&rdquo;</span>
                        <FiArrowRight size={15} />
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="mobile-drawer-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setMobileOpen(false);
              setOpenMobileSub(null);
            }
          }}
        >
          <div className="mobile-drawer-card">
            <div className="d-flex align-items-center justify-content-between">
              <Link
                to="/"
                className="navbar-brand-lockup"
                onClick={() => {
                  setMobileOpen(false);
                  setOpenMobileSub(null);
                }}
              >
                <img src="/assets/brand/insomate-mark.webp" alt="INSOMATE" className="navbar-brand-icon" />
                <div className="navbar-brand-wordmark">
                  <span className="navbar-brand-title">INSOMATE</span>
                  <span className="navbar-brand-tagline">GROWTH • SUCCESS • RESULTS</span>
                </div>
              </Link>
              <button
                type="button"
                className="nav-icon-btn"
                aria-label="Close navigation menu"
                onClick={() => {
                  setMobileOpen(false);
                  setOpenMobileSub(null);
                }}
              >
                <FiX size={20} />
              </button>
            </div>

            <div className="mobile-menu-container">
              {NAV_ITEMS.map((item) => {
                const active = isMenuActive(item);
                const expanded = openMobileSub === item.key;
                return (
                  <div key={item.key}>
                    <div className="d-flex align-items-center gap-2">
                      <Link
                        to={item.to}
                        className={`mobile-menu-row flex-grow-1 ${active ? 'active' : ''}`}
                        onClick={() => {
                          setMobileOpen(false);
                          setOpenMobileSub(null);
                        }}
                      >
                        <span>{item.label}</span>
                        {item.pill && <span className="nav-pill-tag">{item.pill}</span>}
                      </Link>
                      {item.dropdown && (
                        <button
                          type="button"
                          className="nav-icon-btn"
                          style={{ height: '46px', width: '44px' }}
                          aria-label={`Toggle ${item.label} submenu`}
                          onClick={() => setOpenMobileSub(expanded ? null : item.key)}
                        >
                          <FiChevronDown
                            size={16}
                            style={{ transform: expanded ? 'rotate(180deg)' : 'none', transition: '0.2s' }}
                          />
                        </button>
                      )}
                    </div>

                    {item.dropdown && expanded && (
                      <div className="ps-3 pt-2 d-flex flex-column gap-1">
                        {item.dropdown.map((sub) => (
                          <button
                            key={sub.label}
                            type="button"
                            className="nav-dropdown-link"
                            onClick={() => handleDropdownItemClick(sub.to)}
                          >
                            <span>{sub.label}</span>
                            {sub.tag && <span className="nav-pill-tag">{sub.tag}</span>}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="d-flex flex-column gap-2 mt-1">
              <button
                type="button"
                className="btn-insomate-primary w-100"
                onClick={() => handleDropdownItemClick('/laptops')}
              >
                Explore Inspected Laptops
              </button>
              <div className="d-grid gap-2" style={{ gridTemplateColumns: '1fr 1fr' }}>
                <a
                  href="https://wa.me/918438952633"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-insomate-outline justify-content-center"
                  style={{ fontSize: '0.85rem', padding: '10px 12px', borderColor: 'rgba(16, 185, 129, 0.5)' }}
                >
                  <FaWhatsapp color="#34D399" /> WhatsApp
                </a>
                <a
                  href="tel:+919876543210"
                  className="btn-insomate-outline justify-content-center"
                  style={{ fontSize: '0.85rem', padding: '10px 12px', borderColor: 'rgba(8, 123, 255, 0.5)' }}
                >
                  <FiPhone /> Call Now
                </a>
              </div>
              <div className="d-flex justify-content-between pt-2">
                <Link
                  to="/wishlist"
                  className="text-decoration-none"
                  style={{ color: '#C5CCD6', fontSize: '0.85rem' }}
                  onClick={() => setMobileOpen(false)}
                >
                  Wishlist ({wishlistIds.length})
                </Link>
                <Link
                  to="/compare"
                  className="text-decoration-none"
                  style={{ color: '#C5CCD6', fontSize: '0.85rem' }}
                  onClick={() => setMobileOpen(false)}
                >
                  Compare ({compareList.length})
                </Link>
                <Link
                  to={isAdmin ? '/admin' : '/account'}
                  className="text-decoration-none"
                  style={{ color: '#93C5FD', fontSize: '0.85rem' }}
                  onClick={() => setMobileOpen(false)}
                >
                  {isAdmin ? 'Admin' : user ? 'Account' : 'Sign In'}
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
