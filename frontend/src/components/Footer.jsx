import { Link } from 'react-router-dom';

function Footer({ t }) {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <p>{t.footerText}</p>
        <div className="footer-links">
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
