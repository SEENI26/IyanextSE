import nodemailer from 'nodemailer';
import { config, mailEnabled } from '../config.js';

let transport = null;

function getTransport() {
  if (!transport) {
    transport = nodemailer.createTransport({
      host: config.mail.host,
      port: config.mail.port,
      secure: config.mail.port === 465,
      auth: config.mail.user ? { user: config.mail.user, pass: config.mail.pass } : undefined,
    });
  }
  return transport;
}

// Emails the team when SMTP is configured. Returns false when it is not, so the caller can log that.
export async function notifyTeam(record) {
  if (!mailEnabled) return false;
  const lines = [
    `Name: ${record.name}`,
    `Email: ${record.email}`,
    `Company: ${record.company || '-'}`,
    `Country: ${record.country || '-'}`,
    `Service: ${record.service}`,
    ...(record.phone ? [`Phone: ${record.phone}`] : []),
    ...(record.budget ? [`Budget: ${record.budget}`] : []),
    `Agreed to be contacted: ${record.consent ? 'yes' : 'no'}`,
    '',
    record.description,
    '',
    `Reference: ${record.id}`,
  ];
  await getTransport().sendMail({
    from: config.mail.from,
    to: config.mail.to,
    replyTo: record.email,
    subject: `New enquiry: ${record.service} (${record.name})`,
    text: lines.join('\n'),
  });
  return true;
}

// Emails the team about an enquiry collected by Nex, the chat assistant.
export async function notifyLead(lead) {
  if (!mailEnabled) return false;
  const lines = [
    `Name: ${lead.customer_name}`,
    `Business: ${lead.business_name || '-'}`,
    `Mobile: ${lead.phone}`,
    `Email: ${lead.email || '-'}`,
    `Service: ${lead.service_type || '-'}`,
    `Preferred contact: ${lead.preferred_contact}`,
    `Agreed to be contacted: ${lead.consent ? 'yes' : 'no'}`,
    '',
    lead.project_description || '(no description)',
    '',
    `Chat session: ${lead.session_id || '-'}`,
    `Reference: ${lead.id}`,
  ];
  await getTransport().sendMail({
    from: config.mail.from,
    to: config.mail.to,
    ...(lead.email ? { replyTo: lead.email } : {}),
    subject: `New chat enquiry: ${lead.service_type || 'General'} (${lead.customer_name})`,
    text: lines.join('\n'),
  });
  return true;
}
