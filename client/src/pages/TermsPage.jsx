import React from 'react';
import LegalDoc from '../components/legal/LegalDoc.jsx';
import source from '../content/terms-of-service.md?raw';

// The text lives in src/content/terms-of-service.md.
export default function TermsPage() {
  return <LegalDoc source={source} />;
}
