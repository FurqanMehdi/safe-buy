import { useState } from 'react';
import Loader from '../components/Loader';
import { checkImei } from '../services/api';
import { getRecaptchaToken, isValidImei } from '../utils';

function HomePage({ t }) {
  const [imei, setImei] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const onSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setResult(null);

    if (!isValidImei(imei)) {
      setError(t.imeiPlaceholder);
      return;
    }

    setLoading(true);
    try {
      const token = await getRecaptchaToken('check_imei');
      if (!token) {
        throw new Error(t.recaptchaMissing);
      }
      const data = await checkImei({ imei, recaptchaToken: token });
      setResult(data);
    } catch (submissionError) {
      setError(submissionError.message || t.genericError);
    } finally {
      setLoading(false);
    }
  };

  const resultClass = result?.status ? `result result-${result.status.toLowerCase()}` : 'result';

  return (
    <section className="container page">
      <h1>{t.homeTitle}</h1>
      <p>{t.homeSubtitle}</p>
      <form onSubmit={onSubmit} className="card form-grid">
        <label htmlFor="imei">{t.imeiLabel}</label>
        <input
          id="imei"
          value={imei}
          maxLength={15}
          onChange={(event) => setImei(event.target.value.replace(/\D/g, ''))}
          placeholder={t.imeiPlaceholder}
          required
        />
        <button type="submit">{loading ? t.checking : t.checkNow}</button>
      </form>

      {loading && <Loader text={t.loading} />}
      {error && <p className="error-text">{error}</p>}
      {result && (
        <article className={resultClass}>
          <h2>{t[result.status.toLowerCase()] || result.status}</h2>
          <p>{result.message}</p>
        </article>
      )}

      <section className="info-block">
        <h2>{t.aboutTitle}</h2>
        <p>{t.aboutDescription}</p>
      </section>

      <section className="info-block">
        <h2>{t.howTitle}</h2>
        <ol className="steps-list">
          <li>{t.howStepOne}</li>
          <li>{t.howStepTwo}</li>
          <li>{t.howStepThree}</li>
        </ol>
      </section>
    </section>
  );
}

export default HomePage;
