import React, { useState } from 'react';
import { LogOut, MapPin, Package, Plus, Trash2, User } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { EmptyState } from '../components/common/EmptyState';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';
import { useToast } from '../context/ToastContext';
import { PAKISTANI_CITIES } from '../data/categories';
import { formatPKR } from '../data/translations';

export function DashboardPage() {
  const { lang, t } = useLanguage();
  const { user, logout, updateProfile, addAddress, removeAddress, setDefaultAddress } = useAuth();
  const { orders } = useStore();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [tab, setTab] = useState<'profile' | 'orders' | 'addresses'>('profile');

  // Profile fields
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [city, setCity] = useState(user?.city || 'Lahore');

  // New Address fields
  const [addrLabel, setAddrLabel] = useState('Home');
  const [addrStreet, setAddrStreet] = useState('');
  const [addrCity, setAddrCity] = useState('Lahore');

  if (!user) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <EmptyState
          icon={<User className="h-6 w-6" />}
          title={lang === 'ur' ? 'اکاؤنٹ میں سائن ان کریں' : 'Sign in to view your dashboard'}
          description={
            lang === 'ur'
              ? 'اپنا پروفائل، آرڈرز اور محفوظ پتے دیکھنے کے لیے ڈیمو سائن ان استعمال کریں۔'
              : 'Use our 1-click demo login to inspect customer orders, saved addresses, and profile settings.'
          }
          actionLabel={t('navLogin')}
          actionTo="/login"
        />
      </div>
    );
  }

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name: name.trim() || user.name, phone: phone.trim(), city });
    showToast(lang === 'ur' ? 'پروفائل اپڈیٹ ہو گیا' : 'Demo profile updated', 'success');
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (addrStreet.trim().length < 6) {
      showToast('Please enter a street address', 'error');
      return;
    }
    addAddress({
      label: addrLabel,
      recipientName: user.name,
      phone: user.phone,
      city: addrCity,
      street: addrStreet.trim(),
      isDefault: user.addresses.length === 0,
    });
    setAddrStreet('');
    showToast('Address added', 'success');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: t('navAccount') }]} />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl border border-black/[0.06] bg-white p-6 shadow-xs mb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
            Demo Account · {user.role}
          </p>
          <h1 className="mt-1 font-display text-2xl font-extrabold text-[#18181B]">
            {user.name}
          </h1>
          <p className="text-xs text-[#52525B]">{user.email} · {user.city}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {user.role === 'reseller' && (
            <Link
              to="/reseller/dashboard"
              className="inline-flex h-10 items-center rounded-xl bg-[#F97316] px-4 text-xs font-semibold text-white"
            >
              {t('resellerDashboardCta')}
            </Link>
          )}
          {user.role === 'admin' && (
            <Link
              to="/admin"
              className="inline-flex h-10 items-center rounded-xl bg-[#18181B] px-4 text-xs font-semibold text-white"
            >
              {t('footerAdmin')}
            </Link>
          )}
          <button
            type="button"
            onClick={() => {
              logout();
              showToast('Signed out', 'info');
              navigate('/');
            }}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-black/10 px-4 text-xs font-semibold text-[#18181B] hover:border-red-300 hover:text-red-600"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>{lang === 'ur' ? 'سائن آؤٹ' : 'Sign Out'}</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {[
          { key: 'profile', labelEn: 'Profile', labelUr: 'پروفائل', icon: User },
          { key: 'orders', labelEn: `Orders (${orders.length})`, labelUr: `آرڈرز (${orders.length})`, icon: Package },
          { key: 'addresses', labelEn: 'Saved Addresses', labelUr: 'محفوظ پتے', icon: MapPin },
        ].map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setTab(item.key as typeof tab)}
            className={`inline-flex h-10 items-center gap-2 rounded-xl px-4 text-xs font-semibold transition-colors ${
              tab === item.key
                ? 'bg-[#0F766E] text-white'
                : 'border border-black/10 bg-white text-[#52525B] hover:text-[#18181B]'
            }`}
          >
            <item.icon className="h-4 w-4" />
            <span>{lang === 'ur' ? item.labelUr : item.labelEn}</span>
          </button>
        ))}
      </div>

      {tab === 'profile' && (
        <form
          onSubmit={handleSaveProfile}
          className="max-w-xl rounded-3xl border border-black/[0.06] bg-white p-6 shadow-xs space-y-4"
        >
          <h2 className="text-lg font-bold text-[#18181B]">
            {lang === 'ur' ? 'پروفائل کی معلومات' : 'Profile Settings'}
          </h2>
          <div>
            <label htmlFor="dash-name" className="block text-xs font-semibold mb-1">
              {lang === 'ur' ? 'نام' : 'Full Name'}
            </label>
            <input
              id="dash-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-11 w-full rounded-xl border border-black/10 bg-[#FAFAF7] px-3.5 text-sm"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="dash-phone" className="block text-xs font-semibold mb-1">
                {lang === 'ur' ? 'فون نمبر' : 'Phone'}
              </label>
              <input
                id="dash-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="h-11 w-full rounded-xl border border-black/10 bg-[#FAFAF7] px-3.5 text-sm font-mono-num"
              />
            </div>
            <div>
              <label htmlFor="dash-city" className="block text-xs font-semibold mb-1">
                {lang === 'ur' ? 'شہر' : 'City'}
              </label>
              <select
                id="dash-city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="h-11 w-full rounded-xl border border-black/10 bg-[#FAFAF7] px-3 text-sm"
              >
                {PAKISTANI_CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <button
            type="submit"
            className="h-11 rounded-xl bg-[#0F766E] px-6 text-sm font-semibold text-white hover:bg-[#115E59]"
          >
            {lang === 'ur' ? 'محفوظ کریں' : 'Save Changes'}
          </button>
        </form>
      )}

      {tab === 'orders' && (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-black/[0.06] bg-white p-5 shadow-xs"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono-num font-bold text-[#18181B]">{order.id}</span>
                  <span className="text-xs font-semibold text-[#0F766E] bg-[#0F766E]/10 px-2 py-0.5 rounded-md">
                    {order.status}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#52525B]">
                  {order.createdAt} · {order.items.length} item(s) · {order.city}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-bold text-[#0F766E] tabular-nums">
                  {formatPKR(order.total, lang)}
                </span>
                <Link
                  to={`/track-order/${order.id}`}
                  className="inline-flex h-9 items-center rounded-xl border border-black/10 px-3.5 text-xs font-semibold text-[#18181B] hover:border-[#0F766E]"
                >
                  {t('navTrack')}
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'addresses' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-3">
            {user.addresses.map((addr) => (
              <div
                key={addr.id}
                className="flex items-start justify-between gap-3 rounded-2xl border border-black/[0.06] bg-white p-4 shadow-xs"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-[#18181B]">{addr.label}</span>
                    {addr.isDefault && (
                      <span className="text-[11px] font-semibold text-[#0F766E]">Default</span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-[#52525B]">
                    {addr.street}, {addr.city}
                  </p>
                  <p className="text-xs text-[#71717A] font-mono-num mt-0.5">{addr.phone}</p>
                </div>
                <div className="flex items-center gap-2">
                  {!addr.isDefault && (
                    <button
                      type="button"
                      onClick={() => setDefaultAddress(addr.id)}
                      className="text-xs font-semibold text-[#0F766E] hover:underline"
                    >
                      Set Default
                    </button>
                  )}
                  <button
                    type="button"
                    aria-label="Delete address"
                    onClick={() => removeAddress(addr.id)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-[#71717A] hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleAddAddress}
            className="lg:col-span-5 rounded-2xl border border-black/[0.06] bg-white p-5 shadow-xs space-y-3"
          >
            <h2 className="text-sm font-bold text-[#18181B] flex items-center gap-1.5">
              <Plus className="h-4 w-4 text-[#0F766E]" />
              <span>{lang === 'ur' ? 'نیا پتہ شامل کریں' : 'Add New Address'}</span>
            </h2>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={addrLabel}
                onChange={(e) => setAddrLabel(e.target.value)}
                placeholder="Label (Home/Office)"
                className="h-10 rounded-xl border border-black/10 bg-[#FAFAF7] px-3 text-xs"
              />
              <select
                value={addrCity}
                onChange={(e) => setAddrCity(e.target.value)}
                className="h-10 rounded-xl border border-black/10 bg-[#FAFAF7] px-3 text-xs"
              >
                {PAKISTANI_CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <textarea
              rows={2}
              value={addrStreet}
              onChange={(e) => setAddrStreet(e.target.value)}
              placeholder="House / Street / Block"
              className="w-full rounded-xl border border-black/10 bg-[#FAFAF7] p-3 text-xs"
            />
            <button
              type="submit"
              className="h-10 w-full rounded-xl bg-[#0F766E] text-xs font-semibold text-white hover:bg-[#115E59]"
            >
              {lang === 'ur' ? 'پتہ محفوظ کریں' : 'Save Address'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
