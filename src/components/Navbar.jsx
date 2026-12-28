import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBars,
  faCartShopping,
  faChevronDown,
  faGift,
  faHeadset,
  faMagnifyingGlass,
  faPhone,
  faRightFromBracket,
  faTruck,
  faUserPlus,
} from '@fortawesome/free-solid-svg-icons';
import { faEnvelope, faHeart, faUser } from '@fortawesome/free-regular-svg-icons';
import freshcartLogo from '../assets/freshcart-logo.svg';
import { useStore } from '../context/StoreContext';
import { MobileDrawer } from './MobileDrawer';

const CATEGORY_MENU = [
  { label: 'All Categories', to: '/categories' },
  { label: 'Electronics', to: '/products?category=6439d2d167d9aa4ca970649f' },
  { label: "Women's Fashion", to: '/products?category=6439d58a0049ad0b52b9003f' },
  { label: "Men's Fashion", to: '/products?category=6439d5b90049ad0b52b90048' },
  { label: 'Beauty & Health', to: '/products?category=6439d30b67d9aa4ca97064b1' },
];

export function Navbar() {
  const { token, user, logout, cartCount, wishlist } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setDrawerOpen(false);
    setCategoriesOpen(false);
  }, [pathname]);

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = searchTerm.trim();
    navigate(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : '/search');
  };

  const navLinkClass = ({ isActive }) =>
    `text-[15px] font-medium transition-colors ${
      isActive ? 'text-primary-600' : 'text-gray-700 hover:text-primary-600'
    }`;

  return (
    <>
      <header className="sticky top-0 z-40 bg-white shadow-sm">
        
        <div className="hidden lg:block border-b border-gray-100 text-sm text-gray-500">
          <div className="container mx-auto flex h-10 items-center justify-between px-4">
            <div className="flex items-center gap-6">
              <span className="inline-flex items-center gap-2">
                <FontAwesomeIcon icon={faTruck} className="text-primary-600" />
                <span>Free Shipping on Orders 500 EGP</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <FontAwesomeIcon icon={faGift} className="text-primary-600" />
                <span>New Arrivals Daily</span>
              </span>
            </div>

            <div className="flex items-center gap-5">
              <a
                href="tel:+201202521624"
                className="inline-flex items-center gap-1.5 hover:text-primary-600 transition-colors"
              >
                <FontAwesomeIcon icon={faPhone} className="text-xs" />
                <span>+201202521624</span>
              </a>
              <a
                href="https://wa.me/201202521624"
                className="inline-flex items-center gap-1.5 hover:text-primary-600 transition-colors"
              >
                <FontAwesomeIcon icon={faEnvelope} className="text-xs" />
                <span>Michael Mekha</span>
              </a>

              <span className="h-4 w-px bg-gray-200" aria-hidden="true" />

              {token ? (
                <div className="flex items-center gap-4">
                  <Link
                    to="/profile"
                    className="font-medium text-gray-700 hover:text-primary-600 transition-colors"
                  >
                    {user?.name ? `Hi, ${user.name.split(' ')[0]}` : 'My Account'}
                  </Link>
                  <button
                    type="button"
                    onClick={logout}
                    className="inline-flex items-center gap-1.5 text-gray-600 hover:text-red-600 transition-colors"
                  >
                    <FontAwesomeIcon icon={faRightFromBracket} className="text-xs" />
                    <span>Sign Out</span>
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-4">
                  <Link
                    to="/login"
                    className="inline-flex items-center gap-1.5 hover:text-primary-600 transition-colors"
                  >
                    <FontAwesomeIcon icon={faUser} className="text-xs" />
                    <span>Sign In</span>
                  </Link>
                  <Link
                    to="/signup"
                    className="inline-flex items-center gap-1.5 hover:text-primary-600 transition-colors"
                  >
                    <FontAwesomeIcon icon={faUserPlus} className="text-xs" />
                    <span>Sign Up</span>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>

        
        <div className="container mx-auto flex h-16 lg:h-[72px] items-center justify-between gap-4 px-4">
          <Link to="/" className="shrink-0" aria-label="FreshCart Home">
            <img src={freshcartLogo} alt="FreshCart" className="h-6 lg:h-8 w-auto" />
          </Link>

          <search className="hidden lg:flex flex-1 max-w-2xl">
            <form onSubmit={handleSearch} className="relative w-full">
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search for products, brands and more..."
                aria-label="Search for products, brands and more"
                className="w-full rounded-full border border-gray-200 bg-gray-50/50 py-2.5 pl-5 pr-12 text-sm text-gray-700 placeholder:text-gray-400 focus:border-primary-500 focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Search"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-primary-600 text-white hover:bg-primary-700 transition-colors"
              >
                <FontAwesomeIcon icon={faMagnifyingGlass} className="text-sm" />
              </button>
            </form>
          </search>

          <nav className="hidden xl:flex items-center gap-6" aria-label="Main navigation">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/products" className={navLinkClass}>
              Shop
            </NavLink>

            <div className="relative py-2" onMouseEnter={() => setCategoriesOpen(true)} onMouseLeave={() => setCategoriesOpen(false)} onFocus={() => setCategoriesOpen(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setCategoriesOpen(false); }}>
              <button
                type="button"
                className={`inline-flex items-center gap-1.5 text-[15px] font-medium transition-colors ${
                  pathname.startsWith('/categories')
                    ? 'text-primary-600'
                    : 'text-gray-700 hover:text-primary-600'
                }`}
              >
                <span>Categories</span>
                <FontAwesomeIcon
                  icon={faChevronDown}
                  className="text-xs transition-transform duration-200" style={{ transform: categoriesOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                />
              </button>
              <div className="absolute left-0 top-full z-50 min-w-[200px] rounded-xl border border-gray-100 bg-white py-2 shadow-xl transition-all duration-150" style={{ visibility: categoriesOpen ? 'visible' : 'hidden', opacity: categoriesOpen ? 1 : 0 }}>
                {CATEGORY_MENU.map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={() => setCategoriesOpen(false)}
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <NavLink to="/brands" className={navLinkClass}>
              Brands
            </NavLink>
          </nav>

          <div className="flex items-center gap-3 sm:gap-4">
            <Link
              to="/contact"
              className="hidden lg:flex items-center gap-2.5 border-r border-gray-200 pr-4"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-50 text-primary-600">
                <FontAwesomeIcon icon={faHeadset} />
              </span>
              <span className="leading-tight">
                <span className="block text-xs text-gray-400">Support</span>
                <span className="block text-xs font-semibold text-gray-700">Customer Support</span>
              </span>
            </Link>

            <Link
              to="/wishlist"
              title="Wishlist"
              aria-label="Wishlist"
              className="relative p-1.5 text-gray-600 hover:text-primary-600 transition-colors"
            >
              <FontAwesomeIcon icon={faHeart} className="text-xl" />
              {wishlist.length > 0 && (
                <span className="absolute -right-1.5 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-red-500 px-1 text-[11px] font-bold text-white">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link
              to="/cart"
              title="Cart"
              aria-label="Shopping cart"
              className="relative p-1.5 text-gray-600 hover:text-primary-600 transition-colors"
            >
              <FontAwesomeIcon icon={faCartShopping} className="text-xl" />
              {cartCount > 0 && (
                <span className="absolute -right-1.5 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-primary-600 px-1 text-[11px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </Link>

            {token ? (
              <Link
                to="/profile"
                className="hidden lg:inline-flex items-center gap-2 rounded-full bg-primary-600 hover:bg-primary-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors"
              >
                <FontAwesomeIcon icon={faUser} />
                <span>Account</span>
              </Link>
            ) : (
              <Link
                to="/login"
                className="hidden lg:inline-flex items-center gap-2 rounded-full bg-primary-600 hover:bg-primary-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors"
              >
                <FontAwesomeIcon icon={faUser} />
                <span>Sign In</span>
              </Link>
            )}

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-drawer"
              className="lg:hidden flex h-10 w-10 items-center justify-center rounded-full bg-primary-600 text-white hover:bg-primary-700 transition-colors"
            >
              <FontAwesomeIcon icon={faBars} />
            </button>
          </div>
        </div>
      </header>

      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
}
