'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AuthProvider from '@/components/AuthProvider';
import { Users, CreditCard, DollarSign, Trash2 } from 'lucide-react';

export default function AdminPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const t = useTranslations('admin');
  const [users, setUsers] = useState<any[]>([]);
  const [subscriptions, setSubscriptions] = useState<any[]>([]);
  const [stats, setStats] = useState({ totalUsers: 0, activeSubscriptions: 0, totalRevenue: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    }

    if (session?.user.role !== 'ADMIN') {
      router.push('/dashboard');
    }
  }, [status, session, router]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [usersRes, subsRes, statsRes] = await Promise.all([
          fetch('/api/admin/users'),
          fetch('/api/admin/subscriptions'),
          fetch('/api/admin/stats'),
        ]);

        const usersData = await usersRes.json();
        const subsData = await subsRes.json();
        const statsData = await statsRes.json();

        setUsers(usersData);
        setSubscriptions(subsData);
        setStats(statsData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    if (session?.user.role === 'ADMIN') {
      fetchData();
    }
  }, [session]);

  const handleDeleteUser = async (userId: string) => {
    if (!confirm('Are you sure you want to delete this user?')) return;

    try {
      await fetch(`/api/admin/users/${userId}`, { method: 'DELETE' });
      setUsers(users.filter((u) => u.id !== userId));
    } catch (error) {
      console.error('Error deleting user:', error);
    }
  };

  if (status === 'loading' || loading) {
    return (
      <AuthProvider>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-gold text-xl">Loading...</div>
        </div>
      </AuthProvider>
    );
  }

  return (
    <AuthProvider>
      <div className="min-h-screen">
        <Navbar />
        <main className="pt-32 pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-gradient mb-8">
              {t('title')}
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="bg-luxury-gray border border-gold/20 rounded-lg p-6">
                <div className="flex items-center space-x-4">
                  <Users className="w-10 h-10 text-gold" />
                  <div>
                    <p className="text-gray-400 text-sm">{t('totalUsers')}</p>
                    <p className="text-3xl font-bold text-white">{stats.totalUsers}</p>
                  </div>
                </div>
              </div>

              <div className="bg-luxury-gray border border-gold/20 rounded-lg p-6">
                <div className="flex items-center space-x-4">
                  <CreditCard className="w-10 h-10 text-gold" />
                  <div>
                    <p className="text-gray-400 text-sm">{t('activeSubscriptions')}</p>
                    <p className="text-3xl font-bold text-white">{stats.activeSubscriptions}</p>
                  </div>
                </div>
              </div>

              <div className="bg-luxury-gray border border-gold/20 rounded-lg p-6">
                <div className="flex items-center space-x-4">
                  <DollarSign className="w-10 h-10 text-gold" />
                  <div>
                    <p className="text-gray-400 text-sm">{t('totalRevenue')}</p>
                    <p className="text-3xl font-bold text-white">${stats.totalRevenue}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-luxury-gray border border-gold/20 rounded-lg p-6 mb-8">
              <h2 className="text-2xl font-serif font-bold text-gold mb-6">
                {t('userManagement')}
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gold/20">
                      <th className="text-left py-3 px-4 text-gold">{t('email')}</th>
                      <th className="text-left py-3 px-4 text-gold">{t('role')}</th>
                      <th className="text-left py-3 px-4 text-gold">{t('createdAt')}</th>
                      <th className="text-left py-3 px-4 text-gold">{t('actions')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.id} className="border-b border-gold/10">
                        <td className="py-3 px-4 text-white">{user.email}</td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-3 py-1 rounded-full text-sm ${
                              user.role === 'ADMIN'
                                ? 'bg-gold/20 text-gold'
                                : 'bg-gray-700 text-gray-300'
                            }`}
                          >
                            {user.role}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-gray-400">
                          {new Date(user.createdAt).toLocaleDateString()}
                        </td>
                        <td className="py-3 px-4">
                          {user.role !== 'ADMIN' && (
                            <button
                              onClick={() => handleDeleteUser(user.id)}
                              className="text-red-400 hover:text-red-300 transition-colors"
                            >
                              <Trash2 size={18} />
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-luxury-gray border border-gold/20 rounded-lg p-6">
              <h2 className="text-2xl font-serif font-bold text-gold mb-6">
                {t('subscriptionList')}
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gold/20">
                      <th className="text-left py-3 px-4 text-gold">{t('user')}</th>
                      <th className="text-left py-3 px-4 text-gold">{t('plan')}</th>
                      <th className="text-left py-3 px-4 text-gold">{t('status')}</th>
                      <th className="text-left py-3 px-4 text-gold">{t('amount')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {subscriptions.map((sub) => (
                      <tr key={sub.id} className="border-b border-gold/10">
                        <td className="py-3 px-4 text-white">{sub.user.email}</td>
                        <td className="py-3 px-4 text-white">{sub.plan}</td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-3 py-1 rounded-full text-sm ${
                              sub.status === 'ACTIVE'
                                ? 'bg-green-500/20 text-green-400'
                                : 'bg-gray-700 text-gray-300'
                            }`}
                          >
                            {sub.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-white">${sub.amount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </AuthProvider>
  );
}
