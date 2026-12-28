import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBoxOpen } from '@fortawesome/free-solid-svg-icons';
import { ProductCard } from '../components/ProductCard';
import { ErrorBanner, LoadingGrid } from '../components/LoadingGrid';
import { useFetch } from '../hooks/useFetch';
import { catalogService } from '../services/api';

export function Products() {
  const [searchParams] = useSearchParams();
  const categoryId = searchParams.get('category') || '';
  const brandId = searchParams.get('brand') || '';
  const subcategoryId = searchParams.get('subcategory') || '';

  const products = useFetch(
    () => catalogService.getProducts({ limit: 200 }),
    []
  );

  const filtered = useMemo(() => {
    const list = products.data?.data || [];
    return list.filter((item) => {
      if (categoryId && item.category?._id !== categoryId) return false;
      if (brandId && item.brand?._id !== brandId) return false;
      if (
        subcategoryId &&
        !(item.subcategory || []).some((sub) => sub._id === subcategoryId)
      ) {
        return false;
      }
      return true;
    });
  }, [products.data, categoryId, brandId, subcategoryId]);

  const visible = filtered.slice(0, 40);
  const selectedCategory = categoryId
    ? products.data?.data?.find((item) => item.category?._id === categoryId)?.category
    : null;
  const pageTitle = selectedCategory?.name || 'All Products';

  return (
    <div>
      
      <div className="bg-linear-to-br from-primary-600 to-emerald-600 py-10 text-white">
        <div className="container mx-auto px-4">
          <nav className="mb-4 text-sm text-white/85" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="font-medium text-white">{pageTitle}</span>
          </nav>

          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 text-2xl shadow-sm">
              <FontAwesomeIcon icon={faBoxOpen} />
            </div>
            <div>
              <h1 className="text-3xl font-bold md:text-4xl">{pageTitle}</h1>
              <p className="mt-1 text-sm text-white/90">{selectedCategory ? 'Browse this category' : 'Explore our complete product collection'}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-gray-500">
            Showing {products.loading ? '...' : visible.length} products
          </p>
          {(categoryId || brandId || subcategoryId) && (
            <Link
              to="/products"
              className="text-sm font-medium text-primary-600 hover:underline"
            >
              Show all products
            </Link>
          )}
        </div>

        {products.error && <ErrorBanner message={products.error} />}
        {products.loading ? (
          <LoadingGrid count={10} />
        ) : visible.length === 0 ? (
          <div className="rounded-2xl border border-gray-200 bg-white py-16 text-center">
            <p className="text-lg font-semibold text-gray-800">No products found</p>
            <p className="mt-1 text-sm text-gray-500">
              Try clearing active filters to explore our catalog.
            </p>
            <Link
              to="/products"
              className="mt-5 inline-block rounded-xl bg-primary-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-primary-700"
            >
              Browse All Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 sm:gap-6">
            {visible.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
