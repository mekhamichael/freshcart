import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowRight,
  faCheck,
  faEnvelope,
  faLeaf,
  faHeadset,
  faPaperPlane,
  faPhone,
  faTag,
  faTruck,
} from '@fortawesome/free-solid-svg-icons';
import { toast } from 'react-toastify';

export function NewsletterAppSection() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    toast.success('Subscribed to FreshCart newsletter!');
  };

  return (
    <section className="bg-linear-to-b from-white to-gray-50 py-16">
      <div className="container mx-auto px-4">
        <div className="bg-linear-to-br from-emerald-50 via-white to-teal-50 grid grid-cols-1 items-center gap-8 rounded-[2.5rem] border border-emerald-100/70 p-8 shadow-2xl shadow-emerald-500/10 lg:grid-cols-5 lg:p-14">
          <div className="lg:col-span-3 space-y-6">
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500 text-white shadow-md shadow-emerald-500/25">
                <FontAwesomeIcon icon={faEnvelope} className="text-lg" />
              </div>
              <div>
                <p className="text-xs font-bold tracking-wider text-emerald-600 uppercase">
                  Newsletter
                </p>
                <p className="text-xs text-gray-500">FreshCart updates</p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold leading-tight text-gray-900 md:text-4xl">
                Get the Freshest Updates
                <br />
                <span className="text-emerald-600">Delivered Free</span>
              </h2>
              <p className="mt-3 text-base text-gray-500">
                Product picks and helpful updates for your shopping.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {[
                [faLeaf, 'Fresh Picks Weekly'],
                [faTruck, 'Free Delivery Codes'],
                [faTag, 'Members-Only Deals'],
              ].map(([icon, label]) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-white px-4 py-2 text-xs font-medium text-gray-700 shadow-xs"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-[10px] text-emerald-600">
                    <FontAwesomeIcon icon={icon} />
                  </span>
                  {label}
                </span>
              ))}
            </div>

            <form onSubmit={handleSubscribe} className="space-y-2.5 pt-1">
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={subscribed}
                  placeholder="you@example.com"
                  aria-label="Email address for newsletter"
                  className="flex-1 rounded-2xl border border-gray-200 bg-white px-5 py-3.5 text-sm text-gray-700 placeholder:text-gray-400 shadow-xs focus:border-emerald-500 focus:outline-none disabled:bg-gray-50"
                />
                <button
                  type="submit"
                  disabled={subscribed}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 hover:bg-emerald-700 px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-emerald-600/20 transition-colors disabled:opacity-75"
                >
                  <span>{subscribed ? 'Subscribed' : 'Subscribe'}</span>
                  <FontAwesomeIcon icon={subscribed ? faCheck : faArrowRight} />
                </button>
              </div>
              <p className="text-xs text-gray-400">
                Unsubscribe anytime.
              </p>
            </form>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-linear-to-br from-gray-900 to-slate-800 rounded-3xl p-8 text-white shadow-xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-3 py-1 text-[11px] font-bold tracking-wide text-emerald-300 uppercase">
                <FontAwesomeIcon icon={faHeadset} /> FreshCart Support
              </span>
              <h3 className="mt-4 text-2xl font-bold">Need help with your order?</h3>
              <p className="mt-2 text-sm text-gray-300">Contact Michael Mekha directly.</p>
              <div className="mt-6 flex flex-col gap-3">
                <a href="tel:+201202521624" className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-white/10 px-4 py-3 transition-colors hover:bg-white/15">
                  <FontAwesomeIcon icon={faPhone} className="text-xl" />
                  <span className="text-sm font-semibold">+201202521624</span>
                </a>
                <a href="https://wa.me/201202521624" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-600">
                  <FontAwesomeIcon icon={faPaperPlane} />
                  Message on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
