import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowLeft,
  faArrowRight,
  faCartShopping,
  faCheck,
  faTrash,
} from '@fortawesome/free-solid-svg-icons';
import { faHeart } from '@fortawesome/free-regular-svg-icons';
import { useStore } from '../context/StoreContext';
import { mediaUrl } from '../services/api';

export function Wishlist() {
  const { token, wishlist, addToCart, toggleWishlist, isInCart } = useStore();

  if (!wishlist.length) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gray-100 text-3xl text-gray-400">
          <FontAwesomeIcon icon={faHeart} />
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Your wishlist is empty</h1>
        <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
          Browse products and save your favorites here. Sign in to sync your wishlist across
          devices.
        </p>

        <div className="mx-auto mt-7 flex max-w-sm flex-col gap-3">
          <Link
            to="/products"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary-600 py-3.5 text-sm font-semibold text-white hover:bg-primary-700 transition-colors"
          >
            <span>Browse Products</span>
            <FontAwesomeIcon icon={faArrowRight} />
          </Link>

          {!token && (
            <Link
              to="/login"
              className="rounded-xl border border-gray-200 bg-white py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50/40 py-8 pb-16">
      <div className="container mx-auto px-4">
        <nav className="mb-4 text-sm text-gray-500" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-primary-600">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="font-medium text-gray-800">Wishlist</span>
        </nav>

        <div className="mb-6 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-500">
            <FontAwesomeIcon icon={faHeart} className="text-lg" />
          </span>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Wishlist</h1>
            <p className="text-xs text-gray-500">
              {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'} saved
            </p>
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-xs">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-gray-100 bg-gray-50/60 text-xs font-semibold uppercase text-gray-500">
              <tr>
                <th className="px-6 py-4">Product</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {wishlist.map((product) => {
                const currentPrice = Number(product.priceAfterDiscount || product.price || 0);
                const inCart = isInCart(product._id);

                return (
                  <tr key={product._id} className="hover:bg-gray-50/50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <Link
                          to={`/products/${product._id}`}
                          className="h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-gray-100 bg-white p-1.5"
                        >
                          <img
                            src={mediaUrl(product.imageCover)}
                            alt={product.title}
                            className="h-full w-full object-contain"
                          />
                        </Link>
                        <div>
                          <Link
                            to={`/products/${product._id}`}
                            className="font-semibold text-gray-800 hover:text-primary-600"
                          >
                            {product.title}
                          </Link>
                          <p className="text-xs text-gray-400">
                            {product.category?.name || 'FreshCart'}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-bold text-gray-900">{currentPrice} EGP</td>
                    <td className="px-6 py-4">
                      {inCart ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700">
                          <FontAwesomeIcon icon={faCheck} />
                          <span>In Cart</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                          In Stock
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        {inCart ? (
                          <Link
                            to="/cart"
                            className="inline-flex items-center gap-1.5 rounded-xl bg-gray-900 px-4 py-2 text-xs font-semibold text-white hover:bg-gray-800"
                          >
                            <FontAwesomeIcon icon={faCartShopping} />
                            <span>View Cart</span>
                          </Link>
                        ) : (
                          <button
                            type="button"
                            onClick={() => addToCart(product, 1)}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-primary-600 px-4 py-2 text-xs font-semibold text-white hover:bg-primary-700"
                          >
                            <FontAwesomeIcon icon={faCartShopping} />
                            <span>Add to Cart</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => toggleWishlist(product)}
                          aria-label={`Remove ${product.title} from wishlist`}
                          className="flex h-9 w-9 items-center justify-center rounded-xl border border-gray-200 text-gray-400 hover:border-red-200 hover:bg-red-50 hover:text-red-500"
                        >
                          <FontAwesomeIcon icon={faTrash} className="text-xs" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <Link
          to="/products"
          className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-primary-600"
        >
          <FontAwesomeIcon icon={faArrowLeft} className="text-xs" />
          <span>Continue Shopping</span>
        </Link>
      </div>
    </div>
  );
}
