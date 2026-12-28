import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLayerGroup } from '@fortawesome/free-solid-svg-icons';
import { ErrorBanner, LoadingGrid } from '../components/LoadingGrid';
import { useFetch } from '../hooks/useFetch';
import { catalogService, mediaUrl } from '../services/api';

export function Categories() {
  const categories = useFetch(() => catalogService.getCategories({ limit: 100 }), []);

  return (
    <div>
      <div className="bg-linear-to-br from-primary-600 to-emerald-600 py-10 text-white">
        <div className="container mx-auto px-4">
          <nav className="mb-4 text-sm text-white/85" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="font-medium text-white">Categories</span>
          </nav>

          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 text-2xl shadow-sm">
              <FontAwesomeIcon icon={faLayerGroup} />
            </div>
            <div>
              <h1 className="text-3xl font-bold md:text-4xl">All Categories</h1>
              <p className="mt-1 text-sm text-white/90">
                Browse our wide range of product categories
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10">
        {categories.error && <ErrorBanner message={categories.error} />}
        {categories.loading ? (
          <LoadingGrid count={10} />
        ) : (
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {(categories.data?.data || []).map((category) => (
              <Link
                key={category._id}
                to={`/categories/${category._id}`}
                className="group rounded-2xl border border-gray-100 bg-white p-4 text-center shadow-xs transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mb-3 aspect-square overflow-hidden rounded-xl bg-gray-50">
                  <img
                    src={mediaUrl(category.image)}
                    alt={category.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <h2 className="text-sm font-semibold text-gray-800 group-hover:text-primary-600 transition-colors">
                  {category.name}
                </h2>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
