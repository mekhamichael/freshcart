import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';

export function PromoBanners() {
  return (
    <section className="py-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="bg-linear-to-br from-emerald-500 to-emerald-700 relative overflow-hidden rounded-2xl p-8 text-white">
            <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/10" />
            <div className="pointer-events-none absolute -bottom-12 -left-12 h-32 w-32 rounded-full bg-white/10" />

            <div className="relative z-10">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">
                <span aria-hidden="true">🔥</span> Fresh Picks
              </span>
              <h3 className="mt-4 text-2xl font-bold md:text-3xl">Fresh Organic Fruits</h3>
              <p className="mt-1.5 text-sm text-emerald-50">
                Explore fresh organic fruits selected for your everyday shop
              </p>

              <Link
                to="/products"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-emerald-600 shadow-sm hover:bg-emerald-50 transition-colors"
              >
                <span>Shop Now</span>
                <FontAwesomeIcon icon={faArrowRight} />
              </Link>
            </div>
          </div>

          <div className="bg-linear-to-br from-orange-400 to-rose-500 relative overflow-hidden rounded-2xl p-8 text-white">
            <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/10" />
            <div className="pointer-events-none absolute -bottom-12 -left-12 h-32 w-32 rounded-full bg-white/10" />

            <div className="relative z-10">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">
                <span aria-hidden="true">✨</span> Seasonal Picks
              </span>
              <h3 className="mt-4 text-2xl font-bold md:text-3xl">Exotic Vegetables</h3>
              <p className="mt-1.5 text-sm text-orange-50">
                Discover our latest collection of premium vegetables
              </p>

              <Link
                to="/products"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-orange-600 shadow-sm hover:bg-orange-50 transition-colors"
              >
                <span>Explore Now</span>
                <FontAwesomeIcon icon={faArrowRight} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
