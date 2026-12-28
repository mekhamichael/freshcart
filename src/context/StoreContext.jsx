import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { authService, cartService, catalogService, getEffectiveProductPrice, wishlistService } from '../services/api';

const StoreContext = createContext(null);

const GUEST_CART_KEY = 'freshcart_guest_cart';
const GUEST_WISH_KEY = 'freshcart_guest_wishlist';

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function buildGuestCart(items) {
  const normalized = (Array.isArray(items) ? items : []).map((item) => ({
    ...item,
    price: getEffectiveProductPrice(item.product, item.price),
  }));
  const totalCartPrice = normalized.reduce(
    (sum, item) => sum + Number(item.price || 0) * Number(item.count || 1),
    0
  );
  const numOfCartItems = normalized.reduce((sum, item) => sum + Number(item.count || 1), 0);

  return {
    cartId: null,
    numOfCartItems,
    data: {
      products: normalized,
      totalCartPrice,
      totalPriceAfterDiscount: null,
    },
  };
}

export function StoreProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState(() => {
    if (localStorage.getItem('token')) return null;
    return buildGuestCart(readStorage(GUEST_CART_KEY, []));
  });
  const [wishlist, setWishlist] = useState(() => {
    if (localStorage.getItem('token')) return [];
    return readStorage(GUEST_WISH_KEY, []);
  });

  const persistGuestCart = (items) => {
    const normalized = (Array.isArray(items) ? items : []).map((item) => ({
      ...item,
      price: getEffectiveProductPrice(item.product, item.price),
    }));
    localStorage.setItem(GUEST_CART_KEY, JSON.stringify(normalized));
    setCart(buildGuestCart(normalized));
  };

  const persistGuestWishlist = (items) => {
    localStorage.setItem(GUEST_WISH_KEY, JSON.stringify(items));
    setWishlist(items);
  };

  const loadCart = useCallback(async () => {
    if (!localStorage.getItem('token')) {
      setCart(buildGuestCart(readStorage(GUEST_CART_KEY, [])));
      return;
    }
    try {
      const response = await cartService.getCart();
      setCart(response);
    } catch {
      setCart(null);
    }
  }, []);

  const loadWishlist = useCallback(async () => {
    if (!localStorage.getItem('token')) {
      setWishlist(readStorage(GUEST_WISH_KEY, []));
      return;
    }
    try {
      const response = await wishlistService.getWishlist();
      setWishlist(response.data || []);
    } catch {
      setWishlist([]);
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    setCart(buildGuestCart(readStorage(GUEST_CART_KEY, [])));
    setWishlist(readStorage(GUEST_WISH_KEY, []));
    toast.info('Signed out');
  }, []);

  useEffect(() => {
    if (!token) {
      setUser(null);
      setCart(buildGuestCart(readStorage(GUEST_CART_KEY, [])));
      setWishlist(readStorage(GUEST_WISH_KEY, []));
      return;
    }

    let cancelled = false;

    authService
      .verifyToken()
      .then(async (res) => {
        if (cancelled) return;
        setUser(res.decoded);
        const guestCartItems = readStorage(GUEST_CART_KEY, []);
        if (guestCartItems.length) {
          await Promise.allSettled(
            guestCartItems.map((entry) => cartService.addItem(entry.product._id, entry.count))
          );
          localStorage.removeItem(GUEST_CART_KEY);
        }

        const guestWishItems = readStorage(GUEST_WISH_KEY, []);
        if (guestWishItems.length) {
          await Promise.allSettled(
            guestWishItems.map((entry) => wishlistService.addItem(entry._id))
          );
          localStorage.removeItem(GUEST_WISH_KEY);
        }

        await Promise.all([loadCart(), loadWishlist()]);
      })
      .catch(() => {
        if (!cancelled) {
          localStorage.removeItem('token');
          setToken(null);
          setUser(null);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [token, loadCart, loadWishlist]);

  const login = useCallback((newToken) => {
    localStorage.setItem('token', newToken);
    setToken(newToken);
  }, []);

  const addToCart = async (productOrId, count = 1) => {
    const productId = typeof productOrId === 'string' ? productOrId : productOrId?._id;
    if (!productId) return;

    if (!token) {
      let productObj = typeof productOrId === 'object' ? productOrId : null;
      if (!productObj) {
        try {
          const res = await catalogService.getProductById(productId);
          productObj = res.data;
        } catch (err) {
          toast.error(err.message);
          return;
        }
      }

      const unitPrice = Number(productObj.priceAfterDiscount || productObj.price || 0);
      const currentItems = readStorage(GUEST_CART_KEY, []);
      const existingIndex = currentItems.findIndex((item) => item.product._id === productId);

      if (existingIndex >= 0) {
        currentItems[existingIndex] = {
          ...currentItems[existingIndex],
          count: currentItems[existingIndex].count + count,
        };
      } else {
        currentItems.push({
          count,
          price: unitPrice,
          product: productObj,
        });
      }

      persistGuestCart(currentItems);
      toast.success('Added to cart');
      return;
    }

    try {
      const response = await cartService.addItem(productId, count);
      if (response?.data) {
        setCart(response);
      } else {
        await loadCart();
      }
      toast.success('Added to cart');
    } catch (err) {
      toast.error(err.message);
    }
  };

  const updateCartQuantity = async (productId, count) => {
    if (count < 1) return;

    if (!token) {
      const currentItems = readStorage(GUEST_CART_KEY, []).map((item) =>
        item.product._id === productId ? { ...item, count } : item
      );
      persistGuestCart(currentItems);
      toast.success('Cart updated');
      return;
    }

    try {
      const response = await cartService.updateQuantity(productId, count);
      setCart(response);
      toast.success('Cart updated');
    } catch (err) {
      toast.error(err.message);
    }
  };

  const removeFromCart = async (productId) => {
    if (!token) {
      const nextItems = readStorage(GUEST_CART_KEY, []).filter(
        (item) => item.product._id !== productId
      );
      persistGuestCart(nextItems);
      toast.success('Item removed from cart');
      return;
    }

    try {
      const response = await cartService.removeItem(productId);
      setCart(response);
      toast.success('Item removed from cart');
    } catch (err) {
      toast.error(err.message);
    }
  };

  const clearCart = async () => {
    if (!token) {
      persistGuestCart([]);
      toast.success('Cart cleared');
      return;
    }

    try {
      await cartService.clearCart();
      setCart(null);
      toast.success('Cart cleared');
    } catch (err) {
      toast.error(err.message);
    }
  };

  const toggleWishlist = async (productOrId) => {
    const productId = typeof productOrId === 'string' ? productOrId : productOrId?._id;
    if (!productId) return;

    const exists = wishlist.some((item) => item._id === productId);

    if (!token) {
      const current = readStorage(GUEST_WISH_KEY, []);
      if (exists) {
        persistGuestWishlist(current.filter((item) => item._id !== productId));
        toast.info('Removed from wishlist');
      } else {
        let productObj = typeof productOrId === 'object' ? productOrId : null;
        if (!productObj) {
          try {
            const res = await catalogService.getProductById(productId);
            productObj = res.data;
          } catch (err) {
            toast.error(err.message);
            return;
          }
        }
        persistGuestWishlist([...current, productObj]);
        toast.success('Added to wishlist');
      }
      return;
    }

    try {
      if (exists) {
        await wishlistService.removeItem(productId);
        toast.info('Removed from wishlist');
      } else {
        await wishlistService.addItem(productId);
        toast.success('Added to wishlist');
      }
      await loadWishlist();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const isInWishlist = (productId) => wishlist.some((item) => item._id === productId);
  const isInCart = (productId) =>
    (cart?.data?.products || []).some((entry) => entry.product?._id === productId);

  const cartCount =
    cart?.numOfCartItems ??
    (cart?.data?.products || []).reduce((sum, item) => sum + Number(item.count || 0), 0);

  return (
    <StoreContext.Provider
      value={{
        token,
        user,
        cart,
        setCart,
        cartCount,
        wishlist,
        login,
        logout,
        loadCart,
        loadWishlist,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        isInWishlist,
        isInCart,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
