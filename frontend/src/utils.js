export const isValidImei = (imei) => /^\d{15}$/.test(imei);

export const getRecaptchaToken = async (action = 'submit') => {
  const siteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY;
  if (!siteKey || !window.grecaptcha) {
    return '';
  }

  await window.grecaptcha.ready(() => {});
  return window.grecaptcha.execute(siteKey, { action });
};
