import React, { useState } from 'react';
import { Info, Shield } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';
import { PAKISTANI_CITIES } from '../data/categories';

export function AuthPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { lang, t } = useLanguage();
  const { loginDemo, signupDemo } = useAuth();
  const { showToast } = useToast();

  const initialMode = location.pathname === '/signup' ? 'signup' : 'login';
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Lahore');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      showToast(
        lang === 'ur' ? 'ای میل اور پاس ورڈ درج کریں' : 'Please enter email and demo password',
        'error'
      );
      return;
    }

    if (mode === 'signup') {
      if (!name.trim()) {
        showToast('Please enter your name', 'error');
        return;
      }
      signupDemo({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim() || '0300-1234567',
        city,
      });
      showToast(lang === 'ur' ? 'ڈیمو اکاؤنٹ بن گیا' : 'Demo account created', 'success');
    } else {
      loginDemo({ email: email.trim() });
      showToast(lang === 'ur' ? 'خوش آمدید! ڈیمو لاگ ان کامیاب' : 'Signed in (Demo Mode)', 'success');
    }
    navigate('/dashboard');
  };

  const quickLogin = (role: 'customer' | 'reseller' | 'admin') => {
    loginDemo({
      email: `${role}@apnabazaar.pk`,
      role,
    });
    showToast(`Signed in as Demo ${role}`, 'success');
    if (role === 'admin') navigate('/admin');
    else if (role === 'reseller') navigate('/reseller/dashboard');
    else navigate('/dashboard');
  };

  return (
    <div className="mx-auto max-w-lg px-4 py-10 sm:px-6">
      <div className="rounded-3xl border border-black/[0.06] bg-white p-6 sm:p-8 shadow-xs">
        {/* Demo Only Notice */}
        <div className="mb-6 flex items-start gap-2.5 rounded-2xl bg-[#0F766E]/8 p-3.5 text-xs text-[#0F766E] font-medium">
          <Info className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{t('demoNoticeAuth')}</span>
        </div>

        {/* Mode Tabs */}
        <div className="grid grid-cols-2 gap-1 rounded-xl bg-[#FAFAF7] p-1 mb-6">
          <button
            type="button"
            onClick={() => setMode('login')}
            className={`h-10 rounded-lg text-xs font-bold transition-colors ${
              mode === 'login' ? 'bg-white text-[#0F766E] shadow-xs' : 'text-[#52525B]'
            }`}
          >
            {lang === 'ur' ? 'سائن ان' : 'Sign In'}
          </button>
          <button
            type="button"
            onClick={() => setMode('signup')}
            className={`h-10 rounded-lg text-xs font-bold transition-colors ${
              mode === 'signup' ? 'bg-white text-[#0F766E] shadow-xs' : 'text-[#52525B]'
            }`}
          >
            {lang === 'ur' ? 'نیا اکاؤنٹ' : 'Create Account'}
          </button>
        </div>

        <h1 className="font-display text-2xl font-extrabold text-[#18181B]">
          {mode === 'login'
            ? lang === 'ur'
              ? 'اپنا بازار میں لاگ ان کریں'
              : 'Welcome Back'
            : lang === 'ur'
              ? 'ڈیمو اکاؤنٹ بنائیں'
              : 'Join ApnaBazaar (Demo)'}
        </h1>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {mode === 'signup' && (
            <>
              <div>
                <label htmlFor="auth-name" className="block text-xs font-semibold mb-1">
                  {lang === 'ur' ? 'مکمل نام' : 'Full Name'}
                </label>
                <input
                  id="auth-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ayesha Khan"
                  className="h-11 w-full rounded-xl border border-black/10 bg-[#FAFAF7] px-3.5 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="auth-phone" className="block text-xs font-semibold mb-1">
                    {lang === 'ur' ? 'موبائل' : 'Phone'}
                  </label>
                  <input
                    id="auth-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0300-1234567"
                    className="h-11 w-full rounded-xl border border-black/10 bg-[#FAFAF7] px-3.5 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="auth-city" className="block text-xs font-semibold mb-1">
                    {lang === 'ur' ? 'شہر' : 'City'}
                  </label>
                  <select
                    id="auth-city"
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
            </>
          )}

          <div>
            <label htmlFor="auth-email" className="block text-xs font-semibold mb-1">
              {lang === 'ur' ? 'ای میل' : 'Email'}
            </label>
            <input
              id="auth-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="h-11 w-full rounded-xl border border-black/10 bg-[#FAFAF7] px-3.5 text-sm"
            />
          </div>

          <div>
            <label htmlFor="auth-pass" className="block text-xs font-semibold mb-1">
              {lang === 'ur' ? 'پاس ورڈ (صرف ڈیمو)' : 'Password (demo only)'}
            </label>
            <input
              id="auth-pass"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="h-11 w-full rounded-xl border border-black/10 bg-[#FAFAF7] px-3.5 text-sm"
            />
          </div>

          <button
            type="submit"
            className="h-11 w-full rounded-xl bg-[#0F766E] text-sm font-semibold text-white hover:bg-[#115E59] transition-colors"
          >
            {mode === 'login' ? (lang === 'ur' ? 'لاگ ان کریں' : 'Sign In') : lang === 'ur' ? 'اکاؤنٹ بنائیں' : 'Create Demo Account'}
          </button>
        </form>

        {/* Quick 1-click Demo Personas */}
        <div className="mt-6 border-t border-black/[0.06] pt-5">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-[#52525B] mb-3">
            <Shield className="h-3.5 w-3.5 text-[#0F766E]" />
            <span>{lang === 'ur' ? 'فوری ڈیمو رسائی:' : 'Quick 1-Click Demo Sign-In:'}</span>
          </p>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => quickLogin('customer')}
              className="h-10 rounded-xl border border-black/10 bg-[#FAFAF7] text-xs font-semibold text-[#18181B] hover:border-[#0F766E] hover:text-[#0F766E]"
            >
              Customer
            </button>
            <button
              type="button"
              onClick={() => quickLogin('reseller')}
              className="h-10 rounded-xl border border-black/10 bg-[#FAFAF7] text-xs font-semibold text-[#18181B] hover:border-[#0F766E] hover:text-[#0F766E]"
            >
              Reseller
            </button>
            <button
              type="button"
              onClick={() => quickLogin('admin')}
              className="h-10 rounded-xl border border-black/10 bg-[#FAFAF7] text-xs font-semibold text-[#18181B] hover:border-[#0F766E] hover:text-[#0F766E]"
            >
              Admin
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
