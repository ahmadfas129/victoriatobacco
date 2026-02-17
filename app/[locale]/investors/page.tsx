'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AuthProvider from '@/components/AuthProvider';
import { TrendingUp, FileText, Calendar, DollarSign } from 'lucide-react';

export default function InvestorsPage() {
  return (
    <AuthProvider>
      <div className="min-h-screen">
        <Navbar />
        <main className="pt-32 pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-gradient mb-8">
              Investor Relations
            </h1>
            <p className="text-xl text-gray-300 mb-12 max-w-3xl">
              Financial information, reports, and insights for our stakeholders.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {[
                { icon: DollarSign, label: 'Stock Price', value: '$127.50' },
                { icon: TrendingUp, label: 'Market Cap', value: '$12.4B' },
                { icon: Calendar, label: 'Next Earnings', value: 'Q2 2026' },
                { icon: FileText, label: 'Annual Report', value: '2025' },
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-luxury-gray border border-gold/20 rounded-lg p-6 text-center"
                >
                  <item.icon className="w-10 h-10 text-gold mx-auto mb-3" />
                  <p className="text-gray-400 text-sm mb-2">{item.label}</p>
                  <p className="text-2xl font-bold text-gold">{item.value}</p>
                </div>
              ))}
            </div>
            <div className="bg-luxury-gray border border-gold/20 rounded-lg p-8">
              <h2 className="text-3xl font-serif font-bold text-gold mb-6">Financial Highlights</h2>
              <ul className="space-y-4 text-gray-300">
                <li>• Revenue Growth: +15% YoY</li>
                <li>• Operating Margin: 32%</li>
                <li>• Dividend Yield: 3.2%</li>
                <li>• Debt-to-Equity Ratio: 0.45</li>
              </ul>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </AuthProvider>
  );
}
