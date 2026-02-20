import { Link } from 'react-router-dom';

function Navbar({ t, language, onToggleLanguage }) {
  return (
    <header className="navbar">
      <div className="container nav-wrap">
        <Link to="/" className="logo" aria-label={t.brand}>
          <img src="/logo.svg" alt={t.brand} className="logo-image" />
          <span>{t.brand}</span>
        </Link>
        <nav>
          <ul className="nav-links">
            <li><Link to="/">{t.navHome}</Link></li>
            <li><Link to="/report-stolen">{t.navReport}</Link></li>
            <li><Link to="/about">{t.navAbout}</Link></li>
            <li><Link to="/how-it-works">{t.navHow}</Link></li>
          </ul>
        </nav>
        <button type="button" className="lang-btn" onClick={onToggleLanguage}>
          {language === 'en' ? 'اردو' : 'English'}
        </button>
      </div>
    </header>
  );
}

export default Navbar;
