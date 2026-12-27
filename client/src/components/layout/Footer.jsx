import React from 'react';
import TextHeat from '../effects/TextHeat.jsx';
import { Link } from 'react-router-dom';
import Logo from './Logo.jsx';
import BrandIcon from '../BrandIcon.jsx';

// Ported from the IYANEXT design source (Footer.dc.html).
// renderVals() computes everything the markup needs; render() is the markup.
class Footer extends React.Component {
  state = {};

  renderVals() {
  return {};
  }

  render() {
    const v = this.renderVals();
    return (
      <>
      <footer style={{ position: "relative", overflow: "hidden", fontFamily: "Inter, system-ui, sans-serif", background: "#012552", color: "#D6E6FB", width: "100%", boxSizing: "border-box", fontSize: "16px" }}>
        {/* Sits behind the footer content so the links stay readable. */}
        <TextHeat cell={12} reach={110} life={1.4} intensity={1} characters="code" from="#FFFFFF" to="#737373" angle={90} signal="#FF5A1F" />
        {' '}
        <div style={{ position: "relative", maxWidth: "var(--page)", margin: "0 auto", boxSizing: "border-box", padding: "64px clamp(20px, 4vw, 40px) 28px", display: "flex", flexDirection: "column", gap: "44px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "40px 40px" }}>
            <div style={{ flex: "2 1 220px", display: "flex", flexDirection: "column", gap: "14px" }}>
              <Link to="/" aria-label="IYANEXT home" style={{ display: "inline-flex", alignSelf: "flex-start", minHeight: "44px", alignItems: "center" }}>
                <Logo width={176} idPrefix="fl" wordmark="#FFFFFF" />
              </Link>
              <p style={{ margin: "0", lineHeight: "1.6", maxWidth: "300px" }}>Websites, custom software and AI agents for businesses in India and worldwide.</p>
              <p style={{ margin: "0", fontFamily: "'Space Grotesk', 'Space Grotesk Fallback', sans-serif", fontWeight: "600", color: "#62D9F5" }}>Build. Automate. Grow.</p>
            </div>
            <div style={{ flex: "2 1 290px", display: "flex", flexDirection: "column", gap: "6px" }}>
              <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#62D9F5" }}>Services</span>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", columnGap: "24px" }}>
                <Link style={{ display: "flex", alignItems: "center", minHeight: "44px", color: "#FFFFFF", textDecoration: "none" }} to="/services/custom-software-development">Custom Software</Link>
                <Link style={{ display: "flex", alignItems: "center", minHeight: "44px", color: "#FFFFFF", textDecoration: "none" }} to="/services/website-development">Websites</Link>
                <Link style={{ display: "flex", alignItems: "center", minHeight: "44px", color: "#FFFFFF", textDecoration: "none" }} to="/services/boutique-website-design">Boutique Websites</Link>
                <Link style={{ display: "flex", alignItems: "center", minHeight: "44px", color: "#FFFFFF", textDecoration: "none" }} to="/services/mobile-app-development">Mobile Apps</Link>
                <Link style={{ display: "flex", alignItems: "center", minHeight: "44px", color: "#FFFFFF", textDecoration: "none" }} to="/services/ai-development">AI Development</Link>
                <Link style={{ display: "flex", alignItems: "center", minHeight: "44px", color: "#FFFFFF", textDecoration: "none" }} to="/services">Automation</Link>
                <Link style={{ display: "flex", alignItems: "center", minHeight: "44px", color: "#FFFFFF", textDecoration: "none" }} to="/services">Digital Marketing</Link>
                <Link style={{ display: "flex", alignItems: "center", minHeight: "44px", color: "#FFFFFF", textDecoration: "none" }} to="/services">UI/UX Design</Link>
                <Link style={{ display: "flex", alignItems: "center", minHeight: "44px", color: "#FFFFFF", textDecoration: "none" }} to="/services">Maintenance</Link>
              </div>
            </div>
            <div style={{ flex: "1 1 180px", display: "flex", flexDirection: "column", gap: "6px" }}>
              <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#62D9F5" }}>Products</span>
              <Link style={{ display: "flex", alignItems: "center", minHeight: "44px", color: "#FFFFFF", textDecoration: "none" }} to="/products/school-erp">GleeDesks School ERP</Link>
              <Link style={{ display: "flex", alignItems: "center", minHeight: "44px", color: "#FFFFFF", textDecoration: "none" }} to="/products/offline-billing-software">Offline Billing</Link>
              <Link style={{ display: "flex", alignItems: "center", minHeight: "44px", color: "#FFFFFF", textDecoration: "none" }} to="/products/online-billing-software">Online Billing</Link>
              <Link style={{ display: "flex", alignItems: "center", minHeight: "44px", color: "#FFFFFF", textDecoration: "none" }} to="/products/restaurant-ordering-system">Restaurant Ordering</Link>
              <Link style={{ display: "flex", alignItems: "center", minHeight: "44px", color: "#FFFFFF", textDecoration: "none" }} to="/products/hotel-management-system">Hotel Management</Link>
            </div>
            <div style={{ flex: "1 1 110px", display: "flex", flexDirection: "column", gap: "6px" }}>
              <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#62D9F5" }}>Company</span>
              <Link style={{ display: "flex", alignItems: "center", minHeight: "44px", color: "#FFFFFF", textDecoration: "none" }} to="/about">About</Link>
              <Link style={{ display: "flex", alignItems: "center", minHeight: "44px", color: "#FFFFFF", textDecoration: "none" }} to="/solutions">Solutions</Link>
              <Link style={{ display: "flex", alignItems: "center", minHeight: "44px", color: "#FFFFFF", textDecoration: "none" }} to="/portfolio">Portfolio</Link>
              <Link style={{ display: "flex", alignItems: "center", minHeight: "44px", color: "#FFFFFF", textDecoration: "none" }} to="/contact">Contact</Link>
            </div>
            <div style={{ flex: "1 1 180px", display: "flex", flexDirection: "column", gap: "6px" }}>
              <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#62D9F5" }}>Contact</span>
              <a href="mailto:hello@iyanext.com" style={{ display: "flex", alignItems: "center", minHeight: "44px", color: "#FFFFFF" }}>hello@iyanext.com</a>
              <a href="tel:+917540055280" style={{ display: "flex", alignItems: "center", minHeight: "44px", color: "#FFFFFF" }}>+91 75400 55280</a>
              <a href="https://wa.me/917540055280" style={{ display: "flex", alignItems: "center", gap: "8px", minHeight: "44px", color: "#FFFFFF" }}><BrandIcon name="whatsapp" size={18} />WhatsApp</a>
              <span style={{ display: "flex", alignItems: "center", minHeight: "44px" }}>Remote</span>
            </div>
          </div>
          <div style={{ borderTop: "1px solid rgba(214,230,251,0.25)", paddingTop: "22px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "8px 24px", fontSize: "14px" }}>
            <span>© 2026 IYANEXT. All rights reserved. The content, screenshots and designs on this site may not be copied or reused without permission.</span>
            <span><Link to="/privacy-policy" style={{ color: "inherit" }}>Privacy Policy</Link>{"  \u00B7  "}<Link to="/terms-of-service" style={{ color: "inherit" }}>Terms of Service</Link>{"  \u00B7  "}<Link to="/sitemap" style={{ color: "inherit" }}>Sitemap</Link></span>
          </div>
        </div>
      </footer>
      </>
    );
  }
}

export default Footer;
