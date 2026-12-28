import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBolt,
  faBox,
  faCartShopping,
  faCheck,
  faChevronRight,
  faHeart as faHeartSolid,
  faHome,
  faMinus,
  faPlus,
  faRotateLeft,
  faShareNodes,
  faShieldHalved,
  faStar,
  faTrash,
  faTruck,
} from '@fortawesome/free-solid-svg-icons';
import { faHeart as faHeartRegular } from '@fortawesome/free-regular-svg-icons';
import { toast } from 'react-toastify';
import { ProductCard, RatingStars } from '../components/ProductCard';
import { ErrorBanner } from '../components/LoadingGrid';
import { useFetch } from '../hooks/useFetch';
import { useStore } from '../context/StoreContext';
import { catalogService, mediaUrl } from '../services/api';

const RATING_STARS = [5, 4, 3, 2, 1];

function getRatingBars(reviews) {
  const counts = RATING_STARS.map((star) =>
    reviews.filter((review) => Math.round(Number(review.rating)) === star).length
  );
  const total = counts.reduce((sum, count) => sum + count, 0);

  if (!total) return RATING_STARS.map((star) => [`${star} star`, 0]);

  const exactPercentages = counts.map((count) => (count / total) * 100);
  const percentages = exactPercentages.map(Math.floor);
  const remainder = 100 - percentages.reduce((sum, percentage) => sum + percentage, 0);
  const remainderOrder = exactPercentages
    .map((percentage, index) => ({ index, fraction: percentage - percentages[index] }))
    .sort((a, b) => b.fraction - a.fraction);

  for (let index = 0; index < remainder; index += 1) {
    percentages[remainderOrder[index].index] += 1;
  }

  return RATING_STARS.map((star, index) => [`${star} star`, percentages[index]]);
}

