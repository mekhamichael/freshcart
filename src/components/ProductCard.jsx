import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowsRotate,
  faPlus,
  faStar,
  faStarHalfStroke,
  faHeart as faHeartSolid,
} from '@fortawesome/free-solid-svg-icons';
import { faEye, faHeart as faHeartRegular } from '@fortawesome/free-regular-svg-icons';
import { toast } from 'react-toastify';
import { useStore } from '../context/StoreContext';
import { mediaUrl } from '../services/api';

export function RatingStars({ rating = 0 }) {
  const numeric = Number(rating || 0);
  return (
    <span className="inline-flex items-center gap-0.5 text-yellow-400" aria-label={`Rated ${numeric} out of 5`}>
      {[1, 2, 3, 4, 5].map((star) => {
        if (numeric >= star) {
          return <FontAwesomeIcon key={star} icon={faStar} className="text-xs" />;
        }
        if (numeric >= star - 0.5) {
          return <FontAwesomeIcon key={star} icon={faStarHalfStroke} className="text-xs" />;
        }
        return <FontAwesomeIcon key={star} icon={faStar} className="text-xs text-gray-200" />;
      })}
    </span>
  );
}

export function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const liked = isInWishlist(product._id);

  const originalPrice = Number(product.price || 0);
  const currentPrice = Number(product.priceAfterDiscount || product.price || 0);
  const hasDiscount = originalPrice > currentPrice && currentPrice > 0;
  const discountPercent = hasDiscount
    ? Math.round(((originalPrice - currentPrice) / originalPrice) * 100)
    : 0;

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white transition-shadow hover:shadow-md">
      <div className="relative bg-white p-4">
        <Link to={`/products/${product._id}`} className="block">
          <img
            src={mediaUrl(product.imageCover)}
            alt={product.title}
            loading="lazy"
            className="mx-auto h-52 w-full object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        {hasDiscount && (
          <span className="absolute left-3 top-3 rounded bg-red-500 px-2 py-0.5 text-xs font-semibold text-white">
            -{discountPercent}%
          </span>
        )}

        <div className="absolute right-3 top-3 flex flex-col space-y-2">
          <button
            type="button"
            onClick={() => toggleWishlist(product)}
            aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
            aria-pressed={liked}
            className={`flex h-8 w-8 items-center justify-center rounded-full border border-gray-100 bg-white shadow-sm transition-colors ${
              liked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'
            }`}
          >
            <FontAwesomeIcon icon={liked ? faHeartSolid : faHeartRegular} className="text-sm" />
          </button>

          <button
            type="button"
            onClick={() => toast.info(`Selected ${product.title} for comparison`)}
            aria-label="Compare product"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-100 bg-white text-gray-500 shadow-sm hover:text-primary-600 transition-colors"
          >
            <FontAwesomeIcon icon={faArrowsRotate} className="text-xs" />
          </button>

          <Link
            to={`/products/${product._id}`}
            aria-label={`View ${product.title}`}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-100 bg-white text-gray-500 shadow-sm hover:text-primary-600 transition-colors"
          >
            <FontAwesomeIcon icon={faEye} className="text-sm" />
          </Link>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4 pt-2">
        <span className="mb-1 text-xs text-gray-500">
          {product.category?.name || 'FreshCart'}
        </span>

        <Link
          to={`/products/${product._id}`}
          className="mb-2 line-clamp-2 min-h-[2.75rem] text-sm font-semibold text-gray-800 hover:text-primary-600 transition-colors"
        >
          {product.title}
        </Link>

        <div className="mb-3 flex items-center gap-1.5 text-xs text-gray-500">
          <RatingStars rating={product.ratingsAverage} />
          <span>
            {Number(product.ratingsAverage || 0).toFixed(1).replace(/\.0$/, '')} (
            {product.ratingsQuantity || 0})
          </span>
        </div>

        <div className="mt-auto flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-baseline gap-1.5">
            <span
              className={`text-base font-bold ${
                hasDiscount ? 'text-primary-600' : 'text-gray-800'
              }`}
            >
              {currentPrice} EGP
            </span>
            {hasDiscount && (
              <span className="text-xs text-gray-400 line-through">{originalPrice} EGP</span>
            )}
          </div>

          <button
            type="button"
            onClick={() => addToCart(product, 1)}
            aria-label={`Add ${product.title} to cart`}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-600 text-white hover:bg-primary-700 transition-colors"
          >
            <FontAwesomeIcon icon={faPlus} />
          </button>
        </div>
      </div>
    </article>
  );
}
