# Lead Backend Setup

The website now submits leads through `POST /api/leads`.

## Supported Forms

- Homepage lead form
- Contact form
- Property details request appointment form
- Add listing form
- CTA inquiry types such as request preview, request details, schedule viewing, and book now can use the same endpoint with their own `formType`.

## Database

Supabase is the recommended free database for now because it works with server-side API routes using built-in `fetch`, so no extra runtime package is required.

1. Create a Supabase project.
2. Open the SQL editor.
3. Run `supabase/leads.sql`.
4. Add these environment variables:

```bash
SUPABASE_URL="https://YOUR_PROJECT.supabase.co"
SUPABASE_SERVICE_ROLE_KEY="YOUR_SUPABASE_SERVICE_ROLE_KEY"
SUPABASE_LEADS_TABLE="leads"
```

The service role key must stay server-side only. Do not expose it with `NEXT_PUBLIC_`.

If Supabase is not configured, local preview submissions are queued to `data/leads.local.jsonl`. That file is ignored by git and is only a development safety fallback.

## WhatsApp Notifications

The API sends a WhatsApp text notification when these variables are configured:

```bash
WHATSAPP_CLOUD_API_TOKEN="YOUR_WHATSAPP_CLOUD_API_TOKEN"
WHATSAPP_PHONE_NUMBER_ID="YOUR_WHATSAPP_PHONE_NUMBER_ID"
BUSINESS_OWNER_WHATSAPP_NUMBER="8801978815850"
WHATSAPP_GRAPH_API_VERSION="v21.0"
```

If Meta requires a message template for your account or recipient, create an approved template in WhatsApp Manager and adapt `sendWhatsAppNotification` in `app/api/leads/route.ts` to use that template payload.

## Email Notifications

Email notifications use Resend via HTTP API:

```bash
RESEND_API_KEY="YOUR_RESEND_API_KEY"
LEAD_EMAIL_FROM="Zarin Leads <leads@yourdomain.com>"
LEAD_EMAIL_TO="owner@example.com"
```

`LEAD_EMAIL_TO` can contain multiple comma-separated addresses.

## Future Admin Dashboard

`GET /api/leads` is prepared for a dashboard, but it requires:

```bash
LEADS_ADMIN_TOKEN="CHANGE_THIS_LONG_RANDOM_TOKEN"
```

Requests must include the token in the `x-leads-admin-token` header. This protects customer names, phone numbers, emails, and messages from being exposed on the public dashboard route before proper authentication is added.
