import { Link, useParams } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faFolder } from '@fortawesome/free-solid-svg-icons';
import { ProductCard } from '../components/ProductCard';
import { ErrorBanner, LoadingGrid } from '../components/LoadingGrid';
import { useFetch } from '../hooks/useFetch';
import { catalogService, mediaUrl } from '../services/api';

export function CategoryDetails({ mode = 'category' }) {
  const { id } = useParams();

  const detail = useFetch(
    () =>
      mode === 'subcategory'
        ? catalogService.getSubcategoryById(id)
        : catalogService.getCategoryById(id),
    [id, mode]
  );

  const subcategories = useFetch(
    () =>
      mode === 'subcategory'
        ? Promise.resolve({ data: [] })
        : catalogService.getCategorySubcategories(id),
    [id, mode]
  );

  const products = useFetch(
    () =>
      catalogService.getProducts(
        mode === 'subcategory'
          ? { 'subcategory[in]': id, limit: 100 }
          : { 'category[in]': id, limit: 100 }
      ),
    [id, mode]
  );

  const title = detail.data?.data?.name || 'Category';
  const image = detail.data?.data?.image;
  const subList = subcategories.data?.data || [];
  const productList = products.data?.data || [];

  return (
    <div>
      <div className="bg-linear-to-br from-primary-600 to-emerald-600 py-10 text-white">
        <div className="container mx-auto px-4">
          <nav className="mb-4 text-sm text-white/85" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link to="/categories" className="hover:text-white">
              Categories
            </Link>
            <span className="mx-2">/</span>
            <span className="font-medium text-white">{title}</span>
          </nav>

          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl bg-white/20 p-1.5 shadow-sm">
              {image ? (
                <img
                  src={mediaUrl(image)}
                  alt={title}
                  className="h-full w-full rounded-xl bg-white object-contain"
                />
              ) : (
                <FontAwesomeIcon icon={faFolder} className="text-2xl" />
              )}
            </div>
            <div>
              <h1 className="text-3xl font-bold md:text-4xl">{title}</h1>
              <p className="mt-1 text-sm text-white/90">
                {mode === 'subcategory'
                  ? `Explore products in ${title}`
                  : 'Choose a subcategory to browse products'}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Link
          to="/categories"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-primary-600 transition-colors"
        >
          <FontAwesomeIcon icon={faArrowLeft} />
          <span>Back to Categories</span>
        </Link>

        {mode === 'category' && subList.length > 0 && (
          <section className="mb-12">
            <h2 className="mb-5 text-lg font-bold text-gray-900">
              {subList.length} Subcategories in {title}
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {subList.map((sub) => (
                <Link
                  key={sub._id}
                  to={`/subcategories/${sub._id}`}
                  className="group rounded-xl border border-gray-100 bg-white p-5 shadow-xs transition-all hover:border-primary-200 hover:shadow-md"
                >
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                    <FontAwesomeIcon icon={faFolder} />
                  </div>
                  <h3 className="text-sm font-bold text-gray-900 group-hover:text-primary-600 transition-colors">
                    {sub.name}
                  </h3>
                </Link>
              ))}
            </div>
          </section>
        )}

        <section>
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-900">
              Products ({products.loading ? '...' : productList.length})
            </h2>
            <Link
              to="/products"
              className="text-sm font-medium text-primary-600 hover:underline"
            >
              Browse All Products
            </Link>
          </div>

          {products.error && <ErrorBanner message={products.error} />}
          {products.loading ? (
            <LoadingGrid count={5} />
          ) : productList.length === 0 ? (
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-10 text-center text-sm text-gray-500">
              No products currently listed in this collection.
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 sm:gap-6">
              {productList.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
