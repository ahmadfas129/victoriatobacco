# Quick Reference Guide

## Essential Commands

### First Time Setup
```bash
# Windows
install.bat

# Linux/Mac
chmod +x install.sh && ./install.sh
```

### Daily Development
```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Start production
npm run start
```

### Database Operations
```bash
# Push schema changes
npm run db:push

# Seed admin user
npm run db:seed

# Reset database
rm prisma/dev.db
npm run db:push
npm run db:seed
```

## Common Tasks

### Add New User (via Signup)
1. Go to http://localhost:3000/en/signup
2. Fill in name, email, password
3. Submit form
4. Login at /en/login

### Test Stripe Payment
1. Login as user
2. Go to /en/pricing
3. Click "Get Started"
4. Use card: 4242 4242 4242 4242
5. Complete checkout
6. View in /en/dashboard

### Access Admin Panel
1. Login with: admin@victoriatobacco.com
2. Password: @Abc123456
3. Auto-redirect to /en/admin

### Change Language
- Click globe icon in navbar
- Select from 20 languages
- URL updates automatically

## File Locations

### Add New Page
```
app/[locale]/newpage/page.tsx
```

### Add API Route
```
app/api/newroute/route.ts
```

### Add Translation
```
messages/en.json (edit all language files)
```

### Update Navbar
```
components/Navbar.tsx
```

### Update Footer
```
components/Footer.tsx
```

### Modify Pricing
```
app/[locale]/pricing/page.tsx
```

## URLs

Local Development:
- Home: http://localhost:3000
- Login: http://localhost:3000/en/login
- Signup: http://localhost:3000/en/signup
- Pricing: http://localhost:3000/en/pricing
- Dashboard: http://localhost:3000/en/dashboard
- Admin: http://localhost:3000/en/admin

## Default Credentials

Admin:
- Email: admin@victoriatobacco.com
- Password: @Abc123456

## Stripe Test Cards

Success:
- 4242 4242 4242 4242

Decline:
- 4000 0000 0000 0002

Requires Auth:
- 4000 0027 6000 3184

## Environment Variables

Required in `.env`:
```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET="your_random_secret"
NEXTAUTH_URL="http://localhost:3000"
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
```

## Troubleshooting

### Port 3000 in use
```bash
# Find and kill process
npx kill-port 3000
```

### Build errors
```bash
rm -rf .next node_modules
npm install
npm run build
```

### Database errors
```bash
rm prisma/dev.db
npm run db:push
npm run db:seed
```

### Clear cache
```bash
rm -rf .next
npm run dev
```

## Project Structure

```
app/[locale]/          → All pages
app/api/              → API routes
components/           → React components
lib/                  → Utilities
messages/             → Translations
prisma/               → Database
public/               → Static files
```

## Key Files

- `middleware.ts` - Auth & i18n
- `i18n.ts` - Language config
- `lib/auth.ts` - NextAuth config
- `prisma/schema.prisma` - Database schema
- `tailwind.config.ts` - Styling config
- `.env` - Environment variables

## Tech Support Queries

"How do I...?"

1. **Add a new language**
   - Create `messages/xx.json`
   - Add to `middleware.ts` locales
   - Add to `LanguageSwitcher.tsx`

2. **Change colors**
   - Edit `tailwind.config.ts`
   - Update gold/luxury colors

3. **Add subscription plan**
   - Edit `app/[locale]/pricing/page.tsx`
   - Add to plans array

4. **Create new admin route**
   - Create in `app/[locale]/admin/`
   - Protected automatically

5. **Add database table**
   - Edit `prisma/schema.prisma`
   - Run `npm run db:push`

## Deployment Checklist

- [ ] Update `.env` with production values
- [ ] Change NEXTAUTH_SECRET
- [ ] Use Stripe live keys
- [ ] Set production NEXTAUTH_URL
- [ ] Build: `npm run build`
- [ ] Test build: `npm run start`
- [ ] Deploy to server
- [ ] Setup SSL certificate
- [ ] Configure domain
- [ ] Test all features

## Useful Links

- Next.js Docs: https://nextjs.org/docs
- Tailwind CSS: https://tailwindcss.com
- Prisma Docs: https://www.prisma.io/docs
- NextAuth: https://next-auth.js.org
- Stripe Docs: https://stripe.com/docs
- next-intl: https://next-intl-docs.vercel.app

## Need Help?

1. Check error message in terminal
2. Review SETUP.md
3. Check DEPLOYMENT.md
4. Verify .env file
5. Check database initialized
6. Try clearing cache

---

**Quick Start:** `npm install` → `npm run db:push` → `npm run db:seed` → `npm run dev`
