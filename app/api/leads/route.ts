import { NextRequest, NextResponse } from 'next/server';
import { randomUUID } from 'node:crypto';
import { appendFile, mkdir, readFile } from 'node:fs/promises';
import path from 'node:path';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type LeadPayload = {
  formType?: string;
  name?: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  email?: string;
  message?: string;
  propertyTitle?: string;
  propertyId?: string;
  selectedDate?: string;
  selectedTime?: string;
  sourcePage?: string;
  fields?: Record<string, unknown>;
};

type LeadRecord = {
  id: string;
  form_type: string;
  name: string;
  phone: string | null;
  email: string | null;
  message: string | null;
  property_title: string | null;
  property_id: string | null;
  selected_date: string | null;
  selected_time: string | null;
  source_page: string | null;
  lead_status: 'new';
  payload: Record<string, unknown>;
  created_at: string;
};

type IntegrationResult = {
  provider: string;
  status: 'sent' | 'saved' | 'skipped' | 'failed';
  reason?: string;
};

const FORM_LABELS: Record<string, string> = {
  contact: 'Contact Form',
  homepage_lead: 'Homepage Lead',
  lead_collection: 'Lead Collection',
  request_appointment: 'Request Appointment',
  schedule_viewing: 'Schedule Viewing',
  book_now: 'Book Now',
  request_preview: 'Request Preview',
  request_details: 'Request Details',
  add_listing: 'Add Listing',
  general_inquiry: 'General Inquiry',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DEFAULT_BUSINESS_OWNER_WHATSAPP_NUMBER = '8801978815850';

function cleanText(value: unknown, maxLength = 2000) {
  if (typeof value !== 'string') return '';
  return value.replace(/\s+/g, ' ').trim().slice(0, maxLength);
}

function cleanPhone(value: unknown) {
  return cleanText(value, 80);
}

function cleanWhatsAppRecipient(value: unknown) {
  const digits = cleanText(value, 80).replace(/\D/g, '');
  if (digits.startsWith('00')) return digits.slice(2);
  return digits;
}

function cleanFormType(value: unknown) {
  const cleaned = cleanText(value, 80).toLowerCase().replace(/[^a-z0-9_-]/g, '_');
  return cleaned || 'general_inquiry';
}

function cleanJsonValue(value: unknown, depth = 0): unknown {
  if (depth > 4) return null;
  if (value === null || value === undefined) return null;
  if (typeof value === 'string') return cleanText(value, 4000);
  if (typeof value === 'number' || typeof value === 'boolean') return value;
  if (Array.isArray(value)) return value.slice(0, 50).map((item) => cleanJsonValue(item, depth + 1));

  if (typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>)
        .slice(0, 80)
        .map(([key, item]) => [cleanText(key, 80), cleanJsonValue(item, depth + 1)])
        .filter(([key]) => Boolean(key))
    );
  }

  return null;
}

function cleanFields(value: unknown): Record<string, unknown> {
  const cleaned = cleanJsonValue(value);
  return cleaned && typeof cleaned === 'object' && !Array.isArray(cleaned)
    ? (cleaned as Record<string, unknown>)
    : {};
}

