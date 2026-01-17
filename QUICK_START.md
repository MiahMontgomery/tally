# Quick Start Guide

## 🚀 Your Tally Application is Running!

**Server URL:** http://localhost:3000

## What You'll See

### Public Pages (No login required)
- **/** - Landing page with features, pricing, FAQ
- **/pricing** - Pricing plans ($89/$179/Enterprise)
- **/login** - Login page
- **/signup** - Sign up page

### App Pages (Requires login)
- **/app** - Dashboard with overview
- **/app/items** - Manage inventory items
- **/app/scan** - Barcode scanning interface
- **/app/inbound** - Track incoming inventory
- **/app/outbound** - Track outgoing inventory
- **/app/expiry** - Expiring items tracking
- **/app/rga** - Returns and RGA management
- **/app/locations** - Warehouse locations
- **/app/activity** - Activity log
- **/app/settings** - Organization settings

## To Get Started

### 1. Set Up Database

You need a PostgreSQL database. Options:

**Option A: Supabase (Recommended - Free tier)**
1. Go to https://supabase.com
2. Create account → New Project
3. Copy the connection string
4. Update `.env`:
   ```
   DATABASE_URL="your-supabase-connection-string"
   NEXT_PUBLIC_SUPABASE_URL="https://your-project.supabase.co"
   NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key"
   NEXTAUTH_SECRET="generate-with: openssl rand -base64 32"
   NEXTAUTH_URL="http://localhost:3000"
   ```

**Option B: Neon (Free tier)**
1. Go to https://neon.tech
2. Create database
3. Copy connection string
4. Update `.env` with DATABASE_URL

### 2. Run Migrations

```bash
npx prisma migrate dev --name init
```

### 3. Sign Up

1. Go to http://localhost:3000/signup
2. Enter:
   - Organization name
   - Your name
   - Email
   - Password (min 8 characters)
3. Click "Sign up"

This will:
- Create your organization
- Create your admin user
- Set up default settings

### 4. Start Using Tally

After signup, you'll be redirected to `/app` where you can:
- Add items (with barcode generation)
- Print barcode labels
- Scan barcodes
- Track inbound/outbound
- Manage locations
- View activity logs

## Features Ready to Use

✅ **Barcode Generation** - Items get TLY-000000123 format barcodes
✅ **Label Printing** - Print barcode labels from item pages
✅ **Scanning** - Use a barcode scanner on /app/scan (we can provide you with one)
✅ **Inventory Tracking** - Full CRUD for items
✅ **Movement Tracking** - All actions logged
✅ **Activity Log** - Complete audit trail with CSV export
✅ **Dashboard** - Overview of operations

## Next Steps

1. **Add Items**: Go to /app/items → "Add Item"
2. **Generate Barcodes**: Items can auto-generate or use custom barcodes
3. **Print Labels**: Click "Print Label" on any item with a barcode
4. **Scan Items**: Go to /app/scan and scan a barcode
5. **Track Movements**: All scans create movements logged in activity

## Troubleshooting

**Database connection errors?**
- Make sure DATABASE_URL is set in `.env`
- Run `npx prisma generate` after schema changes

**Auth not working?**
- Check Supabase env vars are set
- Make sure you've run migrations

**Can't see data?**
- Sign up first to create your organization
- Add items through the UI

## Architecture

- **Frontend**: Next.js 16 (App Router) + TypeScript + Tailwind + ShadCN
- **Backend**: Next.js API routes
- **Database**: PostgreSQL (Supabase/Neon)
- **Auth**: Supabase Auth
- **ORM**: Prisma

All ready for production deployment on Vercel!
