// Emails the team about an enquiry through EmailJS, using the "Contact Us" template.
// These three values are public by design. Never put the EmailJS private key in the client.
const ENDPOINT = 'https://api.emailjs.com/api/v1.0/email/send';
const PUBLIC_KEY = 'yzdgS1j8kxDjBUu_F';
const SERVICE_ID = 'service_ftelcqc';
const TEMPLATE_ID = 'template_0l3mynd';

// The names on the left are the {{placeholders}} in the template. It has no slot for the phone
// number, preferred contact, page or reference, so those go under the description.
export function templateParams(enquiry, id) {
  const service = enquiry.service || 'General';
  const extra = [
    enquiry.phone && `Phone: ${enquiry.phone}`,
    enquiry.preferredContact && `Preferred contact: ${enquiry.preferredContact}`,
    enquiry.page && `Sent from: ${enquiry.page}`,
    `Reference: ${id}`,
  ].filter(Boolean);
  return {
    title: `${service} (${enquiry.name})`,
    name: enquiry.name,
    fullName: enquiry.name,
    email: enquiry.email || '',
    company: enquiry.company || enquiry.business || '-',
    country: enquiry.country || '-',
    service,
    description: `${enquiry.description || '(no description)'}\n\n${extra.join('\n')}`,
  };
}

// Call only after our server has stored the enquiry. It never throws, so an email problem does
// not show the visitor an error. Spam caught by the hidden field has no id and is not emailed.
export async function emailEnquiry(enquiry, id) {
  if (!id) return false;
  try {
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service_id: SERVICE_ID,
        template_id: TEMPLATE_ID,
        user_id: PUBLIC_KEY,
        template_params: templateParams(enquiry, id),
      }),
      keepalive: true,
    });
    if (!response.ok) throw new Error(`${response.status} ${await response.text()}`);
    return true;
  } catch (err) {
    console.warn(`[enquiry] ${id} was saved but the email failed: ${err.message}`);
    return false;
  }
}
