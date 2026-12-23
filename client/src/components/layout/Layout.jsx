import React, { useCallback, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Nav from './Nav.jsx';
import Cta from './Cta.jsx';
import Footer from './Footer.jsx';
import MobileMenu from './MobileMenu.jsx';
import IyaChat from '../iya/IyaChat.jsx';
import { routeFor } from '../../routes.js';
import { listenForContactClicks } from '../../lib/track.js';

// Shared frame for every page: navigation on top, call to action and footer below.
export default function Layout({ children }) {
  const { pathname, hash, key } = useLocation();
  const route = routeFor(pathname);
  const slug = route ? route.slug : 'home';
  const [menuOpen, setMenuOpen] = useState(false);
  const openMenu = useCallback(() => setMenuOpen(true), []);
  // WhatsApp and phone clicks anywhere on the site go to the first-party event log.
  useEffect(() => listenForContactClicks(), []);
  // Images and 3D scenes can't be dragged out or saved from the right-click menu. Text stays
  // selectable and copyable, and images inside links keep the normal menu ("open in new tab").
  useEffect(() => {
    const guard = (e) => {
      const t = e.target;
      if (t && t.closest && t.closest('img, canvas, picture, video') && !t.closest('a')) e.preventDefault();
    };
    document.addEventListener('contextmenu', guard);
    document.addEventListener('dragstart', guard);
    return () => {
      document.removeEventListener('contextmenu', guard);
      document.removeEventListener('dragstart', guard);
    };
  }, []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    setMenuOpen(false);
    // A link to a section (for example /services#all-services) lands on that section once the
    // page has rendered; any other navigation starts at the top.
    const target = hash ? decodeURIComponent(hash.slice(1)) : '';
    if (!target) {
      window.scrollTo(0, 0);
      return undefined;
    }
    let tries = 0;
    const id = setInterval(() => {
      const el = document.getElementById(target);
      if (el || ++tries > 40) {
        clearInterval(id);
        if (el) el.scrollIntoView();
        else window.scrollTo(0, 0);
      }
    }, 50);
    return () => clearInterval(id);
  }, [pathname, hash, key]);

  return (
    <div className={'site pg-' + slug}>
      <a className="skip-link" href="#main">Skip to content</a>
      <Nav active={slug} routeKey={key} onMenu={openMenu} />
      <MobileMenu active={slug} open={menuOpen} onClose={closeMenu} />
      <div id="main">{children}</div>
      {slug !== 'contact' ? <Cta /> : null}
      <Footer />
      <IyaChat />
    </div>
  );
}
