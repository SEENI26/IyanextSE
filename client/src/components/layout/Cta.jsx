import React from 'react';
import { Link } from 'react-router-dom';
import PixelTrail from '../effects/PixelTrail.jsx';
import { prefersReducedMotion } from '../../lib/env.js';
import BrandIcon from '../BrandIcon.jsx';

// Buttons lean a little toward the pointer.
const magnet = {
  onMouseMove(e) {
    if (prefersReducedMotion()) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.translate = ((e.clientX - r.left - r.width / 2) * 0.25).toFixed(1) + 'px ' + ((e.clientY - r.top - r.height / 2) * 0.35).toFixed(1) + 'px';
  },
  onMouseLeave(e) {
    e.currentTarget.style.translate = '0px 0px';
  },
};

const button = { display: 'inline-flex', alignItems: 'center', minHeight: '52px', padding: '0 26px', borderRadius: '4px', fontSize: '16px', textDecoration: 'none', transition: 'translate 0.25s cubic-bezier(0.2, 0.8, 0.2, 1)' };

// Call to action shown above the footer on every page except Contact.
// Written by hand (not generated from the design source) so it can use the PixelTrail component.
export default function Cta() {
  return (
    <section style={{ fontFamily: 'Inter, system-ui, sans-serif', width: '100%', boxSizing: 'border-box', background: '#FFFFFF', padding: '0 clamp(20px, 4vw, 40px) 96px' }}>
      <div style={{ position: 'relative', overflow: 'hidden', maxWidth: 'calc(var(--page) - 80px)', margin: '0 auto', boxSizing: 'border-box', padding: 'clamp(36px, 6vw, 80px)', borderRadius: '8px', backgroundColor: '#003B82', backgroundImage: 'linear-gradient(rgba(98,217,245,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(98,217,245,0.14) 1px, transparent 1px)', backgroundSize: '40px 40px', color: '#FFFFFF', display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: '40px' }}>
        <PixelTrail cell={8} decay={0.95} gap={1} showGrid ink="#FFFFFF" signal="#FF5A1F" style={{ zIndex: 1 }} />
        <div style={{ flex: '1 1 480px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <p style={{ margin: 0, fontSize: '13px', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#62D9F5' }}>Work with us</p>
          <h2 style={{ margin: 0, fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontWeight: 700, fontSize: 'clamp(32px, 4.4vw, 60px)', lineHeight: 1.02, letterSpacing: '-0.02em' }}>Have something to build? Let's plan it together.</h2>
          <p style={{ margin: 0, fontSize: '18px', lineHeight: 1.6, color: '#D6E6FB', maxWidth: '560px' }}>Tell us what you need, and we will come back with questions, a plan and a clear next step.</p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
          <Link to="/contact" {...magnet} style={{ ...button, background: '#62D9F5', color: '#012552', fontWeight: 700 }}>Start a project</Link>
          <a href="https://wa.me/917540055280" {...magnet} style={{ ...button, border: '1.5px solid #FFFFFF', color: '#FFFFFF', fontWeight: 600, gap: '10px' }}><BrandIcon name="whatsapp" />WhatsApp us</a>
        </div>
      </div>
    </section>
  );
}
