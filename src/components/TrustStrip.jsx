import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faHeadset,
  faRotateLeft,
  faShieldHalved,
  faTruck,
} from '@fortawesome/free-solid-svg-icons';

const ITEMS = [
  { icon: faTruck, title: 'Free Shipping', desc: 'On orders over 500 EGP' },
  { icon: faRotateLeft, title: 'Easy Returns', desc: '14-day return policy' },
  { icon: faShieldHalved, title: 'Secure Payment', desc: 'Protected checkout' },
  { icon: faHeadset, title: 'Customer Support', desc: 'Contact us for help with your order' },
];

export function TrustStrip() {
  return (
    <section className="bg-primary-50 py-6 border-t border-primary-100/70" aria-label="Store guarantees">
      <div className="container mx-auto grid grid-cols-1 gap-6 px-4 sm:grid-cols-2 lg:grid-cols-4">
        {ITEMS.map((item) => (
          <div key={item.title} className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-100 text-primary-600">
              <FontAwesomeIcon icon={item.icon} className="text-lg" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-800">{item.title}</h3>
              <p className="text-xs text-gray-500">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
