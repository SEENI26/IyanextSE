// Rules for a contact enquiry. They mirror the checks in the contact form,
// and the error keys match the form's field names so messages land on the right input.

// phone and budget are no longer on the form; they stay optional so older pages still send cleanly.
const LIMITS = { name: 120, email: 200, phone: 40, company: 160, country: 80, service: 80, budget: 80, description: 5000, page: 120 };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function clean(value, max) {
  if (typeof value !== 'string') return '';
  // Strip control characters, then trim and cap the length.
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max);
}

export function validateEnquiry(body) {
  const input = body && typeof body === 'object' ? body : {};
  const data = {};
  for (const key of Object.keys(LIMITS)) data[key] = clean(input[key], LIMITS[key]);
  // The visitor must tick "I agree to be contacted about this enquiry".
  data.consent = input.consent === true;
  const honeypot = clean(input.website, 200);

  const fields = {};
  if (data.name.length < 2) fields.name = 'Please enter your full name.';
  if (!EMAIL.test(data.email)) fields.email = 'Please enter a valid email address.';
  const digits = data.phone.replace(/\D/g, '');
  if (data.phone && (digits.length < 7 || digits.length > 15)) fields.phone = 'Please check this phone number.';
  if (data.country.length < 2) fields.country = 'Please enter your country.';
  if (!data.service) fields.service = 'Please choose a service.';
  if (data.description.length < 10) fields.desc = 'Please describe the project in a sentence or two.';
  if (!data.consent) fields.consent = 'Please tick this box so we can reply to you.';

  return { data, fields, valid: Object.keys(fields).length === 0, isBot: honeypot.length > 0 };
}

// Rules for an enquiry sent from Nex's in-chat form. Mobile number is required (Indian 10-digit
// numbers, or an international number with a country code); email is optional but must be valid.
const LEAD_LIMITS = { name: 120, business: 160, phone: 20, email: 200, service: 80, description: 2000, preferredContact: 20 };
const CONTACT_METHODS = ['phone', 'whatsapp', 'email'];

export function validateLead(body) {
  const input = body && typeof body === 'object' ? body : {};
  const data = {};
  for (const key of Object.keys(LEAD_LIMITS)) data[key] = clean(input[key], LEAD_LIMITS[key]);
  data.consent = input.consent === true;
  const honeypot = clean(input.website, 200);

  const fields = {};
  if (data.name.length < 2) fields.name = 'Please enter your name.';
  const digits = data.phone.replace(/[\s()-]/g, '');
  const indian = /^(?:\+?91|0)?[6-9]\d{9}$/.test(digits);
  const international = /^\+[1-9]\d{7,14}$/.test(digits);
  if (!indian && !international) fields.phone = 'Please enter a valid mobile number.';
  if (data.email && !EMAIL.test(data.email)) fields.email = 'Please enter a valid email address.';
  if (!CONTACT_METHODS.includes(data.preferredContact)) data.preferredContact = 'phone';
  if (data.preferredContact === 'email' && !data.email) fields.email = 'Please add an email address so we can reply by email.';
  if (!data.consent) fields.consent = 'Please tick this box so the team can contact you.';

  return { data, fields, valid: Object.keys(fields).length === 0, isBot: honeypot.length > 0 };
}
