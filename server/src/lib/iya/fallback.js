// Used only when the AI service cannot answer (no API key, outage, refusal). It is honest about
// that, covers the main topics from Nex's knowledge base, and always leaves a way to reach the team.

const TOPICS = [
  {
    intent: 'pricing',
    match: /price|cost|rate|charge|quote|quotation|budget|evvalavu|எவ்வளவு|விலை|கட்டணம்/i,
    en: 'Our pricing depends on the features, number of users and platforms you need, so we quote per project. Share your requirement in the form below and the team will send a quotation.',
    ta: 'விலை நீங்கள் கேட்கும் வசதிகள், பயனர்களின் எண்ணிக்கை, platform ஆகியவற்றைப் பொறுத்தது. கீழே உள்ள படிவத்தில் உங்கள் தேவையைப் பகிருங்கள், குழு quotation அனுப்பும்.',
  },
  {
    intent: 'billing',
    match: /bill|invoice|gst|pos|barcode|inventory|stock|பில்|சரக்கு/i,
    en: 'We build billing software for grocery stores, supermarkets, medical shops, textile and electronics stores, restaurants and wholesale businesses. Options include online or offline billing, GST billing, inventory, barcode and thermal printer support, and reports.',
    ta: 'மளிகை கடை, சூப்பர் மார்க்கெட், மருந்தகம், ஜவுளி, எலக்ட்ரானிக்ஸ் கடை, உணவகம், மொத்த வியாபாரம் ஆகியவற்றுக்கு Billing Software உருவாக்குகிறோம். Online அல்லது Offline billing, GST billing, inventory, barcode மற்றும் thermal printer வசதிகள் உண்டு.',
  },
  {
    intent: 'custom_software',
    match: /custom|erp|crm|school|hotel|management|software|மென்பொருள்/i,
    en: 'We build custom software around your workflow: business management, ERP, inventory, hotel and school management, CRM, accounting and business automation.',
    ta: 'உங்கள் வேலை முறைக்கு ஏற்ப Custom Software உருவாக்குகிறோம்: ERP, inventory, hotel மற்றும் school management, CRM, accounting, business automation.',
  },
  {
    intent: 'website',
    match: /web ?site|e-?commerce|online store|portfolio|landing|இணையதள|வெப்சைட்/i,
    en: 'We build business, corporate, e-commerce, portfolio, restaurant, hotel booking and educational websites, and custom web applications.',
    ta: 'Business, corporate, e-commerce, portfolio, restaurant, hotel booking, educational websites மற்றும் custom web applications உருவாக்குகிறோம்.',
  },
  {
    intent: 'mobile_app',
    match: /\bapp\b|apps|android|ios|iphone|mobile|ஆப்|மொபைல்/i,
    en: 'We build Android and iOS apps: business apps, customer apps, e-commerce and service booking apps.',
    ta: 'Android மற்றும் iOS apps உருவாக்குகிறோம்: business apps, customer apps, e-commerce மற்றும் service booking apps.',
  },
];

const T = {
  en: {
    notice: "My AI answers aren't available right now, but I can still help with the basics.",
    services: 'IYANEXT builds billing software, custom software, websites, mobile apps and business automation.',
    next: 'Would you like a free consultation or quotation? You can also reach the team directly.',
    contact: 'You can reach the IYANEXT team on +91 9790380280 or +91 7540055280, by email at hello@iyanext.com, or on WhatsApp.',
    quick: ['Get a Free Consultation', 'Contact Our Team', 'Explore Our Services'],
  },
  ta: {
    notice: 'இப்போது என் AI பதில்கள் கிடைக்கவில்லை, ஆனாலும் அடிப்படை தகவல்களில் உதவ முடியும்.',
    services: 'IYANEXT billing software, custom software, websites, mobile apps மற்றும் business automation உருவாக்குகிறது.',
    next: 'இலவச ஆலோசனை அல்லது quotation வேண்டுமா? குழுவை நேரடியாகவும் தொடர்பு கொள்ளலாம்.',
    contact: 'IYANEXT குழுவை +91 9790380280 அல்லது +91 7540055280, hello@iyanext.com, அல்லது WhatsApp மூலம் தொடர்பு கொள்ளலாம்.',
    quick: ['இலவச ஆலோசனை', 'குழுவை தொடர்பு கொள்ள', 'சேவைகளைப் பார்க்க'],
  },
};

const TAMIL = /[\u0B80-\u0BFF]/;
const TANGLISH = /\b(enakku|venum|vendum|irukka|irukku|epdi|eppadi|evvalavu|kadai|sollunga|panna|pannunga|unga|naan)\b/i;

export function fallbackReply(message, { lang } = {}) {
  const l = lang === 'ta' || TAMIL.test(message) || TANGLISH.test(message) ? 'ta' : 'en';
  const t = T[l];
  const wantsContact = /contact|call|phone|whatsapp|email|talk|human|team|callback|தொடர்பு|அழை/i.test(message);
  const wantsLead = /consult|quote|quotation|demo|callback|proceed|start|interested|ஆலோசனை/i.test(message);
  const topic = TOPICS.find((x) => x.match.test(message));

  const parts = [t.notice];
  if (wantsContact) parts.push(t.contact);
  else if (topic) parts.push(topic[l]);
  else parts.push(t.services);
  if (!wantsContact) parts.push(t.next);

  return {
    reply: parts.join('\n\n'),
    language: l,
    intent: wantsContact ? 'contact' : topic?.intent || 'other',
    quickReplies: t.quick,
    showLeadForm: wantsLead || topic?.intent === 'pricing',
    showContact: true,
    leadHint: { service: '', description: '', name: '', business: '', phone: '', email: '' },
    fallback: true,
  };
}
