# Victoria Tobacco

Premium corporate tobacco company website built with Next.js 14, featuring multi-language support, Stripe payments, and role-based authentication.

## Features

- ✅ Next.js 14 (App Router + TypeScript)
- ✅ 20 Language Support (next-intl)
- ✅ Role-based Authentication (NextAuth)
- ✅ Stripe Subscription Payments
- ✅ Admin Dashboard
- ✅ Prisma ORM with SQLite
- ✅ Tailwind CSS Premium Design
- ✅ Framer Motion Animations
- ✅ Fully Responsive

## Tech Stack

- **Framework:** Next.js 14
- **Language:** TypeScript
- **Database:** SQLite (Prisma ORM)
- **Authentication:** NextAuth.js
- **Payments:** Stripe
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Internationalization:** next-intl

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET="your_secret_key"
NEXTAUTH_URL="http://localhost:3000"
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_key
STRIPE_SECRET_KEY=your_stripe_secret
```

4. Initialize database:
```bash
npm run db:push
npm run db:seed
```

5. Run development server:
```bash
npm run dev
```

Visit http://localhost:3000

## Default Admin Credentials

- Email: admin@victoriatobacco.com
- Password: @Abc123456

## Pricing Plans

- **Basic Partner:** $49/month
- **Premium Distributor:** $149/month
- **Global Enterprise:** $399/month

## Supported Languages

English, Spanish, French, German, Italian, Portuguese, Dutch, Russian, Arabic, Chinese, Japanese, Korean, Hindi, Urdu, Turkish, Swedish, Polish, Greek, Hebrew, Thai

## Project Structure

```
victoriatobacco/
├── app/
│   ├── [locale]/          # Localized pages
│   ├── api/               # API routes
│   └── globals.css        # Global styles
├── components/            # React components
├── lib/                   # Utilities
├── messages/              # Translation files
├── prisma/                # Database schema
└── public/                # Static assets
```

## Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed deployment instructions.

## License

All rights reserved © 2026 Victoria Tobacco
