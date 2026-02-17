# Victoria Tobacco - Deployment Guide

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Hostinger VPS or shared hosting account

---

## Local Development Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Setup

Create a `.env` file in the root directory:

```env
DATABASE_URL="file:./dev.db"

NEXTAUTH_SECRET="your_random_secret_key_here"
NEXTAUTH_URL="http://localhost:3000"

NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key_here
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key_here
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret
```

### 3. Initialize Database

```bash
npm run db:push
npm run db:seed
```

### 4. Run Development Server

```bash
npm run dev
```

Visit http://localhost:3000

---

## Production Deployment to Hostinger

### Option 1: VPS Deployment (Recommended)

#### Step 1: Connect to VPS via SSH

```bash
ssh root@your-vps-ip
```

#### Step 2: Install Node.js

```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

#### Step 3: Install PM2

```bash
npm install -g pm2
```

#### Step 4: Clone or Upload Your Project

```bash
cd /var/www
# Upload your project files via FTP/SFTP or git clone
```

#### Step 5: Install Dependencies & Build

```bash
cd victoriatobacco
npm install
npm run db:push
npm run db:seed
npm run build
```

#### Step 6: Set Environment Variables

Create `.env.local` file with production values:

```env
DATABASE_URL="file:./prod.db"
NEXTAUTH_SECRET="your_production_secret"
NEXTAUTH_URL="https://yourdomain.com"
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

#### Step 7: Start with PM2

```bash
pm2 start npm --name "victoria-tobacco" -- start
pm2 save
pm2 startup
```

#### Step 8: Setup Nginx Reverse Proxy

```bash
sudo apt install nginx
sudo nano /etc/nginx/sites-available/victoriatobacco
```

Add configuration:

```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable site:

```bash
sudo ln -s /etc/nginx/sites-available/victoriatobacco /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

#### Step 9: Setup SSL with Let's Encrypt

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

---

### Option 2: Shared Hosting Deployment

#### Requirements:
- Node.js support (check with Hostinger)
- SSH access

#### Steps:

1. **Build locally:**
```bash
npm run build
```

2. **Upload files via FTP:**
   - Upload `.next` folder
   - Upload `public` folder
   - Upload `package.json`
   - Upload `.env.local` with production values
   - Upload `prisma` folder

3. **SSH into shared hosting:**
```bash
npm install --production
npm run db:push
npm run db:seed
```

4. **Start application:**
```bash
npm start
```

5. **Configure domain in Hostinger panel:**
   - Point domain to your application port
   - Setup SSL certificate

---

## Database Management

### Create Admin User (if needed)

```bash
npm run db:seed
```

**Default Admin Credentials:**
- Email: admin@victoriatobacco.com
- Password: @Abc123456

### Backup Database

```bash
cp prisma/dev.db prisma/backup-$(date +%Y%m%d).db
```

---

## Stripe Webhook Setup

1. Go to Stripe Dashboard → Developers → Webhooks
2. Add endpoint: `https://yourdomain.com/api/stripe/webhook`
3. Select events:
   - `checkout.session.completed`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
4. Copy webhook secret to `.env.local`

---

## Environment Variables Reference

| Variable | Description |
|----------|-------------|
| DATABASE_URL | SQLite database path |
| NEXTAUTH_SECRET | Random string for auth encryption |
| NEXTAUTH_URL | Your production domain |
| NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY | Stripe public key |
| STRIPE_SECRET_KEY | Stripe secret key |
| STRIPE_WEBHOOK_SECRET | Stripe webhook secret |

---

## Testing

### Test Login:
- Admin: admin@victoriatobacco.com / @Abc123456

### Test Stripe (use test cards):
- Card: 4242 4242 4242 4242
- Expiry: Any future date
- CVC: Any 3 digits

---

## Monitoring & Maintenance

### View PM2 Logs:
```bash
pm2 logs victoria-tobacco
```

### Restart Application:
```bash
pm2 restart victoria-tobacco
```

### Update Application:
```bash
git pull origin main
npm install
npm run build
pm2 restart victoria-tobacco
```

---

## Troubleshooting

### Port Already in Use:
```bash
pm2 delete victoria-tobacco
pm2 start npm --name "victoria-tobacco" -- start
```

### Database Issues:
```bash
rm -f prisma/dev.db
npm run db:push
npm run db:seed
```

### Build Errors:
```bash
rm -rf .next node_modules
npm install
npm run build
```

---

## Support

For issues or questions:
- Check logs: `pm2 logs`
- Verify environment variables
- Ensure database is initialized
- Check Nginx configuration
- Verify SSL certificates

---

## Security Checklist

- ✅ Change default admin password
- ✅ Use strong NEXTAUTH_SECRET
- ✅ Enable Stripe live mode for production
- ✅ Setup SSL certificates
- ✅ Configure firewall rules
- ✅ Regular database backups
- ✅ Update dependencies regularly

---

## Performance Optimization

1. **Enable caching in Nginx**
2. **Use CDN for static assets**
3. **Optimize images**
4. **Enable gzip compression**
5. **Monitor with PM2 metrics**

---

## Additional Notes

- Default timezone: UTC
- Supported languages: 20 languages
- Payment currency: USD
- Database: SQLite (consider PostgreSQL for scale)

---

**Deployment Date:** February 2026  
**Version:** 1.0.0
