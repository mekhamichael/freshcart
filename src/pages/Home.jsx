import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowRight,
  faHeadset,
  faRotateLeft,
  faShieldHalved,
  faTruck,
} from '@fortawesome/free-solid-svg-icons';
import { HeroSlider } from '../components/HeroSlider';
import { PromoBanners } from '../components/PromoBanners';
import { ProductCard } from '../components/ProductCard';
import { NewsletterAppSection } from '../components/NewsletterAppSection';
import { ErrorBanner, LoadingGrid } from '../components/LoadingGrid';
import { useFetch } from '../hooks/useFetch';
import { catalogService, mediaUrl } from '../services/api';

const HOME_BENEFITS = [
  {
    icon: faTruck,
    title: 'Free Shipping',
    desc: 'On orders over 500 EGP',
    badgeClass: 'bg-blue-50 text-blue-500',
  },
  {
    icon: faShieldHalved,
    title: 'Secure Payment',
    desc: 'Secure payment transactions',
    badgeClass: 'bg-emerald-50 text-emerald-500',
  },
  {
    icon: faRotateLeft,
    title: 'Easy Returns',
    desc: '14-day return policy',
    badgeClass: 'bg-amber-50 text-amber-500',
  },
  {
    icon: faHeadset,
    title: 'Customer Support',
    desc: 'Dedicated support team',
    badgeClass: 'bg-purple-50 text-purple-500',
  },
];

export function Home() {
  const categories = useFetch(() => catalogService.getCategories({ limit: 10 }), []);
  const products = useFetch(
    () => catalogService.getProducts({ limit: 40, sort: '-sold' }),
    []
  );

  return (
    <div>
      <HeroSlider />

      
      <section className="bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {HOME_BENEFITS.map((benefit) => (
              <div
                key={benefit.title}
                className="flex items-center gap-4 rounded-xl bg-white p-4 shadow-xs transition-shadow hover:shadow-md"
              >
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${benefit.badgeClass}`}
                >
                  <FontAwesomeIcon icon={benefit.icon} className="text-lg" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-800">{benefit.title}</h3>
                  <p className="text-xs text-gray-500">{benefit.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      <section className="py-10">
        <div className="container mx-auto px-4">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <span
                className="bg-linear-to-b from-emerald-500 to-emerald-700 h-8 w-1.5 rounded-full"
                aria-hidden="true"
              />
              <h2 className="text-2xl font-bold text-gray-800 md:text-3xl">
                Shop By <span className="text-emerald-600">Category</span>
              </h2>
            </div>

            <Link
              to="/categories"
              className="inline-flex items-center gap-2 text-sm font-medium text-emerald-600 hover:text-emerald-700"
            >
              <span>View All Categories</span>
              <FontAwesomeIcon icon={faArrowRight} />
            </Link>
          </div>

          {categories.error && <ErrorBanner message={categories.error} />}
          {categories.loading ? (
            <LoadingGrid
              count={6}
              colsClass="grid-cols-2 md:grid-cols-3 lg:grid-cols-6"
            />
          ) : (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
              {(categories.data?.data || []).slice(0, 10).map((category) => (
                <Link
                  key={category._id}
                  to={`/categories/${category._id}`}
                  className="group flex flex-col items-center rounded-lg border border-gray-100 bg-white p-4 text-center shadow-xs transition-all duration-200 hover:shadow-md"
                >
                  <div className="mb-3 flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-primary-100">
                    <img
                      src={mediaUrl(category.image)}
                      alt={category.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="text-sm font-medium text-gray-800 group-hover:text-primary-600 transition-colors">
                    {category.name}
                  </h3>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <PromoBanners />

      
      <section className="py-10">
        <div className="container mx-auto px-4">
          <div className="mb-8 flex items-center gap-3">
            <span
              className="bg-linear-to-b from-emerald-500 to-emerald-700 h-8 w-1.5 rounded-full"
              aria-hidden="true"
            />
            <h2 className="text-2xl font-bold text-gray-800 md:text-3xl">
              Featured <span className="text-emerald-600">Products</span>
            </h2>
          </div>

          {products.error && <ErrorBanner message={products.error} />}
          {products.loading ? (
            <LoadingGrid count={10} />
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {(products.data?.data || []).slice(0, 40).map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      <NewsletterAppSection />
    </div>
  );
}
