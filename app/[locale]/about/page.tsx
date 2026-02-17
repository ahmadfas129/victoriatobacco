'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AuthProvider from '@/components/AuthProvider';

export default function AboutPage() {
  return (
    <AuthProvider>
      <div className="min-h-screen">
        <Navbar />
        <main className="pt-32 pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-gradient mb-8">
              About Victoria Tobacco
            </h1>
            <div className="prose prose-invert max-w-none">
              <p className="text-xl text-gray-300 leading-relaxed mb-6">
                Founded in 1847, Victoria Tobacco has been at the forefront of premium tobacco manufacturing for over 175 years.
              </p>
              <p className="text-lg text-gray-400 leading-relaxed mb-6">
                Our commitment to excellence, innovation, and sustainability has made us a trusted name among discerning connoisseurs worldwide.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                <div className="bg-luxury-gray border border-gold/20 rounded-lg p-6">
                  <h3 className="text-2xl font-serif font-bold text-gold mb-3">Our Heritage</h3>
                  <p className="text-gray-400">175+ years of craftsmanship and tradition</p>
                </div>
                <div className="bg-luxury-gray border border-gold/20 rounded-lg p-6">
                  <h3 className="text-2xl font-serif font-bold text-gold mb-3">Our Mission</h3>
                  <p className="text-gray-400">Delivering premium quality with integrity</p>
                </div>
                <div className="bg-luxury-gray border border-gold/20 rounded-lg p-6">
                  <h3 className="text-2xl font-serif font-bold text-gold mb-3">Our Vision</h3>
                  <p className="text-gray-400">Leading the industry toward a sustainable future</p>
                </div>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </AuthProvider>
  );
}
