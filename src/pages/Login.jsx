import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faEnvelope,
  faEye,
  faEyeSlash,
  faHeadset,
  faLock,
  faShieldHalved,
  faTruck,
} from '@fortawesome/free-solid-svg-icons';
import { faFacebook, faGoogle } from '@fortawesome/free-brands-svg-icons';
import { toast } from 'react-toastify';
import loginIllustration from '../assets/login-illustration.png';
import { useStore } from '../context/StoreContext';
import { authService } from '../services/api';

export function Login() {
  const { login } = useStore();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await authService.signIn({ email, password });
      login(res.token);
      toast.success('Welcome back to FreshCart!');
      navigate('/');
    } catch (err) {
      setError(err.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-50/40 py-12">
      <div className="container mx-auto px-4">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-2">
          
          <div className="hidden lg:block text-center space-y-5">
            <img
              src={loginIllustration}
              alt="Fresh vegetables and fruits shopping cart illustration"
              className="h-96 w-full rounded-2xl object-cover shadow-lg"
            />
            <div className="space-y-2 pt-2">
              <h2 className="text-2xl font-bold text-gray-900">
                FreshCart - Your One-Stop Shop for Fresh Products
              </h2>
              <p className="text-sm text-gray-500">
                Create an account to shop fresh groceries and everyday essentials
              </p>
            </div>
            <div className="flex items-center justify-center gap-6 text-xs font-medium text-gray-600">
              <span className="inline-flex items-center gap-1.5">
                <FontAwesomeIcon icon={faTruck} className="text-primary-600" />
                Free Delivery
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FontAwesomeIcon icon={faShieldHalved} className="text-primary-600" />
                Secure Payment
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FontAwesomeIcon icon={faHeadset} className="text-primary-600" />
                Customer Support
              </span>
            </div>
          </div>

          
          <div className="mx-auto w-full max-w-md rounded-2xl border border-gray-100 bg-white p-8 shadow-xl sm:p-10">
            <div className="text-center">
              <p className="text-2xl font-extrabold text-gray-900">
                <span className="text-primary-600">Fresh</span>Cart
              </p>
              <h1 className="mt-3 text-2xl font-bold text-gray-900">Welcome Back!</h1>
              <p className="mt-1 text-sm text-gray-500">
                Sign in to continue your fresh shopping experience
              </p>
            </div>

            <div className="mt-6 space-y-3">
              <button
                type="button"
                onClick={() => toast.info('Please sign in with your FreshCart email and password')}
                className="flex w-full items-center justify-center gap-3 rounded-xl border border-gray-200 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <FontAwesomeIcon icon={faGoogle} className="text-red-500" />
                <span>Continue with Google</span>
              </button>
              <button
                type="button"
                onClick={() => toast.info('Please sign in with your FreshCart email and password')}
                className="flex w-full items-center justify-center gap-3 rounded-xl border border-gray-200 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <FontAwesomeIcon icon={faFacebook} className="text-blue-600" />
                <span>Continue with Facebook</span>
              </button>
            </div>

            <div className="relative my-6 flex items-center justify-center">
              <div className="absolute inset-x-0 h-px bg-gray-200" />
              <span className="relative bg-white px-3 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                Or continue with email
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="email" className="mb-1.5 block text-xs font-semibold text-gray-700">
                  Email Address
                </label>
                <div className="relative">
                  <FontAwesomeIcon
                    icon={faEnvelope}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm"
                  />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="username"
                    spellCheck={false}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm text-gray-800 focus:border-primary-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label htmlFor="password" className="text-xs font-semibold text-gray-700">
                    Password
                  </label>
                  <Link
                    to="/forget-password"
                    className="text-xs font-medium text-primary-600 hover:underline"
                  >
                    Forgot Password?
                  </Link>
                </div>
                <div className="relative">
                  <FontAwesomeIcon
                    icon={faLock}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm"
                  />
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-11 text-sm text-gray-800 focus:border-primary-500 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    aria-pressed={showPassword}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
                  </button>
                </div>
              </div>

              <label className="flex cursor-pointer items-center gap-2 text-xs text-gray-600">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded border-gray-300 accent-primary-600"
                />
                <span>Keep me signed in</span>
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
                className="w-full rounded-xl bg-primary-600 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-primary-700 transition-colors disabled:opacity-60"
              >
                {loading ? 'Signing In...' : 'Sign In'}
              </button>
            </form>

            <p className="mt-6 border-t border-gray-100 pt-5 text-center text-xs text-gray-500">
              New to FreshCart?{' '}
              <Link to="/signup" className="font-semibold text-primary-600 hover:underline">
                Create an account
              </Link>
            </p>

            <div className="mt-4 flex items-center justify-center gap-4 text-[11px] text-gray-400">
              <span className="inline-flex items-center gap-1">
                <FontAwesomeIcon icon={faLock} /> SSL Secured
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
