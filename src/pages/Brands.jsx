import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTag } from '@fortawesome/free-solid-svg-icons';
import { ErrorBanner, LoadingGrid } from '../components/LoadingGrid';
import { useFetch } from '../hooks/useFetch';
import { catalogService, mediaUrl } from '../services/api';

export function Brands() {
  const brands = useFetch(() => catalogService.getBrands({ limit: 100 }), []);
  const allBrands = brands.data?.data || [];
  const maybellineIndex = allBrands.findIndex(
    (brand) => brand.name?.trim().toLowerCase() === 'maybelline'
  );
  const visibleBrands = maybellineIndex >= 0 ? allBrands.slice(0, maybellineIndex + 1) : allBrands;

  return (
    <div>
      <div className="bg-linear-to-r from-violet-600 via-purple-600 to-fuchsia-500 py-10 text-white">
        <div className="container mx-auto px-4">
          <nav className="mb-4 text-sm text-white/85" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="font-medium text-white">Brands</span>
          </nav>

          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 text-2xl shadow-sm">
              <FontAwesomeIcon icon={faTag} />
            </div>
            <div>
              <h1 className="text-3xl font-bold md:text-4xl">Top Brands</h1>
              <p className="mt-1 text-sm text-white/90">Shop from your favorite brands</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10">
        {brands.error && <ErrorBanner message={brands.error} />}
        {brands.loading ? (
          <LoadingGrid count={12} colsClass="grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6" />
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {visibleBrands.map((brand) => (
              <Link
                key={brand._id}
                to={`/products?brand=${brand._id}`}
                className="group rounded-2xl border border-gray-100 bg-white p-4 text-center shadow-xs transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mb-3 flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-gray-50 p-3">
                  <img
                    src={mediaUrl(brand.image)}
                    alt={brand.name}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <h2 className="text-sm font-medium text-gray-800 group-hover:text-violet-600 transition-colors">
                  {brand.name}
                </h2>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
