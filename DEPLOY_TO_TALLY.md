# Quick Deploy to to-tally.ca

## 🚀 Step-by-Step Deployment

### 1. Push Code to GitHub

```bash
cd /Users/livvyd/tally
git add .
git commit -m "Ready for production - to-tally.ca"
git push origin main
```

(If you don't have a GitHub repo yet, create one at github.com first)

### 2. Deploy to Vercel

1. Go to **[vercel.com](https://vercel.com)** and sign up/login (free)
2. Click **"Add New Project"**
3. **Import your GitHub repository**
   - Connect GitHub account if needed
   - Select your `tally` repository
4. **Configure:**
   - Framework: Next.js (auto-detected)
   - Root Directory: `./` (default)
   - Everything else: defaults are fine

### 3. Add Environment Variables

Before deploying, click **"Environment Variables"** and add:

| Variable | Value |
|---------|-------|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://pubjevowmajojmpgsxie.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `sb_publishable_RJO0xcKRugAGEjnNWvNM5Q_FOHBeBit` |
| `DATABASE_URL` | Get from Supabase → Settings → Database → Connection string (use "Connection pooling") |
| `NEXTAUTH_SECRET` | `cX7osVIrldyyPIX9FTpRWCvrcI4FKz6GxyKsJ5/1XjI=` |
| `NEXTAUTH_URL` | `https://to-tally.ca` |

**To get DATABASE_URL:**
1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Select your project
3. Settings → Database
4. Under "Connection string" → "Connection pooling"
5. Copy the URI (starts with `postgresql://`)

### 4. Deploy

1. Click **"Deploy"**
2. Wait 2-3 minutes for build
3. You'll get a Vercel URL like `tally-xxxxx.vercel.app`

### 5. Connect Your Domain (to-tally.ca)

1. In Vercel → Your Project → **Settings** → **Domains**
2. Click **"Add Domain"**
3. Enter: `to-tally.ca`
4. Vercel will show you DNS records to add

### 6. Update DNS at Your Domain Registrar

Go to where you bought `to-tally.ca` (GoDaddy, Namecheap, etc.) and add DNS records:

**Option A - A Record (Recommended):**
- Type: `A`
- Name: `@` (or leave blank)
- Value: `76.76.21.21`
- TTL: `3600` (or default)

**Option B - CNAME (if your registrar supports it for root domain):**
- Type: `CNAME`
- Name: `@` (or leave blank)
- Value: `cname.vercel-dns.com`
- TTL: `3600`

**Also add www (optional):**
- Type: `CNAME`
- Name: `www`
- Value: `cname.vercel-dns.com`

### 7. Wait for DNS Propagation

- Usually takes 5-60 minutes
- Check status in Vercel → Domains (it will show "Valid Configuration" when ready)
- Vercel automatically provisions SSL certificate

### 8. Run Database Migrations

After deployment, run migrations on your production database:

```bash
# Set your production DATABASE_URL
export DATABASE_URL="your-supabase-connection-string-from-step-3"

# Run migrations
npx prisma migrate deploy
```

Or use Vercel CLI:
```bash
npm install -g vercel
vercel login
vercel link
vercel env pull .env.production
npx prisma migrate deploy
```

### 9. Test Your Site

1. Go to `https://to-tally.ca`
2. Test signup/login
3. Create a test item
4. Verify everything works

## ✅ Checklist

- [ ] Code pushed to GitHub
- [ ] Vercel project created
- [ ] All 5 environment variables added
- [ ] First deployment successful
- [ ] Domain added in Vercel
- [ ] DNS records updated at registrar
- [ ] DNS propagated (check in Vercel)
- [ ] Database migrations run
- [ ] Site tested at to-tally.ca

## 🆘 Troubleshooting

**Domain not working?**
- Check DNS records are correct
- Wait longer (can take up to 24 hours, usually 5-60 min)
- Check Vercel → Domains shows "Valid Configuration"

**Build fails?**
- Check all environment variables are set
- Check build logs in Vercel dashboard
- Make sure DATABASE_URL is correct

**Auth not working?**
- Verify NEXTAUTH_URL is `https://to-tally.ca` (not localhost)
- Check NEXTAUTH_SECRET is set
- Check Supabase auth is enabled

**Database errors?**
- Verify DATABASE_URL is correct
- Run migrations: `npx prisma migrate deploy`
- Check Supabase project is active

## 🎉 You're Done!

Once DNS propagates, your site will be live at:
- **https://to-tally.ca**
- **https://www.to-tally.ca** (if you added www)

Vercel handles SSL automatically - your site will be secure with HTTPS!
