import { emailEnquiry } from './emailjs.js';

// Client for Nex's chat API (server/src/routes/chat.js). Errors carry a message that is safe to show.

async function post(path, data) {
  let response;
  try {
    response = await fetch(`/api/chat/${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
  } catch (err) {
    throw Object.assign(new Error("I couldn't reach the server. Please check your connection and try again."), { network: true });
  }
  let body = null;
  try {
    body = await response.json();
  } catch (err) {
    body = null;
  }
  if (response.ok && body && body.ok) return body;
  const error = new Error((body && body.message) || 'Something went wrong on our side. Please try again.');
  error.status = response.status;
  if (body && body.code) error.code = body.code;
  if (body && body.fields) error.fields = body.fields;
  throw error;
}

export const startChat = (visitorId) => post('session', { visitorId });
export const sendChatMessage = (sessionId, message, lang) => post('message', { sessionId, message, lang });
export const sendChatLead = async (lead) => {
  const body = await post('lead', lead);
  emailEnquiry({ ...lead, page: 'Nex chat' }, body.id);
  return body;
};
export const sendChatFeedback = (sessionId, messageId, rating) => post('feedback', { sessionId, messageId, rating });
