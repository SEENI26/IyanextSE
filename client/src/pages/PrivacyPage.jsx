import React from 'react';
import LegalDoc from '../components/legal/LegalDoc.jsx';
import source from '../content/privacy-policy.md?raw';

// The text lives in src/content/privacy-policy.md.
export default function PrivacyPage() {
  return <LegalDoc source={source} />;
}
