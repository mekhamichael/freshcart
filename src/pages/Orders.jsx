import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faBoxOpen } from '@fortawesome/free-solid-svg-icons';
import { ErrorBanner } from '../components/LoadingGrid';
import { useStore } from '../context/StoreContext';
import { useFetch } from '../hooks/useFetch';
import { mediaUrl, orderService } from '../services/api';

export function Orders() {
  const { user } = useStore();
  const ordersState = useFetch(
    () => (user?.id ? orderService.getUserOrders(user.id) : Promise.resolve(null)),
    [user?.id]
  );

  const orders = Array.isArray(ordersState.data)
    ? ordersState.data
    : ordersState.data?.data || [];

  return (
    <div className="bg-gray-50/40 py-8 pb-16">
      <div className="container mx-auto px-4">
        <nav className="mb-4 text-sm text-gray-500" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-primary-600">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="font-medium text-gray-800">Order History</span>
        </nav>

        <h1 className="mb-2 text-2xl font-bold text-gray-900 sm:text-3xl">Order History</h1>
        <p className="mb-7 text-sm text-gray-500">
          Track your recent purchases and inspect order details.
        </p>

        {ordersState.error && <ErrorBanner message={ordersState.error} />}
        {ordersState.loading || !user ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-24 animate-pulse rounded-2xl bg-white border border-gray-200" />
            ))}
          </div>
        ) : !orders.length ? (
          <div className="rounded-2xl border border-gray-200 bg-white py-20 text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 text-2xl text-gray-400">
              <FontAwesomeIcon icon={faBoxOpen} />
            </div>
            <h2 className="text-xl font-bold text-gray-900">No orders yet</h2>
            <p className="mt-1 text-sm text-gray-500">
              Once you place an order, it will appear right here.
            </p>
            <Link
              to="/products"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary-600 px-6 py-3 text-sm font-semibold text-white hover:bg-primary-700"
            >
              <span>Start Shopping</span>
              <FontAwesomeIcon icon={faArrowRight} />
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {[...orders].reverse().map((order) => (
              <details
                key={order._id}
                className="group rounded-2xl border border-gray-200 bg-white shadow-xs"
              >
                <summary className="flex cursor-pointer flex-wrap items-center justify-between gap-4 p-5 list-none">
                  <div>
                    <p className="text-sm font-bold text-gray-900">Order #{order.id}</p>
                    <p className="text-xs text-gray-500">
                      {new Date(order.createdAt).toLocaleDateString('en-GB')}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-gray-900">
                      {Number(order.totalOrderPrice || 0).toLocaleString()} EGP
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        order.isDelivered
                          ? 'bg-primary-50 text-primary-700'
                          : 'bg-amber-50 text-amber-700'
                      }`}
                    >
                      {order.isDelivered ? 'Delivered' : 'Processing'}
                    </span>
                  </div>
                </summary>

                <div className="border-t border-gray-100 p-5 space-y-3">
                  <p className="text-xs text-gray-500">
                    {order.isPaid ? 'Paid' : 'Payment due'} • {order.paymentMethodType}
                  </p>
                  <div className="space-y-2.5">
                    {(order.cartItems || []).map((item) => (
                      <div key={item._id} className="flex items-center gap-3 text-sm">
                        <img
                          src={mediaUrl(item.product?.imageCover)}
                          alt=""
                          className="h-11 w-11 rounded-lg border border-gray-100 object-contain p-1"
                        />
                        <span className="flex-1 text-gray-700">{item.product?.title}</span>
                        <span className="font-semibold text-gray-900">x {item.count}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </details>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
