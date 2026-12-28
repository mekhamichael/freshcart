import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowRight,
  faHeadset,
  faPaperPlane,
  faPhone,
} from '@fortawesome/free-solid-svg-icons';
import {
  faFacebookF,
  faInstagram,
  faTwitter,
  faYoutube,
} from '@fortawesome/free-brands-svg-icons';
import { toast } from 'react-toastify';

export function Contact() {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.info('Please contact Michael Mekha at +201202521624 to send your message.');
  };

  return (
    <div className="bg-gray-50/40 pb-16">
      
      <div className="bg-linear-to-br from-primary-600 to-emerald-600 py-10 text-white">
        <div className="container mx-auto px-4">
          <nav className="mb-4 text-sm text-white/85" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="font-medium text-white">Contact Us</span>
          </nav>

          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 text-2xl shadow-sm">
              <FontAwesomeIcon icon={faHeadset} />
            </div>
            <div>
              <h1 className="text-3xl font-bold md:text-4xl">Contact Us</h1>
              <p className="mt-1 text-sm text-white/90">
                We&apos;d love to hear from you. Get in touch with our team.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-start gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-xs">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                <FontAwesomeIcon icon={faPhone} />
              </span>
              <div>
                <h2 className="text-sm font-bold text-gray-900">Contact Michael Mekha</h2>
                <p className="mt-0.5 text-xs text-gray-500">Call us directly</p>
                <a href="tel:+201202521624" className="mt-2 block text-sm font-semibold text-primary-600 hover:underline">
                  +201202521624
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-xs">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                <FontAwesomeIcon icon={faHeadset} />
              </span>
              <div>
                <h2 className="text-sm font-bold text-gray-900">WhatsApp</h2>
                <p className="mt-0.5 text-xs text-gray-500">Send a message directly</p>
                <a href="https://wa.me/201202521624" target="_blank" rel="noreferrer" className="mt-2 block text-sm font-semibold text-primary-600 hover:underline">
                  Chat with Michael
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-xs">
              <h2 className="mb-3 text-sm font-bold text-gray-900">Follow Us</h2>
              <div className="flex items-center gap-3">
                {[
                  ['Facebook', faFacebookF],
                  ['Twitter', faTwitter],
                  ['Instagram', faInstagram],
                  ['YouTube', faYoutube],
                ].map(([label, icon]) => (
                  <a
                    key={label}
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition-colors hover:bg-primary-600 hover:text-white"
                  >
                    <FontAwesomeIcon icon={icon} className="text-xs" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-xs sm:p-8">
              <div className="mb-6 flex items-center gap-3.5">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                  <FontAwesomeIcon icon={faHeadset} />
                </span>
                <div>
                  <h2 className="text-lg font-bold text-gray-900">Send us a Message</h2>
                  <p className="text-xs text-gray-500">
                    Complete the form, then contact us using the number shown
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-semibold text-gray-700"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="John Doe"
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-primary-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-semibold text-gray-700"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="john@example.com"
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-primary-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-xs font-semibold text-gray-700"
                  >
                    Subject
                  </label>
                  <select
                    id="contact-subject"
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 focus:border-primary-500 focus:outline-none"
                  >
                    <option value="">Select a subject</option>
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Order Support">Order Support</option>
                    <option value="Shipping Question">Shipping Question</option>
                    <option value="Returns & Refunds">Returns &amp; Refunds</option>
                    <option value="Product Information">Product Information</option>
                    <option value="Feedback & Suggestions">Feedback &amp; Suggestions</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-semibold text-gray-700"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows="5"
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="How can we help you?"
                    className="w-full rounded-xl border border-gray-200 p-4 text-sm focus:border-primary-500 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-7 py-3.5 text-sm font-semibold text-white hover:bg-primary-700 transition-colors"
                >
                  <FontAwesomeIcon icon={faPaperPlane} className="text-xs" />
                  <span>Show Contact Number</span>
                </button>
              </form>
            </div>

            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-primary-100 bg-primary-50/70 p-6 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-sm font-bold text-gray-900">Looking for quick answers?</h3>
                <p className="mt-1 text-xs text-gray-600">
                  Check out our Help Center for frequently asked questions about orders, shipping,
                  returns, and more.
                </p>
              </div>
              <Link
                to="/help"
                className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold text-primary-700 hover:underline"
              >
                <span>Visit Help Center</span>
                <FontAwesomeIcon icon={faArrowRight} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
