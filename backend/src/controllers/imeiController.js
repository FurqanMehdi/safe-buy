import { StolenReport } from '../models/StolenReport.js';
import { verifyRecaptcha } from '../utils/recaptcha.js';
import { validateImei } from '../utils/validators.js';

export const checkImei = async (req, res, next) => {
  try {
    const { imei, recaptchaToken } = req.body;

    if (!validateImei(imei)) {
      return res.status(400).json({ message: 'Invalid IMEI format. IMEI must be 15 digits.' });
    }

    const captcha = await verifyRecaptcha(recaptchaToken, req.ip);
    if (!captcha.ok) {
      return res.status(401).json({ message: captcha.message });
    }

    const report = await StolenReport.findOne({ imei }).lean();
    if (report) {
      return res.status(200).json({ status: 'STOLEN', message: 'Warning: this IMEI is reported stolen.' });
    }

    return res.status(200).json({ status: 'SAFE', message: 'This IMEI appears safe to buy.' });
  } catch (error) {
    return next(error);
  }
};

export const reportImei = async (req, res, next) => {
  try {
    const {
      imei,
      phoneModel,
      ownerName,
      contactNumber,
      description,
      recaptchaToken,
    } = req.body;

    if (!validateImei(imei)) {
      return res.status(400).json({ message: 'Invalid IMEI format. IMEI must be 15 digits.' });
    }

    const captcha = await verifyRecaptcha(recaptchaToken, req.ip);
    if (!captcha.ok) {
      return res.status(401).json({ message: captcha.message });
    }

    const existing = await StolenReport.findOne({ imei }).lean();
    if (existing) {
      return res.status(409).json({ message: 'This IMEI is already reported stolen.' });
    }

    await StolenReport.create({ imei, phoneModel, ownerName, contactNumber, description });
    return res.status(201).json({ message: 'Stolen device report submitted successfully.' });
  } catch (error) {
    return next(error);
  }
};
