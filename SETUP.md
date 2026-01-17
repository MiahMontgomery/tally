# Quick Setup Guide

## Get Tally Running in 5 Minutes

### Option 1: Use a Cloud Database (Easiest)

1. **Get a free PostgreSQL database:**
   - Go to [Neon](https://neon.tech) or [Supabase](https://supabase.com)
   - Create a free account and database
   - Copy the connection string

2. **Update your `.env` file:**
   ```bash
   DATABASE_URL="postgresql://user:password@host:5432/dbname?sslmode=require"
   NEXTAUTH_SECRET="$(openssl rand -base64 32)"
   NEXTAUTH_URL="http://localhost:3000"
   ```

3. **Run migrations:**
   ```bash
   npx prisma migrate dev --name init
   ```

4. **Seed the database:**
   ```bash
   npm run db:seed
   ```

5. **Start the server:**
   ```bash
   npm run dev
   ```

6. **Login:**
   - Go to http://localhost:3000/login
   - Email: `admin@tally.com`
   - Password: `admin123`

### Option 2: Local PostgreSQL

1. **Install PostgreSQL** (if not installed):
   ```bash
   # macOS
   brew install postgresql
   brew services start postgresql
   
   # Create database
   createdb tally
   ```

2. **Update `.env`:**
   ```bash
   DATABASE_URL="postgresql://yourusername@localhost:5432/tally"
   NEXTAUTH_SECRET="$(openssl rand -base64 32)"
   NEXTAUTH_URL="http://localhost:3000"
   ```

3. **Run migrations and seed:**
   ```bash
   npx prisma migrate dev --name init
   npm run db:seed
   ```

4. **Start the server:**
   ```bash
   npm run dev
   ```

## What You'll See After Login

1. **Overview Dashboard** - Stats and recent activity
2. **Inventory** - Add, edit, delete items
3. **Locations** - Manage warehouse locations
4. **Activity Log** - Complete audit trail

Everything is fully functional - you can create items, assign locations, update quantities, and everything is logged in the activity log.
