import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section style={{ fontFamily: 'Inter, system-ui, sans-serif', minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '20px', padding: '96px clamp(20px, 4vw, 40px)', maxWidth: 'var(--page)', margin: '0 auto', boxSizing: 'border-box', color: '#0B2545' }}>
      <p style={{ margin: 0, fontSize: '13px', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#0F5FC2' }}>Error 404</p>
      <h1 style={{ margin: 0, fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontWeight: 700, fontSize: 'clamp(40px, 6vw, 80px)', lineHeight: 1, letterSpacing: '-0.02em', color: '#003B82' }}>This page is not on the plan.</h1>
      <p style={{ margin: 0, fontSize: '18px', lineHeight: 1.55, color: '#3D5273', maxWidth: '520px' }}>The address may have changed. Head back to the home page and pick up from there.</p>
      <Link to="/" style={{ alignSelf: 'flex-start', display: 'inline-flex', alignItems: 'center', minHeight: '52px', padding: '0 26px', background: '#003B82', color: '#FFFFFF', borderRadius: '4px', fontWeight: 700, fontSize: '16px', textDecoration: 'none' }}>Back to home</Link>
    </section>
  );
}
