'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import Navbar from '@/components/Navbar';
import AuthProvider from '@/components/AuthProvider';

export default function LoginPage() {
  const router = useRouter();
  const t = useTranslations('auth');
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await signIn('credentials', {
        email: formData.email,
        password: formData.password,
        redirect: false,
      });

      if (result?.error) {
        setError('Invalid email or password');
      } else {
        window.location.href = '/dashboard';
      }
    } catch (error) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthProvider>
      <div className="min-h-screen">
        <Navbar />
        <div className="pt-32 pb-20 flex items-center justify-center px-4">
          <div className="max-w-md w-full bg-luxury-gray border border-gold/20 rounded-lg p-8">
            <h1 className="text-3xl font-serif font-bold text-gradient mb-2">
              {t('welcomeBack')}
            </h1>
            <p className="text-gray-400 mb-8">{t('loginDescription')}</p>

            {error && (
              <div className="bg-red-500/10 border border-red-500/50 text-red-400 px-4 py-3 rounded-lg mb-6">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  {t('email')}
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-luxury-black border border-gold/20 rounded-lg focus:border-gold focus:outline-none text-white"
                  placeholder="admin@victoriatobacco.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  {t('password')}
                </label>
                <input
                  type="password"
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full px-4 py-3 bg-luxury-black border border-gold/20 rounded-lg focus:border-gold focus:outline-none text-white"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-gold to-gold-dark text-luxury-black px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-gold/50 transition-all duration-300 disabled:opacity-50"
              >
                {loading ? 'Signing in...' : t('login')}
              </button>
            </form>

            <p className="text-center text-gray-400 mt-6">
              {t('noAccount')}{' '}
              <Link href="/signup" className="text-gold hover:underline">
                {t('signup')}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </AuthProvider>
  );
}
