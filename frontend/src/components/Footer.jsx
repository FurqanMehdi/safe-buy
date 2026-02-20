import { Link } from 'react-router-dom';

function Footer({ t }) {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand-wrap">
          <img src="/logo.svg" alt={t.brand} className="footer-logo" />
          <p>{t.footerText}</p>
        </div>
        <div className="footer-links">
          <Link to="/about">{t.navAbout}</Link>
          <Link to="/how-it-works">{t.navHow}</Link>
          <Link to="/terms">{t.navTerms}</Link>
          <Link to="/privacy">{t.navPrivacy}</Link>
          <Link to="/disclaimer">{t.navDisclaimer}</Link>
        </div>
        <a href="mailto:safebuypak@gmail.com">safebuypak@gmail.com</a>
      </div>
    </footer>
  );
}

export default Footer;
