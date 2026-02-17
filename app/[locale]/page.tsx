'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Leaf, Users, TrendingUp, Award } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AuthProvider from '@/components/AuthProvider';

export default function HomePage() {
  const t = useTranslations('hero');

  return (
    <AuthProvider>
      <div className="min-h-screen">
        <Navbar />

        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-br from-luxury-black via-luxury-gray to-luxury-black opacity-95" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.1),transparent_50%)]" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-6">
                <span className="text-gradient gold-glow">{t('title')}</span>
              </h1>
              <p className="text-xl md:text-2xl text-gold mb-4 font-serif">
                {t('subtitle')}
              </p>
              <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-12">
                {t('description')}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/products"
                  className="bg-gradient-to-r from-gold to-gold-dark text-luxury-black px-8 py-4 rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-gold/50 transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <span>{t('cta')}</span>
                  <ArrowRight size={20} />
                </Link>
                <Link
                  href="/about"
                  className="border-2 border-gold text-gold px-8 py-4 rounded-full font-semibold text-lg hover:bg-gold/10 transition-all duration-300"
                >
                  {t('learn')}
                </Link>
              </div>
            </motion.div>
          </div>

          <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-gold rounded-full flex items-start justify-center p-2">
              <div className="w-1 h-3 bg-gold rounded-full" />
            </div>
          </div>
        </section>

        <section className="py-20 bg-luxury-gray">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: Award, title: 'Premium Quality', desc: 'Exceptional craftsmanship since 1847' },
                { icon: Leaf, title: 'Sustainable', desc: 'Committed to environmental responsibility' },
                { icon: Users, title: 'Global Reach', desc: 'Serving connoisseurs worldwide' },
                { icon: TrendingUp, title: 'Innovation', desc: 'Leading industry advancement' },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-luxury-black border border-gold/20 rounded-lg p-6 text-center hover:border-gold/50 transition-all duration-300"
                >
                  <item.icon className="w-12 h-12 mx-auto mb-4 text-gold" />
                  <h3 className="text-xl font-serif font-bold text-gold mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-400">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </AuthProvider>
  );
}
