import dotenv from 'dotenv';

dotenv.config();

const required = ['MONGODB_URI', 'RECAPTCHA_SECRET_KEY'];
required.forEach((name) => {
  if (!process.env[name]) {
    console.warn(`Missing environment variable: ${name}`);
  }
});

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT || 5000),
  mongoUri: process.env.MONGODB_URI,
  recaptchaSecretKey: process.env.RECAPTCHA_SECRET_KEY,
  recaptchaExpectedHost: process.env.RECAPTCHA_EXPECTED_HOST || '',
  recaptchaMinScore: Number(process.env.RECAPTCHA_MIN_SCORE || 0.5),
  frontendOrigin: process.env.FRONTEND_ORIGIN || '*',
};
