import axios from 'axios';

export const apiClient = axios.create({
  baseURL: import.meta.env.DEV ? '/api' : 'https://ecommerce.routemisr.com/api',
  headers: { Accept: 'application/json' },
  timeout: 30000,
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.token = token;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message =
      error.response?.data?.errors?.msg ||
      error.response?.data?.message ||
      error.message ||
      'Request failed';
    return Promise.reject(new Error(message));
  }
);

const API_ORIGIN = 'https://ecommerce.routemisr.com';

export const mediaUrl = (url) =>
  import.meta.env.DEV && url?.startsWith(API_ORIGIN + '/Route-Academy-')
    ? url.slice(API_ORIGIN.length)
    : url || '';

export function getEffectiveProductPrice(product, fallbackPrice = product?.price) {
  const originalPrice = Number(product?.price || 0);
  const discountedPrice = Number(product?.priceAfterDiscount || 0);
  if (discountedPrice > 0 && originalPrice > 0 && discountedPrice < originalPrice) {
    return discountedPrice;
  }
  return Number(fallbackPrice ?? originalPrice);
}

const catalogPriceCache = new Map();

async function getCatalogProductPrice(productId) {
  if (catalogPriceCache.has(productId)) return catalogPriceCache.get(productId);
  try {
    const response = await apiClient.get(`/v1/products/${productId}`);
    const product = response?.data || null;
    if (product) catalogPriceCache.set(productId, product);
    return product;
  } catch {
    return null;
  }
}

export async function normalizeCartPrices(cart) {
  const cartData = cart?.data;
  if (!Array.isArray(cartData?.products)) return cart;

  const originalLineTotal = cartData.products.reduce(
    (sum, item) => sum + Number(item.price ?? item.product?.price ?? 0) * Number(item.count || 1),
    0
  );
  const originalSubtotal = Number(cartData.totalCartPrice ?? originalLineTotal);
  const originalTotal = cartData.totalPriceAfterDiscount == null
    ? null
    : Number(cartData.totalPriceAfterDiscount);
  const couponDiscount = originalTotal == null
    ? 0
    : Math.max(0, originalSubtotal - originalTotal);

  const products = await Promise.all(cartData.products.map(async (item) => {
    let product = item.product;
    if (product?._id && product.priceAfterDiscount == null) {
      const catalogProduct = await getCatalogProductPrice(product._id);
      if (catalogProduct) {
        product = {
          ...product,
          price: catalogProduct.price,
          priceAfterDiscount: catalogProduct.priceAfterDiscount,
        };
      }
    }
    return {
      ...item,
      product,
      price: getEffectiveProductPrice(product, item.price),
    };
  }));
  const totalCartPrice = products.reduce(
    (sum, item) => sum + Number(item.price || 0) * Number(item.count || 1),
    0
  );

  return {
    ...cart,
    data: {
      ...cartData,
      products,
      totalCartPrice,
      totalPriceAfterDiscount: originalTotal == null
        ? null
        : Math.max(0, totalCartPrice - couponDiscount),
    },
  };
}

export const authService = {
  signIn: (payload) => apiClient.post('/v1/auth/signin', payload),
  signUp: (payload) => apiClient.post('/v1/auth/signup', payload),
  verifyToken: () => apiClient.get('/v1/auth/verifyToken'),
  forgotPassword: (email) => apiClient.post('/v1/auth/forgotPasswords', { email }),
  verifyResetCode: (resetCode) => apiClient.post('/v1/auth/verifyResetCode', { resetCode }),
  resetPassword: (email, newPassword) =>
    apiClient.put('/v1/auth/resetPassword', { email, newPassword }),
  updateProfile: (payload) => apiClient.put('/v1/users/updateMe/', payload),
  changePassword: (payload) => apiClient.put('/v1/users/changeMyPassword', payload),
};

export const catalogService = {
  getProducts: (params) => apiClient.get('/v1/products', { params }),
  getProductById: (id) => apiClient.get(`/v1/products/${id}`),
  getCategories: (params) => apiClient.get('/v1/categories', { params }),
  getCategoryById: (id) => apiClient.get(`/v1/categories/${id}`),
  getCategorySubcategories: (id) => apiClient.get(`/v1/categories/${id}/subcategories`),
  getSubcategories: (params) => apiClient.get('/v1/subcategories', { params }),
  getSubcategoryById: (id) => apiClient.get(`/v1/subcategories/${id}`),
  getBrands: (params) => apiClient.get('/v1/brands', { params }),
  getBrandById: (id) => apiClient.get(`/v1/brands/${id}`),
  getProductReviews: (id) => apiClient.get(`/v1/products/${id}/reviews`),
  addProductReview: (id, payload) => apiClient.post(`/v1/products/${id}/reviews`, payload),
  deleteReview: (reviewId) => apiClient.delete(`/v1/reviews/${reviewId}`),
};

export const cartService = {
  getCart: () => apiClient.get('/v2/cart').then(normalizeCartPrices),
  addItem: (productId, count = 1) =>
    apiClient.post('/v2/cart', { productId, count }).then(normalizeCartPrices),
  updateQuantity: (productId, count) =>
    apiClient.put(`/v2/cart/${productId}`, { count }).then(normalizeCartPrices),
  removeItem: (productId) =>
    apiClient.delete(`/v2/cart/${productId}`).then(normalizeCartPrices),
  clearCart: () => apiClient.delete('/v2/cart'),
  applyCoupon: (couponName) =>
    apiClient.put('/v2/cart/applyCoupon', { couponName }).then(normalizeCartPrices),
};

export const wishlistService = {
  getWishlist: () => apiClient.get('/v1/wishlist'),
  addItem: (productId) => apiClient.post('/v1/wishlist', { productId }),
  removeItem: (productId) => apiClient.delete(`/v1/wishlist/${productId}`),
};

export const orderService = {
  createCashOrder: (cartId, shippingAddress) =>
    apiClient.post(`/v2/orders/${cartId}`, { shippingAddress }),
  createCheckoutSession: (cartId, shippingAddress) =>
    apiClient.post(`/v1/orders/checkout-session/${cartId}?url=${window.location.origin}`, {
      shippingAddress,
    }),
  getUserOrders: (userId) => apiClient.get(`/v1/orders/user/${userId}`),
};

export const addressService = {
  getAddresses: () => apiClient.get('/v1/addresses'),
  getAddressById: (id) => apiClient.get(`/v1/addresses/${id}`),
  addAddress: (payload) => apiClient.post('/v1/addresses', payload),
  deleteAddress: (id) => apiClient.delete(`/v1/addresses/${id}`),
};
