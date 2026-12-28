import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowLeft,
  faArrowRight,
  faBoxOpen,
  faMinus,
  faPlus,
  faShieldHalved,
  faTrash,
  faTruck,
} from '@fortawesome/free-solid-svg-icons';
import { toast } from 'react-toastify';
import { useStore } from '../context/StoreContext';
import { cartService, mediaUrl } from '../services/api';

export function Cart() {
  const {
    token,
    cart,
    setCart,
    cartCount,
    updateCartQuantity,
    removeFromCart,
    clearCart,
  } = useStore();
  const [couponCode, setCouponCode] = useState('');

  const items = cart?.data?.products || [];
  const subtotal = Number(cart?.data?.totalCartPrice || 0);
  const total = Number(cart?.data?.totalPriceAfterDiscount || subtotal);

  const handleApplyCoupon = async (e) => {
    e.preventDefault();
    if (!couponCode.trim()) return;
    if (!token) {
      toast.info('Please sign in to apply promo codes');
      return;
    }
    try {
      const response = await cartService.applyCoupon(couponCode.trim());
      setCart(response);
      toast.success('Coupon applied successfully');
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (!items.length) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gray-100 text-4xl text-gray-400">
          <FontAwesomeIcon icon={faBoxOpen} />
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Your cart is empty</h1>
        <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
          Looks like you haven&apos;t added anything to your cart yet. Start exploring our products!
        </p>
        <Link
          to="/products"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-primary-600 px-7 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-primary-700 transition-colors"
        >
          <span>Start Shopping</span>
          <FontAwesomeIcon icon={faArrowRight} />
        </Link>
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
          <span className="font-medium text-gray-800">Shopping Cart</span>
        </nav>

        <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">Shopping Cart</h1>
            <p className="mt-1 text-sm text-gray-500">
              You have {cartCount} {cartCount === 1 ? 'item' : 'items'} in your cart
            </p>
          </div>
          <button
            type="button"
            onClick={clearCart}
            className="text-sm font-medium text-red-600 hover:underline"
          >
            Clear Cart
          </button>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-4">
            {items.map(({ product, count, price }) => {
              const unit = Number(price || product.price || 0);
              return (
                <article
                  key={product._id}
                  className="flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:p-5"
                >
                  <Link
                    to={`/products/${product._id}`}
                    className="h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-gray-100 bg-gray-50 p-2"
                  >
                    <img
                      src={mediaUrl(product.imageCover)}
                      alt={product.title}
                      className="h-full w-full object-contain"
                    />
                  </Link>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-gray-400">{product.category?.name || 'FreshCart'}</p>
                    <Link
                      to={`/products/${product._id}`}
                      className="mt-0.5 block truncate text-base font-semibold text-gray-800 hover:text-primary-600"
                    >
                      {product.title}
                    </Link>
                    <p className="mt-1 text-sm font-bold text-primary-600">{unit} EGP</p>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <div className="inline-flex items-center rounded-xl border border-gray-200">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        disabled={count <= 1}
                        onClick={() => updateCartQuantity(product._id, count - 1)}
                        className="flex h-9 w-9 items-center justify-center text-gray-600 hover:bg-gray-50 disabled:opacity-40"
                      >
                        <FontAwesomeIcon icon={faMinus} className="text-xs" />
                      </button>
                      <span className="w-9 text-center text-sm font-semibold text-gray-800">
                        {count}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() => updateCartQuantity(product._id, count + 1)}
                        className="flex h-9 w-9 items-center justify-center text-gray-600 hover:bg-gray-50"
                      >
                        <FontAwesomeIcon icon={faPlus} className="text-xs" />
                      </button>
                    </div>

                    <span className="w-24 text-right text-sm font-bold text-gray-900">
                      {(unit * count).toLocaleString()} EGP
                    </span>

                    <button
                      type="button"
                      onClick={() => removeFromCart(product._id)}
                      aria-label={`Remove ${product.title}`}
                      className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors"
                    >
                      <FontAwesomeIcon icon={faTrash} className="text-sm" />
                    </button>
                  </div>
                </article>
              );
            })}

            <Link
              to="/products"
              className="inline-flex items-center gap-2 pt-2 text-sm font-medium text-primary-600 hover:underline"
            >
              <FontAwesomeIcon icon={faArrowLeft} className="text-xs" />
              <span>Continue Shopping</span>
            </Link>
          </div>

          <aside className="lg:col-span-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-xs">
            <h2 className="mb-5 text-lg font-bold text-gray-900">Order Summary</h2>

            <div className="space-y-3 border-b border-gray-100 pb-4 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal ({cartCount} items)</span>
                <span className="font-semibold text-gray-900">{subtotal.toLocaleString()} EGP</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className="font-semibold text-primary-600">Free</span>
              </div>
              <p className="flex items-center gap-2 text-xs text-gray-400">
                <FontAwesomeIcon icon={faTruck} className="text-primary-600" />
                <span>Free delivery on orders over 500 EGP</span>
              </p>
            </div>

            <form onSubmit={handleApplyCoupon} className="border-b border-gray-100 py-4">
              <label htmlFor="coupon-input" className="mb-2 block text-xs font-semibold text-gray-700">
                Promo Code
              </label>
              <div className="flex gap-2">
                <input
                  id="coupon-input"
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="Enter coupon code"
                  className="min-w-0 flex-1 rounded-xl border border-gray-200 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-gray-900 px-4 py-2 text-xs font-semibold text-white hover:bg-gray-800"
                >
                  Apply
                </button>
              </div>
            </form>

            <div className="my-5 flex items-center justify-between">
              <span className="text-base font-bold text-gray-900">Total</span>
              <span className="text-2xl font-extrabold text-primary-600">
                {total.toLocaleString()} EGP
              </span>
            </div>

            {token ? (
              <Link
                to="/checkout"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary-600 py-3.5 text-sm font-semibold text-white hover:bg-primary-700 transition-colors"
              >
                <span>Proceed to Checkout</span>
                <FontAwesomeIcon icon={faArrowRight} />
              </Link>
            ) : (
              <Link
                to="/login"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary-600 py-3.5 text-sm font-semibold text-white hover:bg-primary-700 transition-colors"
              >
                <span>Login to Checkout</span>
                <FontAwesomeIcon icon={faArrowRight} />
              </Link>
            )}

            <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-gray-400">
              <FontAwesomeIcon icon={faShieldHalved} className="text-primary-600" />
              <span>Secure checkout protected by FreshCart</span>
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
