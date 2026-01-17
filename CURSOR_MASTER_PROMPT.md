# Tally - Master Prompt for Cursor

## What Tally Is (Business Definition)

**Tally is a warehouse loss-prevention and visibility system for small businesses.**

It is NOT:
- An inventory app
- An ERP
- A "complete warehouse solution"
- Accounting software
- An all-in-one business system

**Tally exists to show small warehouses where inventory-related money is being lost**, using:
- Barcode scanning
- Expiry tracking
- Returns (RGA) management
- Immutable activity logs

## Target Customer

- Small warehouses (5-50 employees)
- Contractors with storage
- Distributors
- Light manufacturing

**Customer psychology:**
- Practical
- Risk-averse
- Cost-sensitive
- Suspicious of "pretty software"
- Conditioned by industrial systems, not consumer apps

They trust: government forms, accounting software, insurance portals, ERP screens, compliance dashboards.

## Product Philosophy

**Design around EXCEPTIONS, not completeness.**

Tally helps customers answer:
1. What's coming in?
2. What's going out?
3. What's expiring?
4. What needs to be returned?
5. Where are we losing money?

If a feature does not help answer one of those, it does not belong.

## Core Mental Model

Tally operates on four truths:

1. **Inventory loss is mostly invisible**
2. **Small companies don't have proof**
3. **ERP systems are too heavy**
4. **Scanning is the cheapest way to create truth**

## What Customers Actually Get

**From customer's perspective:**
- "I can scan things in and out"
- "I can print labels"
- "I can see what's expiring"
- "I can see what needs to be returned"
- "I can finally tell where we're bleeding money"

**From business perspective:**
- Reduces write-offs
- Captures missed credits
- Reduces labor waste
- Creates audit-proof logs
- Delays or avoids ERP adoption

## Design & Psychology (Non-Negotiable)

- Industrial, operational, restrained
- No playful UI
- No gradients
- No bright blues
- No marketing fluff

**Color system:**
- Background: warm off-white (#F8FAFC)
- Primary text: deep slate (#0F172A)
- Structural gray: (#374151)
- Single accent ONLY:
  - Muted industrial green (#15803D) for "OK / safe"
  - OR amber (#B45309) for "attention / risk"
- Use accent only for: alerts, status, primary actions

**Typography:**
- Inter
- Clear hierarchy
- Tables over cards
- Borders over shadows

## Landing Page Purpose

The landing page must:
1. Explain what Tally does in plain language
2. Sell the outcome (stop losing inventory)
3. Allow existing customers to log in (top-right)
4. Allow prospects to book a demo or sign up

This is B2B software. It should feel credible, not flashy.

## Application Purpose

After login, customers see a dashboard that surfaces:
- inbound activity
- outbound activity
- expiring stock
- open RGAs / returns
- recent movements
- estimated money at risk or saved

No charts unless necessary.
Numbers, tables, and alerts are preferred.

## Business Model Awareness

Customers pay $89–$179/month because:
- Expired stock costs thousands
- Missed RGA credits cost thousands
- Mis-picks cost labor and reputation

Tally must clearly connect actions in the system to prevented losses.

## Build Principles

- No fake demo data in production
- No placeholder metrics
- Empty states must instruct users what to do next
- Activity logs must be immutable and trustworthy
- Build this as real operational software

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS + ShadCN UI
- Prisma ORM
- PostgreSQL (Supabase)
- Supabase Auth
- Deploy-ready for Vercel