function buildLead(payload: LeadPayload) {
  const formType = cleanFormType(payload.formType);
  const firstName = cleanText(payload.firstName, 120);
  const lastName = cleanText(payload.lastName, 120);
  const name = cleanText(payload.name, 180) || [firstName, lastName].filter(Boolean).join(' ');
  const phone = cleanPhone(payload.phone);
  const email = cleanText(payload.email, 220).toLowerCase();
  const message = cleanText(payload.message, 4000);
  const fields = cleanFields(payload.fields);
  const propertyTitle = cleanText(payload.propertyTitle, 240) || cleanText(fields.title, 240);
  const propertyId = cleanText(payload.propertyId, 120) || cleanText(fields.propertyId, 120);
  const selectedDate = cleanText(payload.selectedDate, 40);
  const selectedTime = cleanText(payload.selectedTime, 80);

  const errors: Record<string, string> = {};

  if (!name) errors.name = 'Full name is required.';

  const requiresEmail = formType === 'contact' || formType === 'add_listing';
  const requiresPhone = [
    'contact',
    'homepage_lead',
    'lead_collection',
    'request_appointment',
    'schedule_viewing',
    'book_now',
    'request_preview',
    'request_details',
    'add_listing',
    'general_inquiry',
  ].includes(formType);

  if (requiresPhone && !phone) errors.phone = 'Phone number is required.';
  if (requiresEmail && !email) errors.email = 'Email address is required.';
  if (email && !EMAIL_PATTERN.test(email)) errors.email = 'Enter a valid email address.';

  if (formType === 'contact' && !message) errors.message = 'Message is required.';
  if (formType === 'request_appointment' || formType === 'schedule_viewing' || formType === 'book_now') {
    if (!selectedDate) errors.selectedDate = 'Appointment date is required.';
    if (!selectedTime) errors.selectedTime = 'Appointment time is required.';
  }

  if (formType === 'add_listing') {
    if (!propertyTitle) errors.propertyTitle = 'Property title is required.';
    for (const [field, label] of [
      ['category', 'Category'],
      ['propertyType', 'Property type'],
      ['location', 'Location'],
      ['price', 'Price'],
      ['size', 'Property size'],
      ['description', 'Description'],
    ] as const) {
      if (!cleanText(fields[field], 2000)) errors[field] = `${label} is required.`;
    }
  }

  const now = new Date().toISOString();
  const lead: LeadRecord = {
    id: randomUUID(),
    form_type: formType,
    name,
    phone: phone || null,
    email: email || null,
    message: message || null,
    property_title: propertyTitle || null,
    property_id: propertyId || null,
    selected_date: selectedDate || null,
    selected_time: selectedTime || null,
    source_page: cleanText(payload.sourcePage, 500) || null,
    lead_status: 'new',
    payload: fields,
    created_at: now,
  };

  return { lead, errors };
}

function env(name: string) {
  return cleanText(process.env[name], 2000);
}

function getSupabaseConfig() {
  const url = env('SUPABASE_URL').replace(/\/$/, '');
  const serviceKey = env('SUPABASE_SERVICE_ROLE_KEY');
  const table = env('SUPABASE_LEADS_TABLE') || 'leads';

  if (!url || !serviceKey) return null;
  return { url, serviceKey, table };
}

async function saveLeadToSupabase(lead: LeadRecord): Promise<IntegrationResult> {
  const config = getSupabaseConfig();
  if (!config) {
    return saveLeadLocally(lead, 'Supabase credentials are not configured.');
  }

  const response = await fetch(`${config.url}/rest/v1/${encodeURIComponent(config.table)}`, {
    method: 'POST',
    headers: {
      apikey: config.serviceKey,
      Authorization: `Bearer ${config.serviceKey}`,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    },
    body: JSON.stringify(lead),
  });

  if (!response.ok) {
    const details = await response.text();
    const fallback = await saveLeadLocally(lead, `Supabase save failed: ${details || response.statusText}`);
    return {
      ...fallback,
      reason: `${fallback.reason} Lead was queued locally after a Supabase error.`,
    };
  }

  return { provider: 'supabase', status: 'saved' };
}

async function saveLeadLocally(lead: LeadRecord, reason?: string): Promise<IntegrationResult> {
  const dataDir = path.join(process.cwd(), 'data');
  await mkdir(dataDir, { recursive: true });
  await appendFile(path.join(dataDir, 'leads.local.jsonl'), `${JSON.stringify(lead)}\n`, 'utf8');
  return { provider: 'local-jsonl', status: 'saved', reason };
}

