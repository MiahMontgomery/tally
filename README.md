# Tally

Professional warehouse scanning and inventory management for small businesses.

## Supabase Setup (5 minutes)

Tally requires Supabase for authentication and database. Follow these steps:

1. **Create a Supabase project:**
   - Go to https://supabase.com
   - Sign up or log in
   - Click "New Project"
   - Choose a name and database password
   - Select a region close to you
   - Wait for project to be created (2-3 minutes)

2. **Get your credentials:**
   - Go to Settings → API
   - Copy your "Project URL" (this is `NEXT_PUBLIC_SUPABASE_URL`)
   - Copy your "anon public" key (this is `NEXT_PUBLIC_SUPABASE_ANON_KEY`)
   - Go to Settings → Database
   - Copy your "Connection string" under "Connection pooling" (this is `DATABASE_URL`)

3. **Update your `.env` file:**
   ```bash
   NEXT_PUBLIC_SUPABASE_URL="https://your-project.supabase.co"
   NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key-here"
   DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.your-project.supabase.co:5432/postgres?pgbouncer=true"
   NEXTAUTH_SECRET="$(openssl rand -base64 32)"
   NEXTAUTH_URL="http://localhost:3000"
   ```

4. **Run database migrations:**
   ```bash
   npx prisma migrate dev --name init
   ```

5. **Restart your development server:**
   ```bash
   npm run dev
   ```

6. **Sign up:**
   - Go to http://localhost:3000/signup
   - Create your organization and account
   - Start using Tally!

## Features

- **Barcode Scanning**: Generate and scan barcodes. We can provide you with a compatible scanner.
- **Inventory Tracking**: Track items, quantities, and locations
- **Expiry Management**: Track lot codes and expiration dates
- **Inbound/Outbound**: Log what comes in and what goes out
- **Returns/RGA**: Track returns and ensure credits are processed
- **Activity Log**: Complete audit trail of all operations

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS + ShadCN UI
- Prisma ORM
- PostgreSQL (Supabase)
- Supabase Auth
- Deployed on Vercel

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Set up Supabase (see above)

3. Run migrations:
```bash
npx prisma migrate dev
```

4. Start development server:
```bash
npm run dev
```

5. Open http://localhost:3000

## Project Structure

```
/app
  /api          # API routes
  /app          # Authenticated app pages
  /login        # Public login page
  /signup       # Public signup page
  /pricing      # Public pricing page
/components    # React components
/lib           # Utilities and configurations
/prisma        # Database schema
```

## Deployment

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `DATABASE_URL`
   - `NEXTAUTH_SECRET`
   - `NEXTAUTH_URL` (your production URL)
4. Deploy

## License

Private - All rights reserved
