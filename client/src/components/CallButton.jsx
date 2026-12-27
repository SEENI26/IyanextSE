import React from 'react';
import { Icon } from './products/Icon.jsx';
import { SITE } from '../seo.js';

// Call button: a phone icon on its own. The number is in the label, for screen readers and on hover.
const PHONE = SITE.phones[0];

export default function CallButton() {
  const label = `Call ${PHONE}`;
  return (
    <a className="pl-btn pl-btn-ghost pl-call" href={'tel:' + PHONE.replace(/[^\d+]/g, '')} aria-label={label} title={label}>
      <Icon name="phone" size={22} />
    </a>
  );
}
