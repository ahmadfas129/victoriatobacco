# Installation & Setup Guide

## Quick Start

### 1. Clone and Install

```bash
cd "d:/New 12 websites/victoriatobacco"
npm install
```

### 2. Setup Environment

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Edit `.env` and update:
- Generate random string for `NEXTAUTH_SECRET`: https://generate-secret.vercel.app/32
- Stripe keys are already included (test mode)

### 3. Initialize Database

```bash
npm run db:push
npm run db:seed
```

This creates:
- SQLite database at `prisma/dev.db`
- Admin user: admin@victoriatobacco.com / @Abc123456

### 4. Start Development Server

```bash
npm run dev
```

Open http://localhost:3000

## Testing

### Login as Admin:
1. Click "Admin Login" in navbar
2. Email: admin@victoriatobacco.com
3. Password: @Abc123456
4. You'll be redirected to /admin dashboard

### Test Subscription:
1. Create a new user account
2. Go to Pricing page
3. Click "Get Started" on any plan
4. Use test card: 4242 4242 4242 4242
5. Any future expiry date
6. Any 3-digit CVC
7. Complete checkout
8. View subscription in Dashboard

### Test Languages:
- Click the globe icon in navbar
- Select any of the 20 languages
- All content will be translated

## Folder Structure

```
victoriatobacco/
├── app/
│   ├── [locale]/              # All localized pages
│   │   ├── page.tsx           # Home page
│   │   ├── about/
│   │   ├── products/
│   │   ├── sustainability/
│   │   ├── investors/
│   │   ├── pricing/
│   │   ├── contact/
│   │   ├── login/
│   │   ├── signup/
│   │   ├── dashboard/         # User dashboard
│   │   └── admin/             # Admin dashboard
│   ├── api/
│   │   ├── auth/              # NextAuth endpoints
│   │   ├── stripe/            # Stripe integration
│   │   ├── subscriptions/     # Subscription API
│   │   ├── payments/          # Payment API
│   │   └── admin/             # Admin APIs
│   └── globals.css
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── LanguageSwitcher.tsx
│   └── AuthProvider.tsx
├── lib/
│   └── auth.ts                # NextAuth configuration
├── messages/                  # Translations (20 languages)
│   ├── en.json
│   ├── es.json
│   ├── fr.json
│   └── ... (17 more)
├── prisma/
│   ├── schema.prisma          # Database schema
│   └── seed.ts                # Database seeder
├── public/
│   └── logo.svg               # Victoria Tobacco logo
├── middleware.ts              # Auth & i18n middleware
├── i18n.ts                    # i18n configuration
└── next.config.js
```

## Database Schema

### User
- id, name, email, password (hashed), role (USER/ADMIN)

### Subscription
- id, userId, plan, status, amount, currency

### Payment
- id, userId, stripeSessionId, amount, status, plan

## API Routes

### Public:
- POST `/api/auth/signup` - Create account
- POST `/api/auth/[...nextauth]` - NextAuth endpoints

### Protected (User):
- GET `/api/subscriptions` - User's subscriptions
- GET `/api/payments` - User's payments
- POST `/api/stripe/checkout` - Create Stripe session
- POST `/api/stripe/webhook` - Stripe webhook

### Protected (Admin):
- GET `/api/admin/users` - All users
- DELETE `/api/admin/users/[id]` - Delete user
- GET `/api/admin/subscriptions` - All subscriptions
- GET `/api/admin/stats` - Dashboard statistics

## Pages

### Public Pages:
- `/` - Home
- `/about` - About company
- `/products` - Product catalog
- `/sustainability` - Sustainability initiatives
- `/investors` - Investor relations
- `/pricing` - Subscription plans
- `/contact` - Contact form
- `/login` - User login
- `/signup` - User registration

### Protected Pages:
- `/dashboard` - User dashboard (requires login)
- `/admin` - Admin dashboard (requires ADMIN role)

## Environment Variables

```env
# Database
DATABASE_URL="file:./dev.db"

# NextAuth
NEXTAUTH_SECRET="random_secret_key"
NEXTAUTH_URL="http://localhost:3000"

# Stripe (Test Mode)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_... (optional for local dev)
```

## Commands

```bash
# Development
npm run dev              # Start dev server

# Database
npm run db:push          # Push schema to database
npm run db:seed          # Seed admin user

# Production
npm run build            # Build for production
npm run start            # Start production server

# Other
npm run lint             # Run ESLint
```

## Tips

1. **Language Switching**: All routes are prefixed with locale (e.g., `/en/pricing`, `/es/pricing`)

2. **Admin Access**: Only users with role="ADMIN" can access `/admin`

3. **Middleware Protection**: 
   - `/dashboard` requires authentication
   - `/admin` requires ADMIN role
   - Redirects to `/login` if unauthenticated

4. **Stripe Testing**: Use test cards from https://stripe.com/docs/testing

5. **Database Reset**:
   ```bash
   rm prisma/dev.db
   npm run db:push
   npm run db:seed
   ```

## Customization

### Change Colors:
Edit `tailwind.config.ts`:
```ts
colors: {
  gold: {
    DEFAULT: "#d4af37",  // Change gold color
  }
}
```

### Add New Language:
1. Create `messages/[code].json`
2. Add to `middleware.ts` locales array
3. Add to `LanguageSwitcher.tsx` languages array

### Modify Plans:
Edit `app/[locale]/pricing/page.tsx`:
```ts
const plans = [
  { id: 'BASIC', price: 49, ... },
  // Add/modify plans
];
```

## Troubleshooting

**Port 3000 in use:**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID [PID] /F

# Linux/Mac
lsof -ti:3000 | xargs kill -9
```

**Database locked:**
```bash
rm prisma/dev.db
npm run db:push
npm run db:seed
```

**Build errors:**
```bash
rm -rf .next node_modules
npm install
npm run build
```

## Support

For issues:
1. Check error logs in terminal
2. Verify `.env` file exists and is correct
3. Ensure database is initialized
4. Check Node.js version (18+)

## Next Steps

1. **Production Deploy**: See DEPLOYMENT.md
2. **Custom Domain**: Configure in Hostinger
3. **SSL Certificate**: Setup via Let's Encrypt
4. **Email**: Configure SMTP for notifications
5. **Analytics**: Add Google Analytics
6. **SEO**: Add meta tags and sitemap

Happy coding! 🚀
