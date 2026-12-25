// Real client quotes only. The testimonial section is not drawn at all while this list is empty.
// To add one, get the words and the permission to publish them in writing, then add:
//   { quote: 'Exactly what the client said.', name: 'Full name', role: 'Job title', org: 'School or business', permission: true }
// An entry without `permission: true` is ignored. Never paraphrase or tidy a quote.
export const TESTIMONIALS = [];
export const approved = () => TESTIMONIALS.filter((t) => t.permission === true && t.quote && t.name);
