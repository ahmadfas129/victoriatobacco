'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AuthProvider from '@/components/AuthProvider';

const products = [
  { name: 'Classic Heritage Line', description: 'Traditional blend perfected over generations', price: 'Premium' },
  { name: 'Royal Reserve Collection', description: 'Ultra-premium exclusive selection', price: 'Elite' },
  { name: 'Modern Fusion Series', description: 'Contemporary flavors for discerning tastes', price: 'Premium' },
  { name: 'Limited Edition Vintage', description: 'Rare annual releases', price: 'Exclusive' },
];

export default function ProductsPage() {
  return (
    <AuthProvider>
      <div className="min-h-screen">
        <Navbar />
        <main className="pt-32 pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-gradient mb-8">
              Our Products
            </h1>
            <p className="text-xl text-gray-300 mb-12 max-w-3xl">
              Discover our curated collection of premium tobacco products, each crafted with meticulous attention to detail.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {products.map((product, index) => (
                <div
                  key={index}
                  className="bg-luxury-gray border border-gold/20 rounded-lg p-8 hover:border-gold/50 transition-all duration-300"
                >
                  <span className="inline-block bg-gold/20 text-gold px-4 py-1 rounded-full text-sm font-semibold mb-4">
                    {product.price}
                  </span>
                  <h3 className="text-2xl font-serif font-bold text-gold mb-3">
                    {product.name}
                  </h3>
                  <p className="text-gray-400">{product.description}</p>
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
