import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowRight,
  faBagShopping,
  faCreditCard,
  faShieldHalved,
} from '@fortawesome/free-solid-svg-icons';
import { toast } from 'react-toastify';
import { useStore } from '../context/StoreContext';
import { useFetch } from '../hooks/useFetch';
import { addressService, mediaUrl, orderService } from '../services/api';

export function Checkout() {
  const { cart, setCart } = useStore();
  const navigate = useNavigate();

  const [addrVersion, setAddrVersion] = useState(0);
  const savedAddresses = useFetch(() => addressService.getAddresses(), [addrVersion]);

  const [address, setAddress] = useState({
    name: 'Home',
    details: '',
    phone: '',
    city: '',
  });
  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [submitting, setSubmitting] = useState(false);

  const items = cart?.data?.products || [];
  const total = Number(cart?.data?.totalPriceAfterDiscount || cart?.data?.totalCartPrice || 0);

  if (!items.length) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-gray-900">Your cart is empty</h1>
        <p className="mt-2 text-sm text-gray-500">Add items before proceeding to checkout.</p>
        <Link
          to="/products"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary-600 px-6 py-3 text-sm font-semibold text-white hover:bg-primary-700"
        >
          <span>Explore Products</span>
          <FontAwesomeIcon icon={faArrowRight} />
        </Link>
      </div>
    );
  }

  const handleSaveAddress = async () => {
    try {
      await addressService.addAddress(address);
      setAddrVersion((v) => v + 1);
      toast.success('Address saved');
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    if (!cart?.cartId) {
      toast.error('Please sign in to complete your order');
      navigate('/login');
      return;
    }

    setSubmitting(true);
    const { name: _label, ...shippingAddress } = address;

    try {
      if (paymentMethod === 'cash') {
        await orderService.createCashOrder(cart.cartId, shippingAddress);
        setCart(null);
        toast.success('Order placed successfully');
        navigate('/allorders');
      } else {
        const res = await orderService.createCheckoutSession(cart.cartId, shippingAddress);
        window.location.href = res.session.url;
      }
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-gray-50/40 py-8 pb-16">
      <div className="container mx-auto px-4">
        <nav className="mb-4 text-sm text-gray-500" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-primary-600">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link to="/cart" className="hover:text-primary-600">
            Shopping Cart
          </Link>
          <span className="mx-2">/</span>
          <span className="font-medium text-gray-800">Checkout</span>
        </nav>

        <h1 className="mb-6 text-2xl font-bold text-gray-900 sm:text-3xl">Checkout</h1>

        <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-6">
            
            <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-50 text-xs font-bold text-primary-600">
                  01
                </span>
                <div>
                  <h2 className="text-base font-bold text-gray-900">Delivery Address</h2>
                  <p className="text-xs text-gray-500">Where should we bring your order?</p>
                </div>
              </div>

              {savedAddresses.data?.data?.length > 0 && (
                <div className="mb-5 space-y-2">
                  <p className="text-xs font-semibold text-gray-600">Saved Addresses</p>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {savedAddresses.data.data.map((item) => (
                      <button
                        key={item._id}
                        type="button"
                        onClick={() => {
                          setSelectedAddressId(item._id);
                          setAddress({
                            name: item.name || 'Home',
                            details: item.details || '',
                            phone: item.phone || '',
                            city: item.city || '',
                          });
                        }}
                        className={`rounded-xl border p-3 text-left transition-colors ${
                          selectedAddressId === item._id
                            ? 'border-primary-600 bg-primary-50/40'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <p className="text-xs font-bold text-gray-800">{item.name}</p>
                        <p className="mt-0.5 text-xs text-gray-500">
                          {item.details}, {item.city} • {item.phone}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="addr-label" className="mb-1.5 block text-xs font-semibold text-gray-700">
                    Address Label
                  </label>
                  <input
                    id="addr-label"
                    type="text"
                    required
                    value={address.name}
                    onChange={(e) => setAddress({ ...address, name: e.target.value })}
                    placeholder="Home, Work..."
                    className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm focus:border-primary-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="addr-city" className="mb-1.5 block text-xs font-semibold text-gray-700">
                    City
                  </label>
                  <input
                    id="addr-city"
                    type="text"
                    required
                    value={address.city}
                    onChange={(e) => setAddress({ ...address, city: e.target.value })}
                    placeholder="Cairo, Giza..."
                    className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm focus:border-primary-500 focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="addr-details" className="mb-1.5 block text-xs font-semibold text-gray-700">
                    Street &amp; Building Details
                  </label>
                  <input
                    id="addr-details"
                    type="text"
                    required
                    value={address.details}
                    onChange={(e) => setAddress({ ...address, details: e.target.value })}
                    placeholder="Street, building, apartment"
                    className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm focus:border-primary-500 focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="addr-phone" className="mb-1.5 block text-xs font-semibold text-gray-700">
                    Phone Number
                  </label>
                  <input
                    id="addr-phone"
                    type="tel"
                    required
                    value={address.phone}
                    onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                    placeholder="01xxxxxxxxx"
                    className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm focus:border-primary-500 focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={handleSaveAddress}
                className="mt-4 text-xs font-semibold text-primary-600 hover:underline"
              >
                + Save this address to my profile
              </button>
            </section>

            
            <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-50 text-xs font-bold text-primary-600">
                  02
                </span>
                <div>
                  <h2 className="text-base font-bold text-gray-900">Payment Method</h2>
                  <p className="text-xs text-gray-500">Choose how you&apos;d like to pay</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  ['cash', 'Cash on Delivery', 'Pay when your order arrives', faBagShopping],
                  ['online', 'Credit or Debit Card', 'Secure online card checkout', faCreditCard],
                ].map(([key, title, desc, icon]) => (
                  <label
                    key={key}
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition-colors ${
                      paymentMethod === key
                        ? 'border-primary-600 bg-primary-50/40'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={key}
                      checked={paymentMethod === key}
                      onChange={() => setPaymentMethod(key)}
                      className="accent-primary-600"
                    />
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
                      <FontAwesomeIcon icon={icon} />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-gray-800">{title}</p>
                      <p className="text-xs text-gray-500">{desc}</p>
                    </div>
                  </label>
                ))}
              </div>
            </section>
          </div>

          <aside className="lg:col-span-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-xs sticky top-28">
            <h2 className="mb-4 text-lg font-bold text-gray-900">Your Order</h2>

            <div className="max-h-64 space-y-3 overflow-y-auto border-b border-gray-100 pb-4">
              {items.map(({ product, count, price }) => (
                <div key={product._id} className="flex items-center gap-3">
                  <img
                    src={mediaUrl(product.imageCover)}
                    alt=""
                    className="h-12 w-12 rounded-lg border border-gray-100 object-contain p-1"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold text-gray-800">{product.title}</p>
                    <p className="text-[11px] text-gray-400">Qty {count}</p>
                  </div>
                  <span className="text-xs font-bold text-gray-800">
                    {(Number(price || product.price || 0) * count).toLocaleString()} EGP
                  </span>
                </div>
              ))}
            </div>

            <div className="my-4 space-y-2 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Delivery</span>
                <span className="font-semibold text-primary-600">Free</span>
              </div>
              <div className="flex justify-between pt-2 text-base font-bold text-gray-900">
                <span>Total</span>
                <span className="text-xl font-extrabold text-primary-600">
                  {total.toLocaleString()} EGP
                </span>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary-600 py-3.5 text-sm font-semibold text-white hover:bg-primary-700 transition-colors disabled:opacity-60"
            >
              <span>
                {submitting
                  ? 'Processing...'
                  : paymentMethod === 'cash'
                    ? 'Place Order'
                    : 'Pay Securely'}
              </span>
              <FontAwesomeIcon icon={faArrowRight} />
            </button>

            <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-gray-400">
              <FontAwesomeIcon icon={faShieldHalved} className="text-primary-600" />
              <span>Your payment details are encrypted and secure</span>
            </p>
          </aside>
        </form>
      </div>
    </div>
  );
}
