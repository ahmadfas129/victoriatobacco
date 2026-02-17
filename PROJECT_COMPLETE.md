# Victoria Tobacco - Complete Full-Stack Website

✅ **PROJECT COMPLETE**

## Overview

Production-ready corporate tobacco company website with premium luxury design, multi-language support, Stripe payments, and admin dashboard.

## Features Implemented

### Core Features
- ✅ Next.js 14 (App Router + TypeScript)
- ✅ Tailwind CSS (Premium Dark/Gold Theme)
- ✅ Prisma ORM with SQLite
- ✅ NextAuth.js (Credentials Provider)
- ✅ Stripe Checkout Integration
- ✅ next-intl (20 Languages)
- ✅ Role-based Authentication (USER/ADMIN)
- ✅ Framer Motion Animations
- ✅ Fully Responsive Design

### Pages Created
1. **Home** - Hero section with animations
2. **About** - Company information
3. **Products** - Product catalog
4. **Sustainability** - Environmental initiatives
5. **Investors** - Financial information
6. **Pricing** - 3 subscription tiers with Stripe
7. **Contact** - Contact form
8. **Login/Signup** - Authentication
9. **Dashboard** - User subscription management
10. **Admin** - Full admin panel

### Database Models
- **User** (id, name, email, password, role)
- **Subscription** (id, userId, plan, status, amount)
- **Payment** (id, userId, stripeSessionId, amount, status)

### Authentication
- Secure password hashing (bcrypt)
- JWT sessions
- Role-based middleware protection
- Admin routes protected

### Pricing Plans
1. **Basic Partner** - $49/month
2. **Premium Distributor** - $149/month (Most Popular)
3. **Global Enterprise** - $399/month

### Admin Dashboard Features
- View all users
- Delete users
- View all subscriptions
- Revenue analytics
- User management table

### Supported Languages (20)
English, Spanish, French, German, Italian, Portuguese, Dutch, Russian, Arabic, Chinese, Japanese, Korean, Hindi, Urdu, Turkish, Swedish, Polish, Greek, Hebrew, Thai

### Security Features
- Password hashing with bcrypt
- Protected API routes
- Input validation with Zod
- Role-based access control
- Secure session management

## Quick Start

### Windows:
```bash
install.bat
```

### Linux/Mac:
```bash
chmod +x install.sh
./install.sh
```

### Manual:
```bash
npm install
cp .env.example .env
npm run db:push
npm run db:seed
npm run dev
```

## Default Credentials

**Admin Login:**
- Email: admin@victoriatobacco.com
- Password: @Abc123456

**Test Stripe Card:**
- Card: 4242 4242 4242 4242
- Expiry: Any future date
- CVC: Any 3 digits

## Project Structure

```
victoriatobacco/
├── app/
│   ├── [locale]/              # Localized routes
│   │   ├── page.tsx           # Home
│   │   ├── about/
│   │   ├── products/
│   │   ├── sustainability/
│   │   ├── investors/
│   │   ├── pricing/
│   │   ├── contact/
│   │   ├── login/
│   │   ├── signup/
│   │   ├── dashboard/
│   │   └── admin/
│   ├── api/
│   │   ├── auth/              # NextAuth
│   │   ├── stripe/            # Payments
│   │   ├── subscriptions/
│   │   ├── payments/
│   │   └── admin/
│   └── globals.css
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── LanguageSwitcher.tsx
│   └── AuthProvider.tsx
├── lib/
│   └── auth.ts
├── messages/                  # 20 language files
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
├── public/
│   └── logo.svg
├── middleware.ts
├── i18n.ts
├── tailwind.config.ts
├── next.config.js
├── package.json
├── .env.example
├── README.md
├── SETUP.md
└── DEPLOYMENT.md
```

## Design System

### Colors
- **Primary Black:** #0a0a0a, #1a1a1a, #2a2a2a
- **Gold:** #d4af37 (primary), #f4e4c1 (light), #aa8b2e (dark)
- **Background:** Luxury black with gold accents

