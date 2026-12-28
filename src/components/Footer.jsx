import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCreditCard,
  faPhone,
} from '@fortawesome/free-solid-svg-icons';
import {
  faFacebookF,
  faInstagram,
  faTwitter,
  faYoutube,
} from '@fortawesome/free-brands-svg-icons';
import freshcartLogo from '../assets/freshcart-logo.svg';

const SHOP_LINKS = [
  ['All Products', '/products'],
  ['Categories', '/categories'],
  ['Brands', '/brands'],
  ['Electronics', '/products?category=6439d2d167d9aa4ca970649f'],
  ["Men's Fashion", '/products?category=6439d5b90049ad0b52b90048'],
  ["Women's Fashion", '/products?category=6439d58a0049ad0b52b9003f'],
];

const ACCOUNT_LINKS = [
  ['My Account', '/profile'],
  ['Order History', '/allorders'],
  ['Wishlist', '/wishlist'],
  ['Shopping Cart', '/cart'],
  ['Sign In', '/login'],
  ['Create Account', '/signup'],
];

const SUPPORT_LINKS = [
  ['Contact Us', '/contact'],
  ['Help Center', '/help'],
  ['Shipping Info', '/shipping'],
  ['Returns & Refunds', '/returns'],
  ['Track Order', '/track-order'],
];

const LEGAL_LINKS = [
  ['Privacy Policy', '/privacy'],
  ['Terms of Service', '/terms'],
  ['Cookie Policy', '/cookies'],
];

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-block rounded-lg bg-white px-3.5 py-2">
              <img src={freshcartLogo} alt="FreshCart" className="h-7 w-auto" />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-gray-400">
              FreshCart is your one-stop destination for quality products. From fashion to
              electronics, we bring you the best brands at competitive prices with a seamless
              shopping experience.
            </p>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li>
                <a
                  href="tel:+201202521624"
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <FontAwesomeIcon icon={faPhone} className="text-primary-500 text-xs" />
                  <span>+201202521624</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/201202521624"
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <FontAwesomeIcon icon={faPhone} className="text-primary-500 text-xs" />
                  <span>WhatsApp: Michael Mekha</span>
                </a>
              </li>
            </ul>

            <div className="flex items-center gap-3 pt-2">
              {[
                ['Facebook', faFacebookF],
                ['Twitter', faTwitter],
                ['Instagram', faInstagram],
                ['YouTube', faYoutube],
              ].map(([label, icon]) => (
                <a
                  key={label}
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-800 text-gray-400 hover:bg-primary-600 hover:text-white transition-colors"
                >
                  <FontAwesomeIcon icon={icon} className="text-sm" />
                </a>
              ))}
            </div>
          </div>

          {[
            ['Shop', SHOP_LINKS],
            ['Account', ACCOUNT_LINKS],
            ['Support', SUPPORT_LINKS],
            ['Legal', LEGAL_LINKS],
          ].map(([heading, links]) => (
            <div key={heading}>
              <h3 className="mb-4 text-base font-semibold text-white">{heading}</h3>
              <ul className="space-y-2.5 text-sm text-gray-400">
                {links.map(([label, path]) => (
                  <li key={label}>
                    <Link to={path} className="hover:text-primary-400 transition-colors">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-6 text-sm text-gray-500 sm:flex-row">
          <p>&copy; 2026 FreshCart. All rights reserved.</p>
          <div className="flex items-center gap-5">
            {['Visa', 'Mastercard', 'PayPal'].map((method) => (
              <span key={method} className="inline-flex items-center gap-1.5">
                <FontAwesomeIcon icon={faCreditCard} className="text-xs" />
                <span>{method}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
