import { Router } from 'express';
import { checkImei, reportImei } from '../controllers/imeiController.js';

const router = Router();

router.post('/check-imei', checkImei);
router.post('/report-imei', reportImei);

export default router;
