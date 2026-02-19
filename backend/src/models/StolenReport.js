import mongoose from 'mongoose';

const stolenReportSchema = new mongoose.Schema(
  {
    imei: { type: String, required: true, unique: true, match: /^\d{15}$/ },
    phoneModel: { type: String, required: true, trim: true, maxlength: 120 },
    ownerName: { type: String, required: true, trim: true, maxlength: 120 },
    contactNumber: { type: String, required: true, trim: true, maxlength: 25 },
    description: { type: String, required: true, trim: true, maxlength: 1000 },
    status: { type: String, enum: ['STOLEN'], default: 'STOLEN' },
  },
  { timestamps: true },
);

export const StolenReport = mongoose.model('StolenReport', stolenReportSchema);
