# Zarin Real Estate Website

Production-ready Next.js App Router website for Zarin Real Estate.

## Stack

- Next.js 15
- React 19
- Tailwind CSS 4
- Framer Motion
- Lucide React icons
- Next.js API routes for backend form handling
- Supabase-ready lead database connection
- WhatsApp Cloud API and Resend email notification adapters

## Routes

- `/`
- `/about`
- `/properties`
- `/properties/new-constructions`
- `/properties/ready-flats`
- `/properties/commercial-spaces`
- `/properties/details`
- `/services`
- `/contact`
- `/add-listing`
- `/login`
- `/dashboard`
- `/faq`
- `/blog`
- `/privacy-policy`
- `/terms-of-use`
- `/sitemap.xml`
- `/robots.txt`

## Backend

Lead forms submit to:

- `POST /api/leads`

Supported lead flows:

- Homepage lead collection
- Contact inquiries
- Property appointment requests
- Add listing submissions
- Request preview / request details / schedule viewing / book tour CTAs

The backend validates incoming data, saves leads to Supabase when configured, and sends owner notifications through WhatsApp Cloud API and Resend email when those credentials are configured. If Supabase is not configured during local preview, submissions are queued to `data/leads.local.jsonl` as a development fallback.

## Database Setup

Supabase is the recommended free database option for this project.

1. Create a Supabase project.
2. Run the SQL in `supabase/leads.sql`.
3. Copy `.env.example` to `.env.local`.
4. Fill in:

```bash
SUPABASE_URL="https://YOUR_PROJECT.supabase.co"
SUPABASE_SERVICE_ROLE_KEY="YOUR_SUPABASE_SERVICE_ROLE_KEY"
SUPABASE_LEADS_TABLE="leads"
```

Full setup notes are in `docs/leads-backend-setup.md`.

## Notifications

WhatsApp owner alerts use:

```bash
WHATSAPP_CLOUD_API_TOKEN="YOUR_WHATSAPP_CLOUD_API_TOKEN"
WHATSAPP_PHONE_NUMBER_ID="YOUR_WHATSAPP_PHONE_NUMBER_ID"
BUSINESS_OWNER_WHATSAPP_NUMBER="8801978815850"
```

Email owner alerts use:

```bash
RESEND_API_KEY="YOUR_RESEND_API_KEY"
LEAD_EMAIL_FROM="Zarin Leads <leads@yourdomain.com>"
LEAD_EMAIL_TO="owner@example.com"
```

No secrets are included in the repository or downloadable archive.

## Run Locally

```bash
npm install
npm run dev
```

The local development server defaults to `http://localhost:3000`.

## Production Run

```bash
npm install
npm run build
npm run start
```

## Production Checks

```bash
npm run lint
npm run build
npm audit --audit-level=moderate
```