export function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, addToCart, toggleWishlist, isInWishlist } = useStore();

  const productState = useFetch(() => catalogService.getProductById(id), [id]);
  const [selectedImage, setSelectedImage] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('details');
  const [reviewsVersion, setReviewsVersion] = useState(0);
  const [reviewForm, setReviewForm] = useState({ review: '', rating: 5 });

  const product = productState.data?.data;

  const reviewsState = useFetch(() => catalogService.getProductReviews(id), [id, reviewsVersion]);
  const relatedState = useFetch(
    () =>
      product?.category?._id
        ? catalogService.getProducts({ 'category[in]': product.category._id, limit: 8 })
        : Promise.resolve({ data: [] }),
    [product?.category?._id]
  );

  useEffect(() => {
    if (product?.imageCover) {
      setSelectedImage(product.imageCover);
      setQuantity(1);
    }
  }, [product?._id, product?.imageCover]);

  if (productState.loading) {
    return (
      <div className="container mx-auto px-4 py-10">
        <div className="animate-pulse grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4 h-96 rounded-2xl bg-gray-100" />
          <div className="lg:col-span-8 space-y-4">
            <div className="h-6 w-1/3 rounded bg-gray-200" />
            <div className="h-10 w-2/3 rounded bg-gray-200" />
            <div className="h-24 rounded bg-gray-100" />
          </div>
        </div>
      </div>
    );
  }

  if (productState.error || !product) {
    return (
      <div className="container mx-auto px-4 py-10">
        <ErrorBanner message={productState.error || 'Product not found'} />
      </div>
    );
  }

  const gallery = [product.imageCover, ...(product.images || [])].filter(
    (src, idx, arr) => Boolean(src) && arr.indexOf(src) === idx
  );

  const originalPrice = Number(product.price || 0);
  const unitPrice = Number(product.priceAfterDiscount || product.price || 0);
  const hasDiscount = originalPrice > unitPrice && unitPrice > 0;
  const discountPercent = hasDiscount
    ? Math.round(((originalPrice - unitPrice) / originalPrice) * 100)
    : 0;
  const liked = isInWishlist(product._id);
  const reviewsList = reviewsState.data?.data || [];
  const ratingBars = getRatingBars(reviewsList);
  const relatedProducts = (relatedState.data?.data || []).filter((p) => p._id !== product._id);

  const handleBuyNow = async () => {
    await addToCart(product, quantity);
    navigate(user ? '/checkout' : '/cart');
  };

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: product.title, url: window.location.href });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        toast.success('Product link copied');
      }
    } catch {
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    try {
      await catalogService.addProductReview(product._id, {
        review: reviewForm.review,
        rating: Number(reviewForm.rating),
      });
      setReviewForm({ review: '', rating: 5 });
      setReviewsVersion((v) => v + 1);
      toast.success('Review submitted');
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleDeleteReview = async (reviewId) => {
    try {
      await catalogService.deleteReview(reviewId);
      setReviewsVersion((v) => v + 1);
      toast.success('Review deleted');
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="bg-gray-50/40 py-6 pb-14">
      <div className="container mx-auto px-4">
        
        <nav
          className="mb-6 flex flex-wrap items-center gap-2 text-xs text-gray-500 sm:text-sm"
          aria-label="Breadcrumb"
        >
          <Link to="/" className="inline-flex items-center gap-1.5 hover:text-primary-600">
            <FontAwesomeIcon icon={faHome} className="text-xs" />
            <span>Home</span>
          </Link>
          {product.category && (
            <>
              <FontAwesomeIcon icon={faChevronRight} className="text-[10px] text-gray-400" />
              <Link to={`/categories/${product.category._id}`} className="hover:text-primary-600">
                {product.category.name}
              </Link>
            </>
          )}
          {product.subcategory?.[0] && (
            <>
              <FontAwesomeIcon icon={faChevronRight} className="text-[10px] text-gray-400" />
              <Link
                to={`/subcategories/${product.subcategory[0]._id}`}
                className="hover:text-primary-600"
              >
                {product.subcategory[0].name}
              </Link>
            </>
          )}
          <FontAwesomeIcon icon={faChevronRight} className="text-[10px] text-gray-400" />
          <span className="font-medium text-gray-800">{product.title}</span>
        </nav>

        
        <div className="flex flex-col gap-8 lg:flex-row">
          
          <div className="lg:w-[360px] shrink-0">
            <div className="sticky top-28 rounded-2xl border border-gray-100 bg-white p-4 shadow-xs">
              <div className="mb-4 flex h-80 items-center justify-center overflow-hidden rounded-xl bg-gray-100/70 p-4">
                <img
                  src={mediaUrl(selectedImage || product.imageCover)}
                  alt={product.title}
                  className="max-h-full max-w-full object-contain"
                />
              </div>

              {gallery.length > 1 && (
                <div className="flex gap-2.5 overflow-x-auto pb-1">
                  {gallery.map((imgUrl) => {
                    const active = (selectedImage || product.imageCover) === imgUrl;
                    return (
                      <button
                        key={imgUrl}
                        type="button"
                        onClick={() => setSelectedImage(imgUrl)}
                        aria-label="View product thumbnail"
                        className={`h-20 w-20 shrink-0 overflow-hidden rounded-lg border-2 bg-gray-50 p-1 transition-colors ${
                          active ? 'border-blue-600' : 'border-transparent hover:border-gray-300'
                        }`}
                      >
                        <img src={mediaUrl(imgUrl)} alt="" className="h-full w-full object-contain" />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          
          <div className="flex-1 rounded-2xl border border-gray-100 bg-white p-6 shadow-xs sm:p-8">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              {product.category && (
                <Link
                  to={`/categories/${product.category._id}`}
                  className="rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700"
                >
                  {product.category.name}
                </Link>
              )}
              {product.brand && (
                <Link
                  to={`/products?brand=${product.brand._id}`}
                  className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600"
                >
                  {product.brand.name}
                </Link>
              )}
            </div>

            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">{product.title}</h1>

            <div className="mt-3 flex items-center gap-2.5 text-sm text-gray-500">
              <RatingStars rating={product.ratingsAverage} />
              <span>
                {Number(product.ratingsAverage || 0).toFixed(1).replace(/\.0$/, '')} (
                {product.ratingsQuantity || 0} reviews)
              </span>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <span className="text-3xl font-extrabold text-gray-900">{unitPrice} EGP</span>
              {hasDiscount && (
                <>
                  <span className="text-lg text-gray-400 line-through">{originalPrice} EGP</span>
                  <span className="rounded-full bg-red-500 px-3 py-1 text-xs font-semibold text-white">
                    Save {discountPercent}%
                  </span>
                </>
              )}
            </div>

            <div className="mt-4">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                  product.quantity > 0
                    ? 'bg-primary-50 text-primary-700'
                    : 'bg-red-50 text-red-600'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    product.quantity > 0 ? 'bg-primary-600' : 'bg-red-500'
                  }`}
                />
                {product.quantity > 0 ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>

            <hr className="my-5 border-gray-100" />

            <p className="text-sm leading-relaxed text-gray-600">{product.description}</p>

            
            <div className="mt-6">
              <label className="mb-2 block text-sm font-medium text-gray-700">Quantity</label>
              <div className="flex flex-wrap items-center gap-4">
                <div className="inline-flex items-center rounded-xl border border-gray-200 bg-white">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    disabled={quantity <= 1}
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="flex h-11 w-11 items-center justify-center text-gray-600 hover:text-gray-900 disabled:opacity-40"
                  >
                    <FontAwesomeIcon icon={faMinus} className="text-xs" />
                  </button>
                  <input
                    type="number"
                    min="1"
                    max={product.quantity || 99}
                    value={quantity}
                    onChange={(e) => {
                      const val = Math.max(
                        1,
                        Math.min(product.quantity || 99, Number(e.target.value) || 1)
                      );
                      setQuantity(val);
                    }}
                    aria-label="Quantity"
                    className="w-12 border-0 text-center text-sm font-semibold text-gray-800 focus:outline-none"
                  />
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    disabled={quantity >= (product.quantity || 99)}
                    onClick={() => setQuantity((q) => Math.min(product.quantity || 99, q + 1))}
                    className="flex h-11 w-11 items-center justify-center text-gray-600 hover:text-gray-900 disabled:opacity-40"
                  >
                    <FontAwesomeIcon icon={faPlus} className="text-xs" />
                  </button>
                </div>
                <span className="text-xs text-gray-500">{product.quantity || 0} available</span>
              </div>
            </div>

            
            <div className="mt-6 flex items-center justify-between rounded-xl bg-gray-50 px-5 py-4">
              <span className="text-sm text-gray-500">Total Price:</span>
              <span className="text-xl font-extrabold text-primary-600">
                {(unitPrice * quantity).toFixed(2)} EGP
              </span>
            </div>

            
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                disabled={!product.quantity}
                onClick={() => addToCart(product, quantity)}
                className="flex items-center justify-center gap-2 rounded-xl bg-primary-600 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-primary-700 transition-colors disabled:opacity-50"
              >
                <FontAwesomeIcon icon={faCartShopping} />
                <span>Add to Cart</span>
              </button>

              <button
                type="button"
                disabled={!product.quantity}
                onClick={handleBuyNow}
                className="flex items-center justify-center gap-2 rounded-xl bg-gray-900 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-gray-800 transition-colors disabled:opacity-50"
              >
                <FontAwesomeIcon icon={faBolt} />
                <span>Buy Now</span>
              </button>
            </div>

            
            <div className="mt-3 flex gap-3">
              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                className={`flex flex-1 items-center justify-center gap-2 rounded-xl border py-3 text-sm font-medium transition-colors ${
                  liked
                    ? 'border-red-200 bg-red-50 text-red-600'
                    : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                <FontAwesomeIcon icon={liked ? faHeartSolid : faHeartRegular} />
                <span>{liked ? 'Added to Wishlist' : 'Add to Wishlist'}</span>
              </button>

              <button
                type="button"
                onClick={handleShare}
                aria-label="Share product"
                className="flex h-12 w-12 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
              >
                <FontAwesomeIcon icon={faShareNodes} />
              </button>
            </div>

            
            <div className="mt-6 grid grid-cols-1 gap-4 border-t border-gray-100 pt-5 sm:grid-cols-3">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-50 text-primary-600">
                  <FontAwesomeIcon icon={faTruck} />
                </span>
                <div>
                  <p className="text-xs font-semibold text-gray-800">Free Delivery</p>
                  <p className="text-[11px] text-gray-500">Orders over 500 EGP</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-50 text-primary-600">
                  <FontAwesomeIcon icon={faRotateLeft} />
                </span>
                <div>
                  <p className="text-xs font-semibold text-gray-800">14-Day Returns</p>
                  <p className="text-[11px] text-gray-500">Money back</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-50 text-primary-600">
                  <FontAwesomeIcon icon={faShieldHalved} />
                </span>
                <div>
                  <p className="text-xs font-semibold text-gray-800">Secure Payment</p>
                  <p className="text-[11px] text-gray-500">Protected Checkout</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        
        <section className="mt-8 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xs">
          <div
            role="tablist"
            aria-label="Product details tabs"
            className="flex overflow-x-auto border-b border-gray-200"
          >
            {[
              ['details', 'Product Details', faBox],
              ['reviews', `Reviews (${reviewsList.length || product.ratingsQuantity || 0})`, faStar],
              ['shipping', 'Shipping & Returns', faTruck],
            ].map(([key, label, icon]) => {
              const selected = activeTab === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(key)}
                  className={`relative flex shrink-0 items-center gap-2 px-6 py-4 text-sm font-medium transition-colors ${
                    selected
                      ? 'text-primary-600 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-primary-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <FontAwesomeIcon icon={icon} className="text-xs" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          <div className="p-6 sm:p-8">
            {activeTab === 'details' && (
              <div role="tabpanel" className="space-y-6">
                <div>
                  <h2 className="mb-2 text-base font-bold text-gray-900">About this Product</h2>
                  <p className="text-sm leading-relaxed text-gray-600">{product.description}</p>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div className="rounded-xl bg-gray-50 p-5">
                    <h3 className="mb-4 text-sm font-semibold text-gray-800">
                      Product Information
                    </h3>
                    <dl className="space-y-2.5 text-sm">
                      <div className="flex justify-between">
                        <dt className="text-gray-500">Category</dt>
                        <dd className="font-medium text-gray-800">
                          {product.category?.name || 'General'}
                        </dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-gray-500">Subcategory</dt>
                        <dd className="font-medium text-gray-800">
                          {product.subcategory?.[0]?.name || 'Standard'}
                        </dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-gray-500">Brand</dt>
                        <dd className="font-medium text-gray-800">
                          {product.brand?.name || 'FreshCart'}
                        </dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-gray-500">Items Sold</dt>
                        <dd className="font-medium text-gray-800">{product.sold || 0}+ sold</dd>
                      </div>
                    </dl>
                  </div>

                  <div className="rounded-xl bg-gray-50 p-5">
                    <h3 className="mb-4 text-sm font-semibold text-gray-800">Key Features</h3>
                    <ul className="space-y-2.5 text-sm text-gray-600">
                      {[
                        'Premium Quality Product',
                        'Authenticity Guarantee',
                        'Fast & Secure Packaging',
                        'Quality Tested',
                      ].map((feat) => (
                        <li key={feat} className="flex items-center gap-2.5">
                          <FontAwesomeIcon icon={faCheck} className="text-primary-600 text-xs" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div role="tabpanel" className="space-y-8">
                <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
                  <div className="md:col-span-3 text-center">
                    <p className="text-5xl font-extrabold text-gray-900">
                      {Number(product.ratingsAverage || 0).toFixed(1)}
                    </p>
                    <div className="my-2 flex justify-center">
                      <RatingStars rating={product.ratingsAverage} />
                    </div>
                    <p className="text-xs text-gray-500">
                      Based on {product.ratingsQuantity || 0} reviews
                    </p>
                  </div>

                  <div className="md:col-span-9 space-y-2.5">
                    {ratingBars.map(([label, pct]) => (
                      <div key={label} className="flex items-center gap-3 text-xs text-gray-500">
                        <span className="w-12 shrink-0">{label}</span>
                        <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-200">
                          <div
                            className="h-full rounded-full bg-yellow-400"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="w-9 text-right">{pct}%</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-6">
                  {reviewsList.length > 0 ? (
                    <div className="space-y-4">
                      {reviewsList.map((rev) => (
                        <div
                          key={rev._id}
                          className="rounded-xl border border-gray-100 bg-gray-50/70 p-4"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-semibold text-gray-800">
                              {rev.user?.name || 'FreshCart Customer'}
                            </span>
                            <RatingStars rating={rev.rating} />
                          </div>
                          <p className="mt-1.5 text-sm text-gray-600">{rev.review}</p>
                          {rev.user?._id === user?.id && (
                            <button
                              type="button"
                              onClick={() => handleDeleteReview(rev._id)}
                              className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-red-600 hover:underline"
                            >
                              <FontAwesomeIcon icon={faTrash} />
                              <span>Delete review</span>
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-8 text-center">
                      <FontAwesomeIcon
                        icon={faStar}
                        className="mb-3 text-3xl text-gray-300"
                      />
                      <p className="text-sm text-gray-500">
                        Customer reviews will be displayed here.
                      </p>
                    </div>
                  )}

                  {user && (
                    <form
                      onSubmit={handleReviewSubmit}
                      className="mt-6 rounded-xl border border-gray-200 p-5 space-y-4"
                    >
                      <h3 className="text-sm font-bold text-gray-900">Write a Review</h3>
                      <textarea
                        required
                        rows="3"
                        value={reviewForm.review}
                        onChange={(e) => setReviewForm({ ...reviewForm, review: e.target.value })}
                        placeholder="Share your thoughts about this product..."
                        className="w-full rounded-xl border border-gray-200 p-3 text-sm focus:border-primary-500 focus:outline-none"
                      />
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <label className="flex items-center gap-2 text-sm text-gray-600">
                          <span>Rating:</span>
                          <select
                            value={reviewForm.rating}
                            onChange={(e) =>
                              setReviewForm({ ...reviewForm, rating: e.target.value })
                            }
                            className="rounded-lg border border-gray-200 px-3 py-1.5 text-sm"
                          >
                            {[5, 4, 3, 2, 1].map((r) => (
                              <option key={r} value={r}>
                                {r} Stars
                              </option>
                            ))}
                          </select>
                        </label>
                        <button
                          type="submit"
                          className="rounded-xl bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-700"
                        >
                          Submit Review
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'shipping' && (
              <div role="tabpanel" className="space-y-6">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div className="rounded-2xl bg-green-50 p-6">
                    <div className="mb-4 flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-600 text-white">
                        <FontAwesomeIcon icon={faTruck} />
                      </span>
                      <h3 className="text-base font-bold text-gray-900">Shipping Information</h3>
                    </div>
                    <ul className="space-y-2.5 text-sm text-gray-600">
                      {[
                        'Free shipping on orders over 500 EGP',
                        'Standard delivery: 3-5 business days',
                        'Express delivery available (1-2 business days)',
                        'Track your order in real-time',
                      ].map((item) => (
                        <li key={item} className="flex items-center gap-2.5">
                          <FontAwesomeIcon icon={faCheck} className="text-primary-600 text-xs" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl bg-green-50 p-6">
                    <div className="mb-4 flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-600 text-white">
                        <FontAwesomeIcon icon={faRotateLeft} />
                      </span>
                      <h3 className="text-base font-bold text-gray-900">Returns &amp; Refunds</h3>
                    </div>
                    <ul className="space-y-2.5 text-sm text-gray-600">
                      {[
                        '30-day hassle-free returns',
                        'Full refund or exchange available',
                        'Free return shipping on defective items',
                        'Easy online return process',
                      ].map((item) => (
                        <li key={item} className="flex items-center gap-2.5">
                          <FontAwesomeIcon icon={faCheck} className="text-primary-600 text-xs" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-xl bg-gray-50 p-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gray-200 text-gray-600">
                    <FontAwesomeIcon icon={faShieldHalved} />
                  </span>
                  <div>
                    <h4 className="text-sm font-bold text-gray-900">Buyer Protection</h4>
                    <p className="mt-0.5 text-xs text-gray-500">
                      Get a full refund if your order doesn&apos;t arrive or isn&apos;t as described.
                      We ensure your shopping experience is safe and secure.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        
        {relatedProducts.length > 0 && (
          <section className="mt-12">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="bg-linear-to-b from-emerald-500 to-emerald-700 h-7 w-1.5 rounded-full" />
                <h2 className="text-xl font-bold text-gray-900 md:text-2xl">Related Products</h2>
              </div>
              <Link
                to={`/categories/${product.category?._id}`}
                className="text-sm font-medium text-primary-600 hover:underline"
              >
                View More
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {relatedProducts.slice(0, 5).map((item) => (
                <ProductCard key={item._id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
