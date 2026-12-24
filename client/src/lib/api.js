import { emailEnquiry } from './emailjs.js';

// Thin client for the IYANEXT API.

export async function sendEnquiry(data) {
  let response;
  try {
    response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
  } catch (err) {
    throw new Error('We could not reach the server. Check your connection and try again.');
  }

  let body = null;
  try {
    body = await response.json();
  } catch (err) {
    body = null;
  }

  if (response.ok && body && body.ok) {
    emailEnquiry(data, body.id);
    return body;
  }

  const error = new Error((body && body.message) || 'Something went wrong on our side. Please try again, or email hello@iyanext.com.');
  // Field-level problems come back keyed by form field name.
  if (response.status === 422 && body && body.fields) error.fields = body.fields;
  throw error;
}
