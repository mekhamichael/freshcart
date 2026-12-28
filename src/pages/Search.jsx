import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faFilter,
  faGrip,
  faList,
  faMagnifyingGlass,
  faXmark,
} from '@fortawesome/free-solid-svg-icons';
import { ProductCard } from '../components/ProductCard';
import { ErrorBanner, LoadingGrid } from '../components/LoadingGrid';
import { useFetch } from '../hooks/useFetch';
import { catalogService } from '../services/api';

const PRICE_PRESETS = [
  ['Under 500', '', '500'],
  ['Under 1K', '', '1000'],
  ['Under 5K', '', '5000'],
  ['Under 10K', '', '10000'],
];

export function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const [queryInput, setQueryInput] = useState(initialQuery);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState('relevance');
  const [viewMode, setViewMode] = useState('grid');

  const products = useFetch(() => catalogService.getProducts({ limit: 200 }), []);
  const categories = useFetch(() => catalogService.getCategories({ limit: 50 }), []);
  const brands = useFetch(() => catalogService.getBrands({ limit: 100 }), []);

  useEffect(() => {
    setQueryInput(searchParams.get('q') || '');
  }, [searchParams]);

  const activeQuery = searchParams.get('q') || '';

  const toggleItem = (setter, id) => {
    setter((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const handleQuerySubmit = (e) => {
    e.preventDefault();
    const trimmed = queryInput.trim();
    if (trimmed) {
      setSearchParams({ q: trimmed });
    } else {
      setSearchParams({});
    }
  };

  const clearAll = () => {
    setQueryInput('');
    setSelectedCategories([]);
    setSelectedBrands([]);
    setMinPrice('');
    setMaxPrice('');
    setSortBy('relevance');
    setSearchParams({});
  };

  const results = useMemo(() => {
    const raw = products.data?.data || [];
    const term = activeQuery.trim().toLowerCase();

    const filtered = raw.filter((product) => {
      if (term) {
        const hay = `${product.title} ${product.category?.name || ''} ${product.brand?.name || ''}`.toLowerCase();
        if (!hay.includes(term)) return false;
      }
      if (selectedCategories.length && !selectedCategories.includes(product.category?._id)) {
        return false;
      }
      if (selectedBrands.length && !selectedBrands.includes(product.brand?._id)) {
        return false;
      }
      const price = Number(product.priceAfterDiscount || product.price || 0);
      if (minPrice !== '' && price < Number(minPrice)) return false;
      if (maxPrice !== '' && price > Number(maxPrice)) return false;
      return true;
    });

    const sorted = [...filtered];
    if (sortBy === 'price-asc') {
      sorted.sort(
        (a, b) =>
          Number(a.priceAfterDiscount || a.price) - Number(b.priceAfterDiscount || b.price)
      );
    } else if (sortBy === 'price-desc') {
      sorted.sort(
        (a, b) =>
          Number(b.priceAfterDiscount || b.price) - Number(a.priceAfterDiscount || a.price)
      );
    } else if (sortBy === 'rating-desc') {
      sorted.sort((a, b) => Number(b.ratingsAverage || 0) - Number(a.ratingsAverage || 0));
    } else if (sortBy === 'name-asc') {
      sorted.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === 'name-desc') {
      sorted.sort((a, b) => b.title.localeCompare(a.title));
    }

    return sorted;
  }, [products.data, activeQuery, selectedCategories, selectedBrands, minPrice, maxPrice, sortBy]);

  const hasActiveFilters =
    Boolean(activeQuery) ||
    selectedCategories.length > 0 ||
    selectedBrands.length > 0 ||
    minPrice !== '' ||
    maxPrice !== '';

  return (
    <div className="bg-gray-50/40 py-8">
      <div className="container mx-auto px-4">
        <nav className="mb-4 text-sm text-gray-500" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-primary-600">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="font-medium text-gray-800">Search Results</span>
        </nav>

        <form onSubmit={handleQuerySubmit} className="mb-5 max-w-xl">
          <div className="relative">
            <FontAwesomeIcon
              icon={faMagnifyingGlass}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="search"
              value={queryInput}
              onChange={(e) => setQueryInput(e.target.value)}
              placeholder="Search products, categories, brands..."
              aria-label="Search query"
              className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm text-gray-800 focus:border-primary-500 focus:outline-none"
            />
          </div>
        </form>

        <div className="mb-6 border-b border-gray-200 pb-5">
          <h1 className="text-2xl font-bold text-gray-900">
            {activeQuery ? `Search Results for "${activeQuery}"` : 'Search Products'}
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            We found {products.loading ? '...' : results.length} products for you
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          
          <aside className="lg:col-span-3 space-y-6 rounded-2xl border border-gray-200 bg-white p-5 h-fit">
            <div>
              <h2 className="mb-3 text-sm font-bold text-gray-900">Categories</h2>
              <div className="max-h-56 space-y-2 overflow-y-auto pr-1">
                {(categories.data?.data || []).map((cat) => (
                  <label
                    key={cat._id}
                    className="flex cursor-pointer items-center gap-2.5 text-sm text-gray-600 hover:text-gray-900"
                  >
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(cat._id)}
                      onChange={() => toggleItem(setSelectedCategories, cat._id)}
                      className="h-4 w-4 rounded border-gray-300 text-primary-600 accent-primary-600"
                    />
                    <span>{cat.name}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-100 pt-5">
              <h2 className="mb-3 text-sm font-bold text-gray-900">Price Range</h2>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="min-price" className="mb-1 block text-xs text-gray-500">
                    Min (EGP)
                  </label>
                  <input
                    id="min-price"
                    type="number"
                    min="0"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    placeholder="0"
                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 focus:border-primary-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="max-price" className="mb-1 block text-xs text-gray-500">
                    Max (EGP)
                  </label>
                  <input
                    id="max-price"
                    type="number"
                    min="0"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    placeholder="No limit"
                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 focus:border-primary-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {PRICE_PRESETS.map(([label, min, max]) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => {
                      setMinPrice(min);
                      setMaxPrice(max);
                    }}
                    className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                      maxPrice === max && minPrice === min
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-100 pt-5">
              <h2 className="mb-3 text-sm font-bold text-gray-900">Brands</h2>
              <div className="max-h-56 space-y-2 overflow-y-auto pr-1">
                {(brands.data?.data || []).slice(0, 25).map((brand) => (
                  <label
                    key={brand._id}
                    className="flex cursor-pointer items-center gap-2.5 text-sm text-gray-600 hover:text-gray-900"
                  >
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(brand._id)}
                      onChange={() => toggleItem(setSelectedBrands, brand._id)}
                      className="h-4 w-4 rounded border-gray-300 text-primary-600 accent-primary-600"
                    />
                    <span>{brand.name}</span>
                  </label>
                ))}
              </div>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearAll}
                className="w-full rounded-xl border border-gray-200 py-2.5 text-xs font-semibold text-gray-700 hover:bg-gray-50"
              >
                Clear All Filters
              </button>
            )}
          </aside>

          
          <div className="lg:col-span-9 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="inline-flex rounded-xl border border-gray-200 bg-white p-1">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-label="Grid view"
                  className={`flex h-9 w-9 items-center justify-center rounded-lg text-sm transition-colors ${
                    viewMode === 'grid'
                      ? 'bg-primary-600 text-white'
                      : 'text-gray-500 hover:text-gray-800'
                  }`}
                >
                  <FontAwesomeIcon icon={faGrip} />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  aria-label="List view"
                  className={`flex h-9 w-9 items-center justify-center rounded-lg text-sm transition-colors ${
                    viewMode === 'list'
                      ? 'bg-primary-600 text-white'
                      : 'text-gray-500 hover:text-gray-800'
                  }`}
                >
                  <FontAwesomeIcon icon={faList} />
                </button>
              </div>

              <label className="flex items-center gap-2 text-sm text-gray-500">
                <span>Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 focus:border-primary-500 focus:outline-none"
                >
                  <option value="relevance">Relevance</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating-desc">Rating: High to Low</option>
                  <option value="name-asc">Name: A to Z</option>
                  <option value="name-desc">Name: Z to A</option>
                </select>
              </label>
            </div>

            {hasActiveFilters && (
              <div className="flex flex-wrap items-center gap-2 text-xs text-gray-600">
                <span className="inline-flex items-center gap-1.5 text-gray-500">
                  <FontAwesomeIcon icon={faFilter} /> Active:
                </span>
                {activeQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setQueryInput('');
                      setSearchParams({});
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1 font-medium text-gray-700 hover:bg-gray-200"
                  >
                    <span>"{activeQuery}"</span>
                    <FontAwesomeIcon icon={faXmark} />
                  </button>
                )}
                {(minPrice || maxPrice) && (
                  <button
                    type="button"
                    onClick={() => {
                      setMinPrice('');
                      setMaxPrice('');
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1 font-medium text-gray-700 hover:bg-gray-200"
                  >
                    <span>
                      {minPrice || 0} - {maxPrice || 'Any'} EGP
                    </span>
                    <FontAwesomeIcon icon={faXmark} />
                  </button>
                )}
                <button
                  type="button"
                  onClick={clearAll}
                  className="ml-1 text-gray-500 underline hover:text-gray-800"
                >
                  Clear all
                </button>
              </div>
            )}

            {products.error && <ErrorBanner message={products.error} />}
            {products.loading ? (
              <LoadingGrid count={8} colsClass="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" />
            ) : results.length === 0 ? (
              <div className="rounded-2xl bg-white py-20 text-center">
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 text-2xl text-gray-400">
                  <FontAwesomeIcon icon={faMagnifyingGlass} />
                </div>
                <h2 className="text-xl font-bold text-gray-900">No Products Found</h2>
                <p className="mt-2 text-sm text-gray-500">
                  Try adjusting your search or filters to find what you&apos;re looking for.
                </p>
                <button
                  type="button"
                  onClick={clearAll}
                  className="mt-6 rounded-xl bg-primary-600 px-6 py-3 text-sm font-semibold text-white hover:bg-primary-700 transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div
                className={
                  viewMode === 'list'
                    ? 'grid grid-cols-1 gap-4 sm:grid-cols-2'
                    : 'grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
                }
              >
                {results.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
