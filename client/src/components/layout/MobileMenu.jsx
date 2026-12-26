import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo.jsx';
import { animate, useBrowserLayoutEffect } from '../../lib/motion.js';

const LINKS = [
  { slug: 'home', to: '/', label: 'Home' },
  { slug: 'services', to: '/services', label: 'Services' },
  { slug: 'solutions', to: '/solutions', label: 'Solutions' },
  { slug: 'products', to: '/products', label: 'Products' },
  { slug: 'portfolio', to: '/portfolio', label: 'Portfolio' },
  { slug: 'about', to: '/about', label: 'About' },
  { slug: 'contact', to: '/contact', label: 'Contact' },
];

// Full-screen menu for narrow screens. Below 1120px the navigation bar swaps its
// links for a menu button (see global.css); that button opens this panel.
export default function MobileMenu({ active, open, onClose }) {
  const panel = useRef(null);
  // Closing keeps the panel on the page until it has slid away.
  const [wasOpen, setWasOpen] = useState(open);
  const [closing, setClosing] = useState(false);
  if (open !== wasOpen) {
    setWasOpen(open);
    setClosing(!open);
  }
  useBrowserLayoutEffect(() => {
    if (!open) return undefined;
    const anim = animate(panel.current, [{ opacity: 0, transform: 'translateY(-16px)' }, { opacity: 1, transform: 'none' }], { duration: 250, fill: 'backwards' });
    return () => { if (anim) anim.cancel(); };
  }, [open]);
  useBrowserLayoutEffect(() => {
    if (!closing) return undefined;
    const anim = animate(panel.current, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-16px)' }], { duration: 250 });
    const id = setTimeout(() => setClosing(false), 250);
    return () => { clearTimeout(id); if (anim) anim.cancel(); };
  }, [closing]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      // Hand focus back to the button that opened the menu.
      const button = document.querySelector(".site header button[aria-label='Open menu']");
      if (button) button.focus();
    };
  }, [open, onClose]);

  return (
    <>
      {open || closing ? (
        <div ref={panel} className="menu-panel" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="menu-head">
            <Link to="/" aria-label="IYANEXT home" onClick={onClose} style={{ display: "inline-flex", alignItems: "center", minHeight: "44px" }}>
              <Logo width={150} idPrefix="ml" wordmark="#FFFFFF" />
            </Link>
            <button type="button" className="menu-close" aria-label="Close menu" autoFocus onClick={onClose}>
              <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </div>
          <nav className="menu-links" aria-label="Mobile">
            {LINKS.map((l) => (
              <Link key={l.slug} to={l.to} aria-current={active === l.slug ? 'page' : undefined} onClick={onClose}>
                {l.label}
                <span aria-hidden="true">→</span>
              </Link>
            ))}
          </nav>
          <Link className="menu-cta" to="/contact" onClick={onClose}>Start a project</Link>
          <div className="menu-meta">
            <a href="mailto:hello@iyanext.com">hello@iyanext.com</a>
            <a href="tel:+917540055280">+91 75400 55280</a>
          </div>
        </div>
      ) : null}
    </>
  );
}
