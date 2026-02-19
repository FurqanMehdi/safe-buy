import { env } from '../config/env.js';

export const verifyRecaptcha = async (token, remoteIp) => {
  if (!token) {
    return { ok: false, message: 'reCAPTCHA token missing' };
  }

  const params = new URLSearchParams({
    secret: env.recaptchaSecretKey,
    response: token,
  });

  if (remoteIp) {
    params.append('remoteip', remoteIp);
  }

  const response = await fetch('https://www.google.com/recaptcha/api/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: params.toString(),
  });

  const data = await response.json();
  if (!data.success) {
    return { ok: false, message: `reCAPTCHA failed: ${(data['error-codes'] || []).join(', ')}` };
  }

  if (typeof data.score === 'number' && data.score < env.recaptchaMinScore) {
    return { ok: false, message: 'reCAPTCHA score too low' };
  }

  if (env.recaptchaExpectedHost && data.hostname && data.hostname !== env.recaptchaExpectedHost) {
    return { ok: false, message: 'reCAPTCHA hostname mismatch' };
  }

  return { ok: true };
};
