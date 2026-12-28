import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCartShopping,
  faHeadset,
  faMagnifyingGlass,
  faXmark,
} from '@fortawesome/free-solid-svg-icons';
import { faHeart } from '@fortawesome/free-regular-svg-icons';
import freshcartLogo from '../assets/freshcart-logo.svg';
import { useStore } from '../context/StoreContext';

export function MobileDrawer({ open, onClose }) {
  const { token, logout, cartCount, wishlist } = useStore();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const submitSearch = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    onClose();
    navigate(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : '/search');
  };

  return (
    <div
      id="mobile-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile menu"
      className="fixed inset-0 z-50 flex justify-end bg-black/45 lg:hidden"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-xs flex-col overflow-y-auto bg-white p-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-gray-100 pb-4">
          <Link to="/" onClick={onClose}>
            <img src={freshcartLogo} alt="FreshCart" className="h-6 w-auto" />
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200"
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>

        <form onSubmit={submitSearch} className="relative mt-4">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            aria-label="Search products"
            className="w-full rounded-xl border border-gray-200 py-2.5 pl-4 pr-12 text-sm text-gray-700 placeholder:text-gray-400 focus:border-primary-500 focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Submit search"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600 text-white"
          >
            <FontAwesomeIcon icon={faMagnifyingGlass} className="text-xs" />
          </button>
        </form>

        <nav className="mt-5 space-y-1 border-b border-gray-100 pb-5" aria-label="Mobile links">
          {[
            ['Home', '/'],
            ['Shop', '/products'],
            ['Categories', '/categories'],
            ['Brands', '/brands'],
          ].map(([label, path]) => (
            <Link
              key={label}
              to={path}
              onClick={onClose}
              className="block rounded-lg px-2 py-2.5 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-primary-600"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="space-y-3 border-b border-gray-100 py-5">
          <Link
            to="/wishlist"
            onClick={onClose}
            className="flex items-center justify-between rounded-lg px-2 py-1.5 hover:bg-gray-50"
          >
            <span className="flex items-center gap-3 font-medium text-gray-700">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-red-50 text-red-500">
                <FontAwesomeIcon icon={faHeart} />
              </span>
              Wishlist
            </span>
            {wishlist.length > 0 && (
              <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs font-semibold text-red-600">
                {wishlist.length}
              </span>
            )}
          </Link>

          <Link
            to="/cart"
            onClick={onClose}
            className="flex items-center justify-between rounded-lg px-2 py-1.5 hover:bg-gray-50"
          >
            <span className="flex items-center gap-3 font-medium text-gray-700">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-50 text-primary-600">
                <FontAwesomeIcon icon={faCartShopping} />
              </span>
              Cart
            </span>
            {cartCount > 0 && (
              <span className="rounded-full bg-primary-100 px-2 py-0.5 text-xs font-semibold text-primary-700">
                {cartCount}
              </span>
            )}
          </Link>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          {token ? (
            <>
              <Link
                to="/profile"
                onClick={onClose}
                className="rounded-xl bg-primary-600 py-2.5 text-center text-sm font-semibold text-white"
              >
                My Account
              </Link>
              <button
                type="button"
                onClick={() => {
                  logout();
                  onClose();
                }}
                className="rounded-xl border border-primary-600 py-2.5 text-center text-sm font-semibold text-primary-600"
              >
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                onClick={onClose}
                className="rounded-xl bg-primary-600 py-2.5 text-center text-sm font-semibold text-white"
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                onClick={onClose}
                className="rounded-xl border border-primary-600 py-2.5 text-center text-sm font-semibold text-primary-600"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        <Link
          to="/contact"
          onClick={onClose}
          className="mt-auto flex items-center gap-3 rounded-xl bg-gray-50 p-3.5 hover:bg-gray-100"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-100 text-primary-600">
            <FontAwesomeIcon icon={faHeadset} />
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-semibold text-gray-800">Need Help?</span>
            <span className="block text-xs font-medium text-primary-600">Contact Support</span>
          </span>
        </Link>
      </div>
    </div>
  );
}
