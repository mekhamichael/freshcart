import { Link, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faAppleWhole,
  faArrowLeft,
  faCarrot,
  faCartShopping,
  faHouse,
  faLeaf,
  faSeedling,
} from '@fortawesome/free-solid-svg-icons';

export function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="bg-linear-to-b from-primary-50/40 via-white to-gray-50 relative overflow-hidden py-16 sm:py-24">
      
      <FontAwesomeIcon
        icon={faAppleWhole}
        aria-hidden="true"
        className="pointer-events-none absolute left-10 top-14 text-3xl text-primary-200"
      />
      <FontAwesomeIcon
        icon={faCarrot}
        aria-hidden="true"
        className="pointer-events-none absolute right-14 top-28 text-3xl text-primary-200 rotate-45"
      />
      <FontAwesomeIcon
        icon={faLeaf}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-20 left-16 text-3xl text-primary-200"
      />
      <FontAwesomeIcon
        icon={faSeedling}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 right-20 text-3xl text-primary-200"
      />

      <div className="container relative z-10 mx-auto max-w-xl px-4 text-center">
        <div className="relative mx-auto mb-4 flex h-28 w-36 items-center justify-center rounded-3xl bg-white shadow-lg border border-gray-100">
          <FontAwesomeIcon icon={faCartShopping} className="text-4xl text-primary-400" />
          <span className="absolute -right-4 -top-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary-600 text-sm font-extrabold text-white shadow-md">
            404
          </span>
        </div>

        <div className="mb-5 flex items-center justify-center gap-3 text-primary-500" aria-hidden="true">
          <span className="h-1.5 w-1.5 rounded-full bg-primary-500" />
          <span className="h-2 w-4 rounded-b-full border-b-2 border-primary-500" />
          <span className="h-1.5 w-1.5 rounded-full bg-primary-500" />
        </div>

        <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">Oops! Nothing Here</h1>
        <p className="mt-3 text-sm leading-relaxed text-gray-500 sm:text-base">
          Looks like this page went out of stock! Don&apos;t worry, there&apos;s plenty more fresh
          content to explore.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-primary-700 transition-colors"
          >
            <FontAwesomeIcon icon={faHouse} />
            <span>Go to Homepage</span>
          </Link>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-700 shadow-xs hover:bg-gray-50 transition-colors"
          >
            <FontAwesomeIcon icon={faArrowLeft} />
            <span>Go Back</span>
          </button>
        </div>

        <div className="mt-10 rounded-2xl border border-gray-100 bg-white p-6 shadow-xs">
          <p className="mb-4 text-[11px] font-bold uppercase tracking-wider text-gray-400">
            Popular Destinations
          </p>
          <div className="flex flex-wrap justify-center gap-2.5">
            <Link
              to="/products"
              className="rounded-lg bg-primary-50 px-4 py-2 text-xs font-semibold text-primary-700 hover:bg-primary-100"
            >
              All Products
            </Link>
            <Link
              to="/categories"
              className="rounded-lg bg-gray-100 px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-200"
            >
              Categories
            </Link>
            <Link
              to="/products"
              className="rounded-lg bg-gray-100 px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-200"
            >
              Today&apos;s Deals
            </Link>
            <Link
              to="/contact"
              className="rounded-lg bg-gray-100 px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-200"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
