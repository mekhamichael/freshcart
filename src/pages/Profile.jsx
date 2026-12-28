import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot, faTrash, faUser } from '@fortawesome/free-solid-svg-icons';
import { toast } from 'react-toastify';
import { useStore } from '../context/StoreContext';
import { useFetch } from '../hooks/useFetch';
import { addressService, authService } from '../services/api';

export function Profile() {
  const { user, login } = useStore();

  const [details, setDetails] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
  });
  const [passwords, setPasswords] = useState({
    currentPassword: '',
    password: '',
    rePassword: '',
  });
  const [addrVersion, setAddrVersion] = useState(0);
  const addresses = useFetch(() => addressService.getAddresses(), [addrVersion]);

  const handleUpdateDetails = async (e) => {
    e.preventDefault();
    try {
      await authService.updateProfile(details);
      toast.success('Profile updated');
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    if (passwords.password !== passwords.rePassword) {
      toast.error('Passwords do not match');
      return;
    }
    try {
      const res = await authService.changePassword(passwords);
      if (res.token) login(res.token);
      setPasswords({ currentPassword: '', password: '', rePassword: '' });
      toast.success('Password updated');
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleDeleteAddress = async (id) => {
    try {
      await addressService.deleteAddress(id);
      setAddrVersion((v) => v + 1);
      toast.success('Address removed');
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="bg-gray-50/40 py-8 pb-16">
      <div className="container mx-auto px-4 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-primary-100 bg-primary-50/70 p-6">
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-600 text-xl text-white">
              <FontAwesomeIcon icon={faUser} />
            </span>
            <div>
              <h1 className="text-xl font-bold text-gray-900">
                {user?.name || 'My Account'}
              </h1>
              <p className="text-sm text-gray-600">Manage your profile, password, and addresses</p>
            </div>
          </div>

          <Link
            to="/allorders"
            className="rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-primary-600 shadow-xs hover:bg-primary-50"
          >
            Order History
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <form
            onSubmit={handleUpdateDetails}
            className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs space-y-4"
          >
            <h2 className="text-lg font-bold text-gray-900">Personal Details</h2>

            <div>
              <label htmlFor="prof-name" className="mb-1 block text-xs font-semibold text-gray-700">
                Full Name
              </label>
              <input
                id="prof-name"
                type="text"
                required
                minLength={3}
                value={details.name}
                onChange={(e) => setDetails({ ...details, name: e.target.value })}
                className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm focus:border-primary-500 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="prof-email" className="mb-1 block text-xs font-semibold text-gray-700">
                Email Address
              </label>
              <input
                id="prof-email"
                type="email"
                required
                value={details.email}
                onChange={(e) => setDetails({ ...details, email: e.target.value })}
                className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm focus:border-primary-500 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="prof-phone" className="mb-1 block text-xs font-semibold text-gray-700">
                Phone Number
              </label>
              <input
                id="prof-phone"
                type="tel"
                required
                value={details.phone}
                onChange={(e) => setDetails({ ...details, phone: e.target.value })}
                className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm focus:border-primary-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="rounded-xl bg-primary-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-primary-700"
            >
              Save Changes
            </button>
          </form>

          <form
            onSubmit={handleUpdatePassword}
            className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs space-y-4"
          >
            <h2 className="text-lg font-bold text-gray-900">Change Password</h2>

            <div>
              <label htmlFor="curr-pass" className="mb-1 block text-xs font-semibold text-gray-700">
                Current Password
              </label>
              <input
                id="curr-pass"
                type="password"
                required
                autoComplete="current-password"
                value={passwords.currentPassword}
                onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })}
                className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm focus:border-primary-500 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="new-pass" className="mb-1 block text-xs font-semibold text-gray-700">
                New Password
              </label>
              <input
                id="new-pass"
                type="password"
                required
                minLength={6}
                autoComplete="new-password"
                value={passwords.password}
                onChange={(e) => setPasswords({ ...passwords, password: e.target.value })}
                className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm focus:border-primary-500 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="re-pass" className="mb-1 block text-xs font-semibold text-gray-700">
                Confirm New Password
              </label>
              <input
                id="re-pass"
                type="password"
                required
                autoComplete="new-password"
                value={passwords.rePassword}
                onChange={(e) => setPasswords({ ...passwords, rePassword: e.target.value })}
                className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm focus:border-primary-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="rounded-xl bg-primary-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-primary-700"
            >
              Update Password
            </button>
          </form>
        </div>

        
        <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs">
          <h2 className="mb-4 text-lg font-bold text-gray-900">Saved Addresses</h2>
          {!addresses.data?.data?.length ? (
            <p className="text-sm text-gray-500">
              No saved addresses yet. Save an address during checkout to manage it here.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {addresses.data.data.map((addr) => (
                <div
                  key={addr._id}
                  className="flex items-start justify-between gap-4 rounded-xl border border-gray-200 p-4"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
                      <FontAwesomeIcon icon={faLocationDot} />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-gray-900">{addr.name}</p>
                      <p className="text-xs text-gray-600">
                        {addr.details}, {addr.city}
                      </p>
                      <p className="mt-1 text-xs text-gray-400">{addr.phone}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteAddress(addr._id)}
                    aria-label="Delete address"
                    className="text-gray-400 hover:text-red-500"
                  >
                    <FontAwesomeIcon icon={faTrash} className="text-sm" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
