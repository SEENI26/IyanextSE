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
