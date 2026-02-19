import { useEffect, useMemo, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ReportStolenPage from './pages/ReportStolenPage';
import StaticPage from './pages/StaticPage';
import { translations } from './i18n';

function App() {
  const [language, setLanguage] = useState('en');

  useEffect(() => {
    const siteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY;
    if (!siteKey) return;

    const script = document.createElement('script');
    script.src = `https://www.google.com/recaptcha/api.js?render=${siteKey}`;
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const t = useMemo(() => translations[language], [language]);

  return (
    <div className="layout">
      <Navbar
        t={t}
        language={language}
        onToggleLanguage={() => setLanguage((prev) => (prev === 'en' ? 'ur' : 'en'))}
      />
      <main>
        <Routes>
          <Route path="/" element={<HomePage t={t} />} />
          <Route path="/report-stolen" element={<ReportStolenPage t={t} />} />
          <Route path="/about" element={<StaticPage title={t.navAbout} content="Safe Buy Pakistan helps buyers check and report mobile IMEIs." />} />
          <Route path="/how-it-works" element={<StaticPage title={t.navHow} content="Enter IMEI, solve reCAPTCHA, and get risk status from our secure records." />} />
          <Route path="/terms" element={<StaticPage title={t.navTerms} content="Use this service responsibly. Reports are reviewed for abuse and legal compliance." />} />
          <Route path="/privacy" element={<StaticPage title={t.navPrivacy} content="We collect only the data needed for anti-theft verification and safety reporting." />} />
          <Route path="/disclaimer" element={<StaticPage title={t.navDisclaimer} content="Results are informational and should be combined with physical verification." />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer t={t} />
    </div>
  );
}

export default App;
