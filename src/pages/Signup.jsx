import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faShieldHalved,
  faPhone,
  faStar,
  faTruck,
  faUserPlus,
} from '@fortawesome/free-solid-svg-icons';
import { faFacebook, faGoogle } from '@fortawesome/free-brands-svg-icons';
import { toast } from 'react-toastify';
import { useStore } from '../context/StoreContext';
import { authService } from '../services/api';

function getPasswordStrength(value) {
  if (!value) return { label: 'Weak', width: '15%', color: 'bg-red-400' };
  let score = 0;
  if (value.length >= 6) score += 1;
  if (value.length >= 8) score += 1;
  if (/[A-Z]/.test(value) && /[0-9]/.test(value)) score += 1;
  if (/[^A-Za-z0-9]/.test(value)) score += 1;

  if (score >= 4) return { label: 'Strong', width: '100%', color: 'bg-primary-600' };
  if (score >= 2) return { label: 'Medium', width: '60%', color: 'bg-amber-400' };
  return { label: 'Weak', width: '25%', color: 'bg-red-400' };
}

export function Signup() {
  const { login } = useStore();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    rePassword: '',
    phone: '',
    terms: false,
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const strength = useMemo(() => getPasswordStrength(form.password), [form.password]);

  const handleChange = (key) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (form.password !== form.rePassword) {
      setError('Passwords do not match.');
      return;
    }

    if (!form.terms) {
      setError('Please accept the Terms of Service and Privacy Policy.');
      return;
    }

    setLoading(true);
    try {
      const { terms: _terms, ...payload } = form;
      const res = await authService.signUp(payload);
      login(res.token);
      toast.success('Account created successfully!');
      navigate('/');
    } catch (err) {
      setError(err.message || 'Could not create account. Please check your details.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-50/40 py-12">
      <div className="container mx-auto px-4">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 lg:grid-cols-2">
          
          <div className="space-y-8 pt-4">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                Welcome to <span className="text-primary-600">FreshCart</span>
              </h2>
              <p className="mt-3 text-base text-gray-600">
                Create an account to shop fresh groceries and everyday essentials.
              </p>
            </div>

            <div className="space-y-6">
              {[
                [
                  faStar,
                  'Premium Quality',
                  'Premium quality products sourced from trusted suppliers.',
                ],
                [faTruck, 'Delivery Options', 'Choose an available delivery option at checkout'],
                [
                  faShieldHalved,
                  'Secure Shopping',
                  'Secure handling for your account and payment details',
                ],
              ].map(([icon, title, desc]) => (
                <div key={title} className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-100 text-primary-600">
                    <FontAwesomeIcon icon={icon} />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-gray-900">{title}</h3>
                    <p className="text-sm text-gray-500">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs">
              <div className="mb-3 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-100 text-primary-700">
                  <FontAwesomeIcon icon={faPhone} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">Michael Mekha</p>
                  <p className="text-xs text-gray-500">FreshCart contact</p>
                </div>
              </div>
              <a href="tel:+201202521624" className="text-sm font-semibold text-primary-600 hover:underline">
                +201202521624
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-xl sm:p-10">
            <div className="text-center">
              <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">Create Your Account</h1>
              <p className="mt-1.5 text-sm text-gray-500">
                Start your fresh journey with us today
              </p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => toast.info('Please create an account with your email below')}
                className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                <FontAwesomeIcon icon={faGoogle} className="text-red-500" />
                <span>Google</span>
              </button>
              <button
                type="button"
                onClick={() => toast.info('Please create an account with your email below')}
                className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                <FontAwesomeIcon icon={faFacebook} className="text-blue-600" />
                <span>Facebook</span>
              </button>
            </div>

            <div className="relative my-6 flex items-center justify-center">
              <div className="absolute inset-x-0 h-px bg-gray-200" />
              <span className="relative bg-white px-3 text-xs text-gray-400">or</span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-xs font-semibold text-gray-700">
                  Name*
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  minLength={3}
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange('name')}
                  placeholder="Ali"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-800 focus:border-primary-500 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-1.5 block text-xs font-semibold text-gray-700">
                  Email*
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="username"
                  spellCheck={false}
                  value={form.email}
                  onChange={handleChange('email')}
                  placeholder="ali@example.com"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-800 focus:border-primary-500 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="password" className="mb-1.5 block text-xs font-semibold text-gray-700">
                  Password*
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  minLength={6}
                  autoComplete="new-password"
                  value={form.password}
                  onChange={handleChange('password')}
                  placeholder="create a strong password"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-800 focus:border-primary-500 focus:outline-none"
                />
                <div className="mt-2 flex items-center gap-3">
                  <div className="h-1 flex-1 overflow-hidden rounded-full bg-gray-200">
                    <div
                      className={`h-full transition-all duration-300 ${strength.color}`}
                      style={{ width: strength.width }}
                    />
                  </div>
                  <span className="text-xs text-gray-500">{strength.label}</span>
                </div>
                <p className="mt-1 text-[11px] text-gray-400">
                  Must be at least 8 characters with numbers and symbols
                </p>
              </div>

              <div>
                <label
                  htmlFor="rePassword"
                  className="mb-1.5 block text-xs font-semibold text-gray-700"
                >
                  Confirm Password*
                </label>
                <input
                  id="rePassword"
                  name="rePassword"
                  type="password"
                  required
                  autoComplete="new-password"
                  value={form.rePassword}
                  onChange={handleChange('rePassword')}
                  placeholder="confirm your password"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-800 focus:border-primary-500 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="phone" className="mb-1.5 block text-xs font-semibold text-gray-700">
                  Phone Number*
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  value={form.phone}
                  onChange={handleChange('phone')}
                  placeholder="+1 234 567 8900"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-800 focus:border-primary-500 focus:outline-none"
                />
              </div>

              <label className="flex cursor-pointer items-center gap-2 text-xs text-gray-600">
                <input
                  id="terms"
                  type="checkbox"
                  checked={form.terms}
                  onChange={handleChange('terms')}
                  className="h-4 w-4 rounded border-gray-300 accent-primary-600"
                />
                <span>
                  I agree to the{' '}
                  <Link to="/terms" className="text-primary-600 hover:underline">
                    Terms of Service
                  </Link>{' '}
                  and{' '}
                  <Link to="/privacy" className="text-primary-600 hover:underline">
                    Privacy Policy
                  </Link>{' '}
                  *
                </span>
              </label>

              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-700"
                >
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary-600 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-primary-700 transition-colors disabled:opacity-60"
              >
                <FontAwesomeIcon icon={faUserPlus} />
                <span>{loading ? 'Creating Account...' : 'Create My Account'}</span>
              </button>
            </form>

            <p className="mt-6 text-center text-xs text-gray-500">
              Already have an account?{' '}
              <Link to="/login" className="font-semibold text-primary-600 hover:underline">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