### Typography
- **Headings:** Playfair Display (serif)
- **Body:** Inter (sans-serif)

### Components
- Gradient gold text effects
- Gold shadow and glow effects
- Smooth hover transitions
- Animated elements with Framer Motion

## Environment Variables

```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET="generate_random_string"
NEXTAUTH_URL="http://localhost:3000"
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
```

## API Endpoints

### Public
- POST `/api/auth/signup` - Register
- POST `/api/auth/[...nextauth]` - Login

### Protected (User)
- GET `/api/subscriptions` - User subscriptions
- GET `/api/payments` - User payments
- POST `/api/stripe/checkout` - Create checkout

### Protected (Admin)
- GET `/api/admin/users` - All users
- DELETE `/api/admin/users/[id]` - Delete user
- GET `/api/admin/subscriptions` - All subscriptions
- GET `/api/admin/stats` - Dashboard stats

## Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for:
- VPS deployment (Hostinger)
- Shared hosting deployment
- Nginx configuration
- SSL setup with Let's Encrypt
- PM2 process management
- Database backups
- Monitoring

## Tech Stack

| Technology | Purpose |
|------------|---------|
| Next.js 14 | React framework |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Prisma | ORM |
| SQLite | Database |
| NextAuth | Authentication |
| Stripe | Payments |
| next-intl | i18n |
| Framer Motion | Animations |
| Zod | Validation |
| bcryptjs | Password hashing |

## Testing

1. **Create Account**: /signup
2. **Login**: /login
3. **Browse Products**: /products
4. **Subscribe**: /pricing → Stripe checkout
5. **View Dashboard**: /dashboard
6. **Admin Panel**: /admin (requires admin role)
7. **Change Language**: Click globe icon

## Screenshots

### Home Page
- Hero section with gold gradient text
- Animated scroll indicator
- Feature cards with icons

### Pricing Page
- 3 subscription tiers
- Highlighted "Most Popular" plan
- Stripe checkout integration

### Admin Dashboard
- User statistics
- Revenue analytics
- User management table
- Subscription overview

### Multi-Language
- 20 language support
- Dropdown language switcher
- All content translated

## Features Checklist

- ✅ Original premium design (not copying BAT)
- ✅ Dark elegant theme with gold accents
- ✅ Next.js 14 App Router
- ✅ TypeScript throughout
- ✅ Tailwind CSS styling
- ✅ Prisma ORM with SQLite
- ✅ NextAuth credentials provider
- ✅ Stripe subscription payments
- ✅ 20 language support
- ✅ Role-based auth (USER/ADMIN)
- ✅ Protected admin routes
- ✅ User dashboard
- ✅ Admin dashboard
- ✅ All requested pages
- ✅ Logo included
- ✅ Deployment guide
- ✅ README documentation
- ✅ .env.example
- ✅ Database seeding
- ✅ Responsive design
- ✅ Animations
- ✅ Contact form
- ✅ Footer component

## Commands

```bash
# Development
npm run dev              # Start dev server (localhost:3000)

# Database
npm run db:push          # Create/update database
npm run db:seed          # Seed admin user

# Production
npm run build            # Build for production
npm run start            # Start production server

# Maintenance
npm run lint             # Run linter
```

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS/Android)

## Performance

- Static page generation where possible
- API route optimization
- Image optimization ready
- CSS purging with Tailwind
- Tree shaking enabled

## Security

- Bcrypt password hashing
- CSRF protection
- SQL injection prevention (Prisma)
- XSS protection
- Secure session cookies
- Environment variable protection

## License

All rights reserved © 2026 Victoria Tobacco

## Support

For issues or questions:
1. Check SETUP.md for installation help
2. Check DEPLOYMENT.md for deployment help
3. Review error logs
4. Verify environment variables
5. Check database initialization

---

**Status:** ✅ Ready for Production  
**Version:** 1.0.0  
**Last Updated:** February 2026
