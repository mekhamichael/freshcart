import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShieldHalved } from '@fortawesome/free-solid-svg-icons';

const PRIVACY_ARTICLES = [
  [
    'Article 1',
    'Information We Collect',
    '1.1 Account details (name, email, phone number). 1.2 Order and delivery addresses. 1.3 Device and session analytics. 1.4 Customer support correspondence.',
  ],
  [
    'Article 2',
    'How We Use Your Information',
    '2.1 Process and deliver orders. 2.2 Manage your FreshCart account. 2.3 Send order updates and alerts. 2.4 Improve store selection and performance. 2.5 Prevent fraud and unauthorized access.',
  ],
  [
    'Article 3',
    'Data Protection',
    'We apply industry-standard encryption and secure transport protocols to safeguard your account details and payment workflows.',
  ],
  [
    'Article 4',
    'Information Sharing',
    'We never sell your personal information. Data is shared only with essential delivery and payment partners required to fulfill your order.',
  ],
  [
    'Article 5',
    'Your Rights',
    'You can inspect, update, or remove your profile and saved delivery addresses at any time from your account settings.',
  ],
  [
    'Article 6',
    'Cookies',
    'Browser storage and cookies help preserve your sign-in session, cart items, and preferences across visits.',
  ],
  [
    'Article 7',
    'Data Retention',
    'Order records and account data are retained only as long as necessary to provide service and meet legal requirements.',
  ],
  [
    'Article 8',
    'Contact Us',
    'For privacy-related questions, contact Michael Mekha at +201202521624.',
  ],
];

export function Privacy() {
  return (
    <div className="bg-gray-50/40 pb-16">
      <div className="bg-linear-to-br from-primary-600 to-emerald-600 py-10 text-white">
        <div className="container mx-auto px-4">
          <nav className="mb-4 text-sm text-white/85" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="font-medium text-white">Privacy Policy</span>
          </nav>

          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 text-2xl">
              <FontAwesomeIcon icon={faShieldHalved} />
            </div>
            <div>
              <h1 className="text-3xl font-bold md:text-4xl">Privacy Policy</h1>
              <p className="mt-1 text-sm text-white/90">Last updated: February 2026</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-4xl px-4 py-10 space-y-6">
        <div className="rounded-2xl border border-primary-200 bg-primary-50 p-6">
          <h2 className="text-base font-bold text-primary-900">Your Privacy Matters</h2>
          <p className="mt-1 text-sm text-primary-800">
            FreshCart is committed to protecting your personal information and keeping your shopping
            experience transparent and secure.
          </p>
        </div>

        <div className="space-y-4">
          {PRIVACY_ARTICLES.map(([num, title, body]) => (
            <article
              key={num}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-primary-600">
                {num}
              </span>
              <h3 className="mt-1 text-lg font-bold text-gray-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
