# Deployment Guide

## 🚀 Deploy to Production (Vercel)

### Step 1: Prepare Your Code

1. **Make sure everything is committed:**
   ```bash
   git add .
   git commit -m "Ready for production deployment"
   ```

2. **Push to GitHub:**
   ```bash
   git push origin main
   ```

### Step 2: Deploy to Vercel

1. **Go to [vercel.com](https://vercel.com)** and sign up/login
2. **Click "Add New Project"**
3. **Import your GitHub repository** (connect GitHub if needed)
4. **Configure the project:**
   - Framework Preset: **Next.js** (auto-detected)
   - Root Directory: `./` (default)
   - Build Command: `npm run build` (default)
   - Output Directory: `.next` (default)

### Step 3: Add Environment Variables

In Vercel project settings → Environment Variables, add:

```
NEXT_PUBLIC_SUPABASE_URL=https://pubjevowmajojmpgsxie.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_RJO0xcKRugAGEjnNWvNM5Q_FOHBeBit
DATABASE_URL=your-supabase-database-connection-string
NEXTAUTH_SECRET=generate-with-openssl-rand-base64-32
NEXTAUTH_URL=https://to-tally.ca
```

**Important:**
- Use `https://to-tally.ca` for `NEXTAUTH_URL` (your custom domain)
- Generate `NEXTAUTH_SECRET` with: `openssl rand -base64 32`
- Get `DATABASE_URL` from Supabase → Settings → Database → Connection string (use the connection pooling URL)

### Step 4: Deploy

1. Click **"Deploy"**
2. Wait for build to complete (2-3 minutes)
3. Your app will be live at `https://your-app.vercel.app`

### Step 5: Connect Custom Domain (to-tally.ca)

1. **In Vercel Dashboard:**
   - Go to your project → Settings → Domains
   - Click "Add Domain"
   - Enter: `to-tally.ca`
   - Also add: `www.to-tally.ca` (optional, for www version)

2. **Update DNS Records:**
   Vercel will show you DNS records to add. Go to your domain registrar (where you bought to-tally.ca) and add:
   - **Type:** A or CNAME
   - **Name:** @ (or leave blank for root domain)
   - **Value:** Vercel will provide this (usually `76.76.21.21` or a CNAME)
   
   For most registrars:
   - Add A record: `@` → `76.76.21.21`
   - Or add CNAME: `@` → `cname.vercel-dns.com` (if your registrar supports CNAME for root)

3. **Wait for DNS propagation** (5-60 minutes)

4. **SSL Certificate:**
   - Vercel automatically provisions SSL certificates
   - Your site will be available at `https://to-tally.ca`

5. **Verify NEXTAUTH_URL:**
   - Make sure `NEXTAUTH_URL=https://to-tally.ca` in environment variables
   - Redeploy if you changed it

### Step 6: Run Database Migrations

After deployment, run migrations on production database:

```bash
# Set production DATABASE_URL
export DATABASE_URL="your-production-database-url"

# Run migrations
npx prisma migrate deploy
```

Or use Vercel CLI:
```bash
vercel env pull .env.production
npx prisma migrate deploy
```

## 📱 Mobile App Options

Your web app works great on mobile browsers, but for app stores you have options:

### Option 1: Progressive Web App (PWA) - Easiest ⭐ Recommended

**Pros:**
- Works on both iOS and Android
- No app store approval needed (can also be submitted)
- One codebase
- Fast to implement

**What to do:**
- Add PWA manifest and service worker
- Can be installed on home screen
- Can be submitted to app stores as PWA

**Time:** 1-2 days

### Option 2: React Native App

**Pros:**
- Native feel
- Better performance
- Full app store presence

**Cons:**
- Separate codebase to maintain
- More development time
- Need to learn React Native

**Time:** 2-4 weeks

### Option 3: Native Apps (Swift/Kotlin)

**Pros:**
- Best performance
- Full native features

**Cons:**
- Most development time
- Two separate codebases
- Most expensive

**Time:** 1-2 months

## 🎯 Recommended Path

1. **Deploy web app to Vercel** (do this first - 30 minutes)
2. **Add PWA support** (1-2 days) - makes it installable on phones
3. **Submit PWA to app stores** (optional, but works)
4. **Consider React Native later** if PWA isn't enough

## ✅ Pre-Deployment Checklist

- [ ] All environment variables set
- [ ] Database migrations ready
- [ ] No hardcoded localhost URLs
- [ ] Test signup/login flow
- [ ] Test barcode scanning (if possible)
- [ ] Check all pages load correctly
- [ ] Verify Supabase connection works

## 🔧 Post-Deployment

1. **Test the live site:**
   - Sign up a test account
   - Create an item
   - Test scanning (if possible)
   - Check all features work

2. **Set up custom domain** (optional):
   - In Vercel → Settings → Domains
   - Add your domain
   - Update DNS records

3. **Monitor:**
   - Check Vercel logs for errors
   - Monitor Supabase usage
   - Set up error tracking (optional)

## 🆘 Troubleshooting

**Build fails:**
- Check environment variables are set
- Check Node version (Vercel auto-detects)
- Check build logs in Vercel dashboard

**Database connection fails:**
- Verify DATABASE_URL is correct
- Check Supabase project is active
- Verify IP allowlist in Supabase (if enabled)

**Auth not working:**
- Check NEXTAUTH_URL matches your domain
- Verify NEXTAUTH_SECRET is set
- Check Supabase auth settings
