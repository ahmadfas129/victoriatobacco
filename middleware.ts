import createMiddleware from 'next-intl/middleware';
import { NextRequest, NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';

const intlMiddleware = createMiddleware({
  locales: ['en', 'es', 'fr', 'de', 'it', 'pt', 'nl', 'ru', 'ar', 'zh', 'ja', 'ko', 'hi', 'ur', 'tr', 'sv', 'pl', 'el', 'he', 'th'],
  defaultLocale: 'en',
});

export default async function middleware(request: NextRequest) {
  const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
  const { pathname } = request.nextUrl;

  const isAdminRoute = pathname.match(/^\/[a-z]{2}\/admin/);
  const isDashboardRoute = pathname.match(/^\/[a-z]{2}\/dashboard/);
  const isAuthRoute = pathname.match(/^\/[a-z]{2}\/(login|signup)/);

  if (isAdminRoute && token?.role !== 'ADMIN') {
    const url = request.nextUrl.clone();
    const locale = pathname.split('/')[1];
    url.pathname = `/${locale}/login`;
    return NextResponse.redirect(url);
  }

  if (isDashboardRoute && !token) {
    const url = request.nextUrl.clone();
    const locale = pathname.split('/')[1];
    url.pathname = `/${locale}/login`;
    return NextResponse.redirect(url);
  }

  if (isAuthRoute && token) {
    const url = request.nextUrl.clone();
    const locale = pathname.split('/')[1];
    url.pathname = token.role === 'ADMIN' ? `/${locale}/admin` : `/${locale}/dashboard`;
    return NextResponse.redirect(url);
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
