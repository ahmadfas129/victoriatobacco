'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AuthProvider from '@/components/AuthProvider';
import { Leaf, Recycle, Droplet, Wind } from 'lucide-react';

export default function SustainabilityPage() {
  return (
    <AuthProvider>
      <div className="min-h-screen">
        <Navbar />
        <main className="pt-32 pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-gradient mb-8">
              Sustainability
            </h1>
            <p className="text-xl text-gray-300 mb-12 max-w-3xl">
              Our commitment to environmental responsibility and sustainable practices.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { icon: Leaf, title: 'Sustainable Sourcing', desc: 'Ethical procurement from certified suppliers' },
                { icon: Recycle, title: 'Circular Economy', desc: 'Waste reduction and recycling initiatives' },
                { icon: Droplet, title: 'Water Conservation', desc: 'Advanced water management systems' },
                { icon: Wind, title: 'Carbon Neutral', desc: 'Commitment to net-zero emissions by 2030' },
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-luxury-gray border border-gold/20 rounded-lg p-8 hover:border-gold/50 transition-all duration-300"
                >
                  <item.icon className="w-12 h-12 text-gold mb-4" />
                  <h3 className="text-2xl font-serif font-bold text-gold mb-3">{item.title}</h3>
                  <p className="text-gray-400">{item.desc}</p>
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
