import React, { useCallback, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Nav from './Nav.jsx';
import Cta from './Cta.jsx';
import Footer from './Footer.jsx';
import MobileMenu from './MobileMenu.jsx';
import IyaChat from '../iya/IyaChat.jsx';
import { routeFor } from '../../routes.js';

// Shared frame for every page: navigation on top, call to action and footer below.
export default function Layout({ children }) {
  const { pathname, key } = useLocation();
  const route = routeFor(pathname);
  const slug = route ? route.slug : 'home';
  const [menuOpen, setMenuOpen] = useState(false);
  const openMenu = useCallback(() => setMenuOpen(true), []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    window.scrollTo(0, 0);
    setMenuOpen(false);
  }, [pathname, key]);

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
