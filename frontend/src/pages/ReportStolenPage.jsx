import { useState } from 'react';
import Loader from '../components/Loader';
import { reportImei } from '../services/api';
import { getRecaptchaToken, isValidImei } from '../utils';

const initialForm = {
  imei: '',
  phoneModel: '',
  ownerName: '',
  contactNumber: '',
  description: '',
};

function ReportStolenPage({ t }) {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const onChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setMessage('');
    setError('');

    if (!isValidImei(form.imei)) {
      setError(t.imeiPlaceholder);
      return;
    }

    setLoading(true);
    try {
      const recaptchaToken = await getRecaptchaToken('report_imei');
      if (!recaptchaToken) {
        throw new Error(t.recaptchaMissing);
      }
      const payload = { ...form, recaptchaToken };
      const response = await reportImei(payload);
      setMessage(response.message);
      setForm(initialForm);
    } catch (submitError) {
      setError(submitError.message || t.genericError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="container page">
      <h1>{t.reportTitle}</h1>
      <form onSubmit={onSubmit} className="card form-grid">
        <input name="imei" value={form.imei} onChange={onChange} placeholder={t.imeiLabel} maxLength={15} required />
        <input name="phoneModel" value={form.phoneModel} onChange={onChange} placeholder={t.model} required />
        <input name="ownerName" value={form.ownerName} onChange={onChange} placeholder={t.owner} required />
        <input name="contactNumber" value={form.contactNumber} onChange={onChange} placeholder={t.contact} required />
        <textarea name="description" value={form.description} onChange={onChange} placeholder={t.description} rows={4} required />
        <button type="submit">{t.submit}</button>
      </form>
      {loading && <Loader text={t.loading} />}
      {message && <p className="ok-text">{message}</p>}
      {error && <p className="error-text">{error}</p>}
    </section>
  );
}

export default ReportStolenPage;