function formatLeadText(lead: LeadRecord) {
  const label = FORM_LABELS[lead.form_type] ?? lead.form_type;
  const lines = [
    'New Zarin lead notification',
    `Form type: ${label}`,
    `Customer: ${lead.name}`,
    lead.phone ? `Phone: ${lead.phone}` : '',
    lead.email ? `Email: ${lead.email}` : '',
    lead.property_title ? `Property: ${lead.property_title}` : '',
    lead.property_id ? `Property ID: ${lead.property_id}` : '',
    lead.selected_date || lead.selected_time
      ? `Selected date/time: ${[lead.selected_date, lead.selected_time].filter(Boolean).join(' at ')}`
      : '',
    lead.message ? `Message: ${lead.message}` : '',
    lead.source_page ? `Source page: ${lead.source_page}` : '',
    `Submitted: ${lead.created_at}`,
  ];

  return lines.filter(Boolean).join('\n');
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

async function sendWhatsAppNotification(lead: LeadRecord): Promise<IntegrationResult> {
  const token = env('WHATSAPP_CLOUD_API_TOKEN');
  const phoneNumberId = env('WHATSAPP_PHONE_NUMBER_ID');
  const ownerNumber =
    cleanWhatsAppRecipient(env('BUSINESS_OWNER_WHATSAPP_NUMBER')) || DEFAULT_BUSINESS_OWNER_WHATSAPP_NUMBER;
  const apiVersion = env('WHATSAPP_GRAPH_API_VERSION') || 'v21.0';

  if (!token || !phoneNumberId || !ownerNumber) {
    return { provider: 'whatsapp', status: 'skipped', reason: 'WhatsApp environment variables are not configured.' };
  }

  const body = formatLeadText(lead).slice(0, 3900);
  const response = await fetch(`https://graph.facebook.com/${apiVersion}/${phoneNumberId}/messages`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      recipient_type: 'individual',
      to: ownerNumber,
      type: 'text',
      text: {
        preview_url: false,
        body,
      },
    }),
  });

  if (!response.ok) {
    const details = await response.text();
    return { provider: 'whatsapp', status: 'failed', reason: details || response.statusText };
  }

  return { provider: 'whatsapp', status: 'sent' };
}

async function sendEmailNotification(lead: LeadRecord): Promise<IntegrationResult> {
  const apiKey = env('RESEND_API_KEY');
  const from = env('LEAD_EMAIL_FROM');
  const to = env('LEAD_EMAIL_TO')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

  if (!apiKey || !from || to.length === 0) {
    return { provider: 'email', status: 'skipped', reason: 'Email environment variables are not configured.' };
  }

  const text = formatLeadText(lead);
  const html = `<pre style="font-family:Inter,Arial,sans-serif;white-space:pre-wrap;line-height:1.6;color:#0f172a">${escapeHtml(text)}</pre>`;
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to,
      subject: `New Zarin lead: ${FORM_LABELS[lead.form_type] ?? lead.form_type}`,
      text,
      html,
    }),
  });

  if (!response.ok) {
    const details = await response.text();
    return { provider: 'email', status: 'failed', reason: details || response.statusText };
  }

  return { provider: 'email', status: 'sent' };
}

async function notifyOwner(lead: LeadRecord) {
  const results = await Promise.allSettled([
    sendWhatsAppNotification(lead),
    sendEmailNotification(lead),
  ]);

  return results.map<IntegrationResult>((result, index) => {
    if (result.status === 'fulfilled') return result.value;
    return {
      provider: index === 0 ? 'whatsapp' : 'email',
      status: 'failed',
      reason: result.reason instanceof Error ? result.reason.message : 'Notification failed.',
    };
  });
}

export async function POST(request: NextRequest) {
  try {
    const payload = (await request.json()) as LeadPayload;
    const { lead, errors } = buildLead(payload);

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          message: 'Please check the form and try again.',
          errors,
        },
        { status: 400 }
      );
    }

    const storage = await saveLeadToSupabase(lead);
    const notifications = await notifyOwner(lead);

    return NextResponse.json({
      ok: true,
      leadId: lead.id,
      storage,
      notifications,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to process the lead.';
    return NextResponse.json({ ok: false, message }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  const adminToken = env('LEADS_ADMIN_TOKEN');
  const requestToken = request.headers.get('x-leads-admin-token') ?? '';

  if (!adminToken || requestToken !== adminToken) {
    return NextResponse.json({ ok: false, message: 'Unauthorized.' }, { status: 401 });
  }

  const config = getSupabaseConfig();
  if (config) {
    const response = await fetch(
      `${config.url}/rest/v1/${encodeURIComponent(config.table)}?select=*&order=created_at.desc&limit=50`,
      {
        headers: {
          apikey: config.serviceKey,
          Authorization: `Bearer ${config.serviceKey}`,
        },
      }
    );

    if (!response.ok) {
      return NextResponse.json({ ok: false, message: await response.text() }, { status: 500 });
    }

    return NextResponse.json({ ok: true, leads: await response.json() });
  }

  try {
    const file = await readFile(path.join(process.cwd(), 'data', 'leads.local.jsonl'), 'utf8');
    const leads = file
      .split('\n')
      .filter(Boolean)
      .map((line) => JSON.parse(line) as LeadRecord)
      .reverse()
      .slice(0, 50);

    return NextResponse.json({ ok: true, leads });
  } catch {
    return NextResponse.json({ ok: true, leads: [] });
  }
}
