'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { useSession, signOut } from 'next-auth/react';
import { useState } from 'react';
import { Menu, X, ChevronDown, LogOut, User } from 'lucide-react';
import LanguageSwitcher from './LanguageSwitcher';

export default function Navbar() {
  const t = useTranslations('nav');
  const { data: session } = useSession();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: '/', label: t('home') },
    { href: '/about', label: t('about') },
    { href: '/products', label: t('products') },
    { href: '/sustainability', label: t('sustainability') },
    { href: '/investors', label: t('investors') },
    { href: '/pricing', label: t('pricing') },
    { href: '/contact', label: t('contact') },
  ];

  return (
    <nav className="fixed w-full z-50 bg-luxury-black/95 backdrop-blur-sm border-b border-gold/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold-light to-gold-dark flex items-center justify-center">
              <span className="text-luxury-black font-serif font-bold text-xl">VT</span>
            </div>
            <span className="text-2xl font-serif font-bold text-gradient">
              Victoria Tobacco
            </span>
          </Link>

          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-300 hover:text-gold transition-colors duration-300 font-medium"
              >
                {link.label}
              </Link>
            ))}

            {session ? (
              <div className="flex items-center space-x-4">
                <Link
                  href={session.user.role === 'ADMIN' ? '/admin' : '/dashboard'}
                  className="text-gray-300 hover:text-gold transition-colors duration-300 flex items-center space-x-2"
                >
                  <User size={18} />
                  <span>{session.user.name}</span>
                </Link>
                <button
                  onClick={() => signOut({ callbackUrl: '/' })}
                  className="text-gray-300 hover:text-gold transition-colors duration-300 flex items-center space-x-2"
                >
                  <LogOut size={18} />
                  <span>{t('logout')}</span>
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="bg-gradient-to-r from-gold to-gold-dark text-luxury-black px-6 py-2 rounded-full font-semibold hover:shadow-lg hover:shadow-gold/50 transition-all duration-300"
              >
                {t('adminLogin')}
              </Link>
            )}

            <LanguageSwitcher />
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-gold"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-luxury-gray border-t border-gold/10">
          <div className="px-4 py-6 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block text-gray-300 hover:text-gold transition-colors duration-300 py-2"
              >
                {link.label}
              </Link>
            ))}
            {session ? (
              <>
                <Link
                  href={session.user.role === 'ADMIN' ? '/admin' : '/dashboard'}
                  onClick={() => setIsOpen(false)}
                  className="block text-gray-300 hover:text-gold transition-colors duration-300 py-2"
                >
                  {t('dashboard')}
                </Link>
                <button
                  onClick={() => {
                    signOut({ callbackUrl: '/' });
                    setIsOpen(false);
                  }}
                  className="block w-full text-left text-gray-300 hover:text-gold transition-colors duration-300 py-2"
                >
                  {t('logout')}
                </button>
              </>
            ) : (
              <Link
                href="/login"
                onClick={() => setIsOpen(false)}
                className="block bg-gradient-to-r from-gold to-gold-dark text-luxury-black px-6 py-2 rounded-full font-semibold text-center"
              >
                {t('adminLogin')}
              </Link>
            )}
            <div className="pt-4 border-t border-gold/10">
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
