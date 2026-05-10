export type LeadSubmitPayload = {
  formType: string;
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

export type LeadSubmitResponse = {
  ok: boolean;
  leadId?: string;
  message?: string;
  errors?: Record<string, string>;
};

export function getLeadSourcePage() {
  if (typeof window === 'undefined') return '';
  return `${window.location.pathname}${window.location.search}${window.location.hash}`;
}

export async function submitLead(payload: LeadSubmitPayload) {
  const response = await fetch('/api/leads', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      ...payload,
      sourcePage: payload.sourcePage ?? getLeadSourcePage(),
    }),
  });

  const data = (await response.json().catch(() => ({
    ok: false,
    message: 'The server returned an unreadable response.',
  }))) as LeadSubmitResponse;

  if (!response.ok || !data.ok) {
    const error = new Error(data.message || 'Unable to submit the form. Please try again.');
    (error as Error & { fieldErrors?: Record<string, string> }).fieldErrors = data.errors;
    throw error;
  }

  return data;
}
