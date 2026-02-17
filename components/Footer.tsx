import Link from 'next/link';
import { useTranslations } from 'next-intl';

export default function Footer() {
  const t = useTranslations('footer');
  const tNav = useTranslations('nav');

  return (
    <footer className="bg-luxury-gray border-t border-gold/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold-light to-gold-dark flex items-center justify-center">
                <span className="text-luxury-black font-serif font-bold text-xl">VT</span>
              </div>
              <span className="text-2xl font-serif font-bold text-gradient">
                Victoria Tobacco
              </span>
            </div>
            <p className="text-gray-400 max-w-md">
              {t('description')}
            </p>
          </div>

          <div>
            <h3 className="text-gold font-semibold mb-4">{t('company')}</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-400 hover:text-gold transition-colors">
                  {tNav('about')}
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-gray-400 hover:text-gold transition-colors">
                  {tNav('products')}
                </Link>
              </li>
              <li>
                <Link href="/investors" className="text-gray-400 hover:text-gold transition-colors">
                  {tNav('investors')}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-gold transition-colors">
                  {tNav('contact')}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-gold font-semibold mb-4">{t('legal')}</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/privacy" className="text-gray-400 hover:text-gold transition-colors">
                  {t('privacy')}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-gray-400 hover:text-gold transition-colors">
                  {t('terms')}
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="text-gray-400 hover:text-gold transition-colors">
                  {t('cookies')}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gold/10 text-center text-gray-400">
          <p>© {new Date().getFullYear()} Victoria Tobacco. {t('rights')}</p>
        </div>
      </div>
    </footer>
  );
}
