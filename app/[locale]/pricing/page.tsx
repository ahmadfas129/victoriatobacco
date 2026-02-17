'use client';

import { useTranslations } from 'next-intl';
import { Check } from 'lucide-react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AuthProvider from '@/components/AuthProvider';
import { useState } from 'react';

const plans = [
  {
    id: 'BASIC',
    name: 'basic',
    price: 49,
    priceId: 'price_basic',
    features: ['feature1', 'feature2', 'feature3', 'feature4', 'feature5'],
  },
  {
    id: 'PREMIUM',
    name: 'premium',
    price: 149,
    priceId: 'price_premium',
    popular: true,
    features: ['feature1', 'feature2', 'feature3', 'feature4', 'feature5', 'feature6'],
  },
  {
    id: 'ENTERPRISE',
    name: 'enterprise',
    price: 399,
    priceId: 'price_enterprise',
    features: ['feature1', 'feature2', 'feature3', 'feature4', 'feature5', 'feature6', 'feature7', 'feature8'],
  },
];

export default function PricingPage() {
  const t = useTranslations('pricing');
  const { data: session } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState<string | null>(null);

  const handleSubscribe = async (planId: string, price: number) => {
    if (!session) {
      router.push('/login');
      return;
    }

    setLoading(planId);

    try {
      const response = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          plan: planId,
          amount: price,
        }),
      });

      const { url } = await response.json();

      if (url) {
        window.location.href = url;
      }
    } catch (error) {
      console.error('Error:', error);
      alert('An error occurred. Please try again.');
    } finally {
      setLoading(null);
    }
  };

  return (
    <AuthProvider>
      <div className="min-h-screen">
        <Navbar />
        <main className="pt-32 pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h1 className="text-5xl md:text-6xl font-serif font-bold text-gradient mb-4">
                {t('title')}
              </h1>
              <p className="text-xl text-gray-300">{t('subtitle')}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {plans.map((plan) => (
                <div
                  key={plan.id}
                  className={`relative bg-luxury-gray border rounded-lg p-8 ${
                    plan.popular
                      ? 'border-gold shadow-2xl shadow-gold/20 transform scale-105'
                      : 'border-gold/20'
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <span className="bg-gradient-to-r from-gold to-gold-dark text-luxury-black px-4 py-1 rounded-full text-sm font-semibold">
                        {t(`${plan.name}.popular`)}
                      </span>
                    </div>
                  )}

                  <h3 className="text-2xl font-serif font-bold text-gold mb-2">
                    {t(`${plan.name}.name`)}
                  </h3>

                  <div className="mb-6">
                    <span className="text-4xl font-bold text-white">
                      {t(`${plan.name}.price`)}
                    </span>
                    <span className="text-gray-400">/{t('monthly')}</span>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {t.raw(`${plan.name}.features`).map((feature: string, index: number) => (
                      <li key={index} className="flex items-start space-x-3">
                        <Check className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                        <span className="text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => handleSubscribe(plan.id, plan.price)}
                    disabled={loading === plan.id}
                    className={`w-full px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                      plan.popular
                        ? 'bg-gradient-to-r from-gold to-gold-dark text-luxury-black hover:shadow-lg hover:shadow-gold/50'
                        : 'border-2 border-gold text-gold hover:bg-gold/10'
                    } disabled:opacity-50`}
                  >
                    {loading === plan.id ? 'Processing...' : t('getStarted')}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </AuthProvider>
  );
}
