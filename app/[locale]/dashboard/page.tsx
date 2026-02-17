'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AuthProvider from '@/components/AuthProvider';
import { CreditCard, Calendar, CheckCircle } from 'lucide-react';

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const t = useTranslations('dashboard');
  const [subscriptions, setSubscriptions] = useState<any[]>([]);
  const [payments, setPayments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    }

    if (session?.user.role === 'ADMIN') {
      router.push('/admin');
    }
  }, [status, session, router]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [subsRes, paymentsRes] = await Promise.all([
          fetch('/api/subscriptions'),
          fetch('/api/payments'),
        ]);

        const subsData = await subsRes.json();
        const paymentsData = await paymentsRes.json();

        setSubscriptions(subsData);
        setPayments(paymentsData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    if (session) {
      fetchData();
    }
  }, [session]);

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
              {t('welcome')}, {session?.user.name}
            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
              <div className="bg-luxury-gray border border-gold/20 rounded-lg p-6">
                <h2 className="text-2xl font-serif font-bold text-gold mb-4">
                  {t('subscription')}
                </h2>
                {subscriptions.length > 0 ? (
                  <div className="space-y-4">
                    {subscriptions.map((sub) => (
                      <div key={sub.id} className="flex items-start justify-between">
                        <div>
                          <p className="text-white font-semibold">{t('plan')}: {sub.plan}</p>
                          <p className="text-gray-400 text-sm">{t('status')}: {sub.status}</p>
                          <p className="text-gray-400 text-sm">
                            ${sub.amount}/{t('monthly')}
                          </p>
                        </div>
                        <CheckCircle className="w-6 h-6 text-green-500" />
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-400">No active subscription</p>
                )}
              </div>

              <div className="bg-luxury-gray border border-gold/20 rounded-lg p-6">
                <h2 className="text-2xl font-serif font-bold text-gold mb-4">
                  {t('recentPayments')}
                </h2>
                {payments.length > 0 ? (
                  <div className="space-y-3">
                    {payments.slice(0, 5).map((payment) => (
                      <div
                        key={payment.id}
                        className="flex items-center justify-between border-b border-gold/10 pb-2"
                      >
                        <div className="flex items-center space-x-3">
                          <CreditCard className="w-5 h-5 text-gold" />
                          <div>
                            <p className="text-white text-sm">{payment.plan}</p>
                            <p className="text-gray-400 text-xs">
                              {new Date(payment.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <span className="text-white font-semibold">${payment.amount}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-400">{t('noPayments')}</p>
                )}
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </AuthProvider>
  );
}
