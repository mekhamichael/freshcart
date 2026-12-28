import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowLeft,
  faEnvelope,
  faKey,
  faLock,
  faShieldHalved,
} from '@fortawesome/free-solid-svg-icons';
import { toast } from 'react-toastify';
import { useStore } from '../context/StoreContext';
import { authService } from '../services/api';

export function ForgotPassword() {
  const { login } = useStore();
  const navigate = useNavigate();

  const [step, setStep] = useState(0);
  const [email, setEmail] = useState('');
  const [resetCode, setResetCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendCode = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await authService.forgotPassword(email);
      toast.success('Reset code sent to your email');
      setStep(1);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyCode = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await authService.verifyResetCode(resetCode.trim());
      toast.success('Code verified');
      setStep(2);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await authService.resetPassword(email, newPassword);
      if (res.token) login(res.token);
      toast.success('Password updated successfully');
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-50/40 py-12">
      <div className="container mx-auto px-4">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-2">
          
          <div className="hidden lg:block space-y-6 text-center">
            <div className="relative overflow-hidden rounded-3xl bg-primary-50/80 p-14">
              <div className="mx-auto flex items-center justify-center gap-5">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-primary-600 shadow-sm -rotate-6">
                  <FontAwesomeIcon icon={faEnvelope} />
                </span>
                <span className="flex h-24 w-24 items-center justify-center rounded-3xl bg-white text-4xl text-primary-600 shadow-md">
                  <FontAwesomeIcon icon={faLock} />
                </span>
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-primary-600 shadow-sm rotate-6">
                  <FontAwesomeIcon icon={faShieldHalved} />
                </span>
              </div>
              <div className="mt-8 flex justify-center gap-2">
                {[0, 1, 2].map((dot) => (
                  <span
                    key={dot}
                    className={`h-2 w-2 rounded-full ${
                      step === dot ? 'bg-primary-600' : 'bg-primary-300'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-gray-900">Reset Your Password</h2>
              <p className="mx-auto max-w-md text-sm text-gray-500">
                Don&apos;t worry, it happens to the best of us. We&apos;ll help you get back into
                your account in no time.
              </p>
            </div>

            <div className="flex items-center justify-center gap-6 text-xs font-medium text-gray-600">
              <span className="inline-flex items-center gap-1.5">
                <FontAwesomeIcon icon={faEnvelope} className="text-primary-600" />
                Email Verification
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FontAwesomeIcon icon={faShieldHalved} className="text-primary-600" />
                Secure Reset
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FontAwesomeIcon icon={faLock} className="text-primary-600" />
                Encrypted
              </span>
            </div>
          </div>

          
          <div className="mx-auto w-full max-w-md rounded-2xl border border-gray-100 bg-white p-8 shadow-xl sm:p-10">
            <div className="text-center">
              <p className="text-2xl font-extrabold text-gray-900">
                <span className="text-primary-600">Fresh</span>Cart
              </p>
              <h1 className="mt-3 text-2xl font-bold text-gray-900">
                {step === 0
                  ? 'Forgot Password?'
                  : step === 1
                    ? 'Verify Reset Code'
                    : 'Choose New Password'}
              </h1>
              <p className="mt-1 text-sm text-gray-500">
                {step === 0
                  ? "No worries, we'll send you a reset code"
                  : step === 1
                    ? 'Enter the code sent to your email address'
                    : 'Enter a strong new password for your account'}
              </p>
            </div>

            
            <div className="my-6 flex items-center justify-center gap-3">
              {[faEnvelope, faKey, faLock].map((icon, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-full text-sm transition-colors ${
                      step >= idx
                        ? 'bg-primary-600 text-white shadow-xs'
                        : 'bg-gray-100 text-gray-400'
                    }`}
                  >
                    <FontAwesomeIcon icon={icon} />
                  </span>
                  {idx < 2 && <span className="h-0.5 w-8 bg-gray-200" />}
                </div>
              ))}
            </div>

            {step === 0 && (
              <form onSubmit={handleSendCode} className="space-y-4">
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
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm text-gray-800 focus:border-primary-500 focus:outline-none"
                    />
                  </div>
                </div>

                {error && (
                  <div role="alert" className="rounded-xl bg-red-50 px-4 py-2.5 text-xs text-red-700">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-xl bg-primary-600 py-3.5 text-sm font-semibold text-white hover:bg-primary-700 transition-colors disabled:opacity-60"
                >
                  {loading ? 'Sending...' : 'Send Reset Code'}
                </button>
              </form>
            )}

            {step === 1 && (
              <form onSubmit={handleVerifyCode} className="space-y-4">
                <div>
                  <label
                    htmlFor="resetCode"
                    className="mb-1.5 block text-xs font-semibold text-gray-700"
                  >
                    Reset Code
                  </label>
                  <input
                    id="resetCode"
                    type="text"
                    required
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    value={resetCode}
                    onChange={(e) => setResetCode(e.target.value)}
                    placeholder="Enter 6-digit code"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-800 focus:border-primary-500 focus:outline-none"
                  />
                </div>

                {error && (
                  <div role="alert" className="rounded-xl bg-red-50 px-4 py-2.5 text-xs text-red-700">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-xl bg-primary-600 py-3.5 text-sm font-semibold text-white hover:bg-primary-700 transition-colors disabled:opacity-60"
                >
                  {loading ? 'Verifying...' : 'Verify Code'}
                </button>
              </form>
            )}

            {step === 2 && (
              <form onSubmit={handleResetPassword} className="space-y-4">
                <div>
                  <label
                    htmlFor="newPassword"
                    className="mb-1.5 block text-xs font-semibold text-gray-700"
                  >
                    New Password
                  </label>
                  <input
                    id="newPassword"
                    type="password"
                    required
                    minLength={6}
                    autoComplete="new-password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Enter new password"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-800 focus:border-primary-500 focus:outline-none"
                  />
                </div>

                {error && (
                  <div role="alert" className="rounded-xl bg-red-50 px-4 py-2.5 text-xs text-red-700">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-xl bg-primary-600 py-3.5 text-sm font-semibold text-white hover:bg-primary-700 transition-colors disabled:opacity-60"
                >
                  {loading ? 'Updating...' : 'Reset Password'}
                </button>
              </form>
            )}

            <div className="mt-5 text-center">
              <Link
                to="/login"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-primary-600 hover:underline"
              >
                <FontAwesomeIcon icon={faArrowLeft} className="text-[10px]" />
                <span>Back to Sign In</span>
              </Link>
            </div>

            <p className="mt-6 border-t border-gray-100 pt-5 text-center text-xs text-gray-500">
              Remember your password?{' '}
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
