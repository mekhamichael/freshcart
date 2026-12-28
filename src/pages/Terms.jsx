import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFileContract } from '@fortawesome/free-solid-svg-icons';

const TERMS_ARTICLES = [
  [
    'Article 1',
    'Acceptance of Terms',
    'By accessing and placing orders on FreshCart, you agree to comply with these Terms of Service and all applicable regulations.',
  ],
  [
    'Article 2',
    'User Eligibility',
    'You must provide accurate information and be legally able to place orders in your jurisdiction.',
  ],
  [
    'Article 3',
    'Account Registration',
    'You are responsible for safeguarding your account password and any activities carried out under your account.',
  ],
  [
    'Article 4',
    'Orders and Payments',
    'All prices are displayed in EGP. Orders are confirmed upon checkout submission via Cash on Delivery or online payment.',
  ],
  [
    'Article 5',
    'Shipping and Delivery',
    'Free shipping applies to qualifying orders over 500 EGP. Delivery timelines vary by city and carrier availability.',
  ],
  [
    'Article 6',
    'Returns and Refunds',
    'Eligible items may be returned within the applicable return window in unused condition with original packaging.',
  ],
  [
    'Article 7',
    'Limitation of Liability',
    'FreshCart strives for accurate catalog descriptions and availability, while reserving the right to correct pricing or stock errors.',
  ],
  [
    'Article 8',
    'Contact Us',
    'Questions regarding these terms may be directed to Michael Mekha at +201202521624.',
  ],
];

export function Terms() {
  return (
    <div className="bg-gray-50/40 pb-16">
      <div className="bg-linear-to-br from-primary-600 to-emerald-600 py-10 text-white">
        <div className="container mx-auto px-4">
          <nav className="mb-4 text-sm text-white/85" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="font-medium text-white">Terms of Service</span>
          </nav>

          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 text-2xl">
              <FontAwesomeIcon icon={faFileContract} />
            </div>
            <div>
              <h1 className="text-3xl font-bold md:text-4xl">Terms of Service</h1>
              <p className="mt-1 text-sm text-white/90">Last updated: February 2026</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-4xl px-4 py-10 space-y-6">
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6">
          <h2 className="text-base font-bold text-amber-900">Important Notice</h2>
          <p className="mt-1 text-sm text-amber-800">
            Please read these terms carefully before creating an account or completing a purchase on
            FreshCart.
          </p>
        </div>

        <div className="space-y-4">
          {TERMS_ARTICLES.map(([num, title, body]) => (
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
