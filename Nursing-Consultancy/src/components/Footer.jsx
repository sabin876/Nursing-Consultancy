import { Mail, MapPin, Phone, ShieldCheck, Heart, ArrowUp } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer" id="contact">
      <div className="container footer__top">
        <div className="footer__brand">
          <a href="#home" className="footer__logo">
            <ShieldCheck className="footer__logo-icon" size={28} />
            <div className="footer__logo-text">
              <span className="footer__logo-main">Nursing</span>
              <span className="footer__logo-sub">Consultancy</span>
            </div>
          </a>
          <p className="footer__desc">
            Your trusted partner in healthcare excellence. From DHA licensing to complete facility setup and professional MD consultancy, we empower healthcare careers and organizations.
          </p>
          <div className="footer__socials">
            {/* Social SVGs */}
            <a href="#" className="footer__social-link" aria-label="Facebook">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            </a>
            <a href="#" className="footer__social-link" aria-label="LinkedIn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
          </div>
        </div>

        <div className="footer__links-group">
          <h4 className="footer__title">Expertise</h4>
          <ul className="footer__links">
            <li><a href="#licensing" className="footer__link">DHA Licensing</a></li>
            <li><a href="#services" className="footer__link">Hospital Staffing</a></li>
            <li><a href="#services" className="footer__link">Medical Equipment</a></li>
            <li><a href="#about" className="footer__link">MD Consultancy</a></li>
          </ul>
        </div>

        <div className="footer__links-group">
          <h4 className="footer__title">Company</h4>
          <ul className="footer__links">
            <li><a href="#about" className="footer__link">About Us</a></li>
            <li><a href="#" className="footer__link">Success Stories</a></li>
            <li><a href="#" className="footer__link">Privacy Policy</a></li>
            <li><a href="#contact" className="footer__link">Contact</a></li>
          </ul>
        </div>

        <div className="footer__contact">
          <h4 className="footer__title">Contact Us</h4>
          <ul className="footer__contact-list">
            <li className="footer__contact-item">
              <Phone size={18} />
              <a href="tel:+1234567890">+1 (234) 567-890</a>
            </li>
            <li className="footer__contact-item">
              <Mail size={18} />
              <a href="mailto:info@nursingconsultancy.com">info@nursingconsultancy.com</a>
            </li>
            <li className="footer__contact-item">
              <MapPin size={18} />
              <span>DHA Business Center, Dubai, UAE</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p className="footer__copyright">
            © {new Date().getFullYear()} Nursing Consultancy. All Rights Reserved.
          </p>
          <div className="footer__colophon">
            Made with <Heart size={14} fill="currentColor" /> for Healthcare Professionals
          </div>
          <button className="footer__scroll-top" onClick={scrollToTop} aria-label="Scroll to top">
            Back to Top <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
